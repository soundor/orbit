import {
  render,
  screen,
  userEvent,
  testParameters,
  testState,
  waitFor,
} from '@soundor/testing-library/react';
import { history } from 'soundor:history';
import { parameters } from 'soundor:parameters';
import { presets } from 'soundor:presets';
import { expect, test } from 'vitest';

import { App } from '../app';

test('presets set the real parameters, release Hold, and survive host automation', async () => {
  await render(<App />);
  const user = userEvent.setup();
  await user.click(screen.getByRole('togglebutton', { name: 'Hold' }));
  expect(parameters.hold.get()).toBe(true);
  await user.click(screen.getByRole('button', { name: 'Next preset' }));
  expect(parameters.hold.get()).toBe(false);
  // float32 parameters hold 32-bit floats.
  expect(parameters.time1.get()).toBe(Math.fround(0.38));
  expect(parameters.sync.get()).toBe(false);
  expect(screen.getByText('Warm magnetic')).toBeDefined();
  testParameters.set('mix', 0.7);
  expect(
    screen.getByRole('adjustable', { name: 'Mix' }).accessibility.value?.now,
  ).toBe(Math.fround(0.7));
});

test('preset loading is one undoable edit including Hold and selection', async () => {
  await render(<App />);
  const user = userEvent.setup();
  await user.click(screen.getByRole('togglebutton', { name: 'Hold' }));
  await user.click(screen.getByRole('button', { name: 'Next preset' }));
  expect(history.undoLabel()).toBe('Load Warm magnetic');
  expect(presets.getSnapshot()).toEqual({
    selected: { source: 'factory', id: 'warm-magnetic' },
    name: 'Warm magnetic',
    modified: false,
    missing: false,
  });

  history.undo();
  await waitFor(() =>
    expect(screen.getByText('Dotted satellites')).toBeDefined(),
  );
  expect(parameters.hold.get()).toBe(true);
  expect(parameters.time1.get()).toBe(0.75);
  expect(history.undoLabel()).toBe('Change Hold');

  history.redo();
  await waitFor(() => expect(screen.getByText('Warm magnetic')).toBeDefined());
  expect(parameters.hold.get()).toBe(false);
  expect(parameters.time1.get()).toBe(Math.fround(0.38));
});

test('external preset selection drives navigation and survives remounting the editor', async () => {
  const app = await render(<App />);
  presets.load({ source: 'factory', id: 'drifting-space' });
  await waitFor(() => expect(screen.getByText('Drifting space')).toBeDefined());
  testParameters.set('mix', 0.2);
  await waitFor(() =>
    expect(
      screen.getByRole('button', {
        name: 'Preset: Drifting space, factory, modified',
      }),
    ).toBeDefined(),
  );

  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Next preset' }));
  expect(presets.getSnapshot()).toEqual({
    selected: { source: 'factory', id: 'close-conversation' },
    name: 'Close conversation',
    modified: false,
    missing: false,
  });
  await app.unmount();
  await render(<App />);
  expect(screen.getByText('Close conversation')).toBeDefined();
});

test('the preset menu marks the loaded preset, loads another, and opens the browser', async () => {
  await render(<App />);
  const user = userEvent.setup();
  await user.click(
    screen.getByRole('button', { name: 'Preset: Dotted satellites, factory' }),
  );
  expect(
    screen.getByRole('menuitem', { name: 'Dotted satellites' }).accessibility
      .state?.checked,
  ).toBe(true);
  await user.click(screen.getByRole('menuitem', { name: 'Drifting space' }));
  expect(history.undoLabel()).toBe('Load Drifting space');
  await user.click(screen.getByRole('button', { name: 'Previous preset' }));
  await user.click(
    screen.getByRole('button', { name: 'Preset: Warm magnetic, factory' }),
  );
  await user.click(
    screen.getByRole('menuitem', { name: 'Open preset browser…' }),
  );
  expect(screen.getByRole('dialog', { name: 'Presets' })).toBeDefined();
});

test('a pre-0.22 project restores its parameters and matching factory preset', async () => {
  const report = testState.restore({
    version: 1,
    parameters: {
      time1: 0.38,
      time2: 0.76,
      time3: 1.14,
      level1: 0.9,
      level2: 0.3,
      level3: 0.12,
      feedback: 0.32,
      tone: 0.28,
      motion: 0.65,
      spread: 0.3,
      mix: 0.6,
      sync: false,
      hold: false,
      bypass: false,
    },
    state: {
      presetDescription: 'Short, dark repeats with a little tape drift.',
    },
  });
  expect(report).toMatchObject({
    savedVersion: 1,
    currentVersion: 1,
    ignored: ['state.presetDescription'],
  });
  await render(<App />);
  expect(parameters.time1.get()).toBe(Math.fround(0.38));
  expect(parameters.sync.get()).toBe(false);
  expect(
    screen.getByRole('button', { name: 'Preset: Warm magnetic, factory' }),
  ).toBeDefined();
});

test('echoes and knobs support keyboard editing; toggles expose their state', async () => {
  await render(<App />);
  const user = userEvent.setup();
  screen.getByRole('adjustable', { name: 'Echo 1 time' }).focus();
  await user.keyboard('{ArrowRight}{ArrowDown}');
  expect(parameters.time1.get()).toBe(0.875);
  expect(parameters.level1.get()).toBeCloseTo(0.75);
  screen.getByRole('adjustable', { name: 'Feedback' }).focus();
  await user.keyboard('{ArrowUp}');
  expect(parameters.feedback.get()).toBeGreaterThan(0.48);
  await user.keyboard('{Home}');
  expect(parameters.feedback.get()).toBe(Math.fround(0.48));
  const bypass = screen.getByRole('togglebutton', { name: 'Global bypass' });
  bypass.focus();
  await user.keyboard('{Enter}');
  expect(parameters.bypass.get()).toBe(true);
  expect(bypass.accessibility.state?.checked).toBe(true);
  const mix = parameters.mix.get();
  await user.click(bypass);
  expect(parameters.bypass.get()).toBe(false);
  expect(bypass.accessibility.state?.checked).toBe(false);
  expect(parameters.mix.get()).toBe(mix);
});

test('a shared Orbit knob records an entire drag as one undoable edit', async () => {
  await render(<App />);
  const user = userEvent.setup();
  const knob = screen.getByRole('adjustable', { name: 'Feedback' });
  const start = parameters.feedback.get();
  await user.pointer([
    { target: knob, keys: '[MouseLeft>]', clientY: 100 },
    { target: knob, clientY: 85 },
    { target: knob, clientY: 60 },
    { target: knob, keys: '[/MouseLeft]', clientY: 60 },
  ]);
  expect(parameters.feedback.get()).toBeGreaterThan(start);
  expect(history.undoLabel()).toBe('Adjust Feedback');
  history.undo();
  expect(parameters.feedback.get()).toBe(start);
  expect(history.canUndo()).toBe(false);
});
