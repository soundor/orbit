import {
  act,
  render,
  screen,
  userEvent,
  waitFor,
  within,
} from '@soundor/testing-library/react';
import { history } from 'soundor:history';
import { parameters } from 'soundor:parameters';
import { presets } from 'soundor:presets';
import { storage } from 'soundor:storage';
import { expect, test } from 'vitest';

import { App } from '../../../app/app';

const button = (name: string) => screen.getByRole('button', { name });
const option = (name: string, list = 'All presets') =>
  within(screen.getByRole('listbox', { name: list })).getByRole('option', {
    name,
  });

async function openBrowser() {
  const user = userEvent.setup();
  await render(<App />);
  await user.click(button('Open preset browser'));
  return user;
}

test('search previews a preset and Escape keeps the current settings', async () => {
  parameters.hold.set(true);
  const original = presets.getSnapshot();
  const user = await openBrowser();
  await user.click(screen.getByRole('textinput', { name: 'Search presets' }));
  await user.keyboard('MAGNETIC');
  const results = within(screen.getByRole('listbox', { name: 'All presets' }));
  expect(results.getAllByRole('option')).toHaveLength(1);
  await user.click(option('Warm magnetic'));
  expect(screen.getByText('Echo 1 · 190 ms')).toBeTruthy();
  expect(presets.audition.get()?.ref?.id).toBe('warm-magnetic');
  expect(parameters.hold.get()).toBe(true);
  expect(presets.getSnapshot()).toEqual(original);

  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  expect(presets.audition.get()).toBeNull();
  expect(parameters.hold.get()).toBe(true);
  expect(presets.getSnapshot()).toEqual(original);
});

test('loading from the keyboard ends the audition and records one undo step', async () => {
  parameters.hold.set(true);
  const user = await openBrowser();
  await user.keyboard('{ArrowDown}{Enter}');
  expect(history.undoLabel()).toBe('Load Warm magnetic');
  expect(presets.audition.get()).toBeNull();
  expect(parameters.hold.get()).toBe(false);
  await act(() => history.undo());
  expect(parameters.hold.get()).toBe(true);
  expect(presets.getSnapshot().selected?.id).toBe('dotted-satellites');
});

test('favorites are stored and filter the library', async () => {
  const user = await openBrowser();
  await user.click(option('Drifting space'));
  await user.keyboard('f');
  await user.click(option('Favorites', 'Library'));
  expect(option('Drifting space', 'Favorites')).toBeTruthy();
  await waitFor(async () =>
    expect(await storage.get('favoritePresets')).toContain(
      'factory:drifting-space',
    ),
  );
});

test('saving during an audition captures the current settings and adds a user preset', async () => {
  parameters.mix.set(0.25);
  const user = await openBrowser();
  await user.click(option('Drifting space'));
  await user.click(button('Save current as…'));
  await user.keyboard('My delay{Enter}');
  await waitFor(() => expect(option('My delay')).toBeTruthy());
  const ref = presets.getSnapshot().selected;
  expect(ref?.source).toBe('user');
  expect(presets.read(ref!).parameters.mix).toBe(0.25);
  expect(presets.audition.get()).toBeNull();
  await user.click(option('User', 'Library'));
  expect(option('My delay', 'User')).toBeTruthy();
});
