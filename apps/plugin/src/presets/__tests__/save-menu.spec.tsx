import {
  act,
  render,
  screen,
  userEvent,
  waitFor,
} from '@soundor/testing-library/react';
import { parameters } from 'soundor:parameters';
import { presets } from 'soundor:presets';
import { expect, test } from 'vitest';

import { App } from '../../app/app';

test('the toolbar saves changes to a user preset and can revert later edits', async () => {
  const ref = await presets.save({ name: 'My delay' });
  await render(<App />);
  const user = userEvent.setup();
  const openMenu = () =>
    user.click(screen.getByRole('button', { name: 'Save preset' }));

  await act(() => parameters.mix.set(0.25));
  await openMenu();
  await user.click(screen.getByRole('menuitem', { name: 'Save', exact: true }));
  await waitFor(() => expect(presets.read(ref).parameters.mix).toBe(0.25));
  expect(presets.getSnapshot().modified).toBe(false);

  await act(() => parameters.mix.set(0.75));
  await openMenu();
  await user.click(screen.getByRole('menuitem', { name: 'Revert to saved' }));
  expect(parameters.mix.get()).toBe(0.25);
  expect(presets.getSnapshot().modified).toBe(false);
});
