import { launchPlugin, noise, peak } from '@soundor/vitest-e2e';
import { expect, test } from 'vitest';

type Plugin = Awaited<ReturnType<typeof launchPlugin>>;

const normalized = (plugin: Plugin, title: string) => async () =>
  (await plugin.parameter(title).get()).normalized;

test('Hold reaches the processor and shows it is held', async () => {
  const plugin = await launchPlugin();
  const hold = plugin.getByRole('togglebutton', { name: 'Hold' });
  await expect(hold).not.toBeChecked();

  await hold.click();

  await expect(hold).toBeChecked();
  await expect(plugin.getByText('Release to let sound in')).toBeVisible();
  await expect(plugin.parameter('Hold')).toHaveNormalizedValue(1);
});

test('dragging a knob up raises its parameter', async () => {
  const plugin = await launchPlugin();

  // 160 pixels are the knob's whole range.
  const feedback = plugin.getByRole('adjustable', { name: 'Feedback' });
  await feedback.drag({ deltaY: -40 });

  await expect(feedback).toHaveValueText('71%');
  expect(await normalized(plugin, 'Feedback')()).toBeCloseTo(
    0.48 / 0.92 + 0.25,
  );
});

test('a knob takes the keyboard, and Home restores its default', async () => {
  const plugin = await launchPlugin();
  const mix = plugin.getByRole('adjustable', { name: 'Mix' });

  await mix.press('ArrowUp');
  await expect(mix).toHaveFocus();
  await expect(mix).toHaveValueText('61%');
  await mix.press('Home');
  await expect(mix).toHaveValueText('60%');
});

test('dragging an echo changes its time and its level', async () => {
  const plugin = await launchPlugin();

  await plugin
    .getByRole('adjustable', { name: 'Echo 1 time' })
    .drag({ deltaX: 110, deltaY: 45 });

  // Tempo sync snaps time to 1/32 notes: 0.75 + 110 / 660 * 3 beats.
  await expect
    .poll(normalized(plugin, 'Echo 1 time'))
    .toBeCloseTo((1.25 - 0.125) / 2.875);
  expect(await normalized(plugin, 'Echo 1 level')()).toBeLessThan(0.8);
});

test('automation from the host moves the knob', async () => {
  const plugin = await launchPlugin();

  await plugin.parameter('Mix').set(0.25);

  await expect(plugin.getByRole('adjustable', { name: 'Mix' })).toHaveValueText(
    '25%',
  );
});

test('a preset sets the parameters the processor reads', async () => {
  const plugin = await launchPlugin();
  await plugin.getByRole('togglebutton', { name: 'Hold' }).click();

  await plugin.getByRole('button', { name: 'Next preset' }).click();

  await expect(plugin.getByText('Warm magnetic')).toBeVisible();
  await expect(plugin.getByText('FREE')).toBeVisible();
  await expect(plugin.parameter('Hold')).toHaveNormalizedValue(0);
  await expect(plugin.parameter('Tempo sync')).toHaveNormalizedValue(0);
  expect(await normalized(plugin, 'Echo 1 time')()).toBeCloseTo(
    (0.38 - 0.125) / 2.875,
  );
});

test('the preset browser auditions before committing a preset to the host', async () => {
  const plugin = await launchPlugin();
  const open = plugin.getByRole('button', { name: 'Open preset browser' });
  const warm = plugin.getByRole('option', { name: 'Warm magnetic' });
  const sync = plugin.parameter('Tempo sync');

  await open.click();
  await warm.click();
  await expect(plugin.getByText('Echo 1 · 190 ms')).toBeVisible();
  await expect(sync).toHaveNormalizedValue(1);

  await plugin.getByRole('button', { name: 'Cancel' }).click();
  await expect(sync).toHaveNormalizedValue(1);
  await open.click();
  await warm.click();
  await plugin.getByRole('button', { name: 'Load', exact: true }).click();
  await expect(sync).toHaveNormalizedValue(0);
});

test('Bypass lets the input through, and the delay keeps running', async () => {
  const plugin = await launchPlugin();
  const bypass = plugin.getByRole('togglebutton', { name: 'Global bypass' });

  await bypass.click();
  await expect(bypass).toBeChecked();
  await expect(plugin.getByText('Bypassed · original audio')).toBeVisible();
  await expect(plugin.parameter('Bypass')).toHaveNormalizedValue(1);

  const input = noise({ seconds: 0.5, amplitude: 0.5, seed: 1 });
  const dry = await plugin.host.process({ inputs: [[input, input]] });
  expect(dry.outputs[0]![0]).toBeCloseToAudio(input);

  await bypass.click();
  await expect(bypass).not.toBeChecked();
  await expect(plugin.parameter('Bypass')).toHaveNormalizedValue(0);

  // Nothing comes in now: this is what went in while it was bypassed.
  const echoes = await plugin.host.process({ frames: 48_000 });
  expect(peak(echoes.outputs[0]!)).toBeGreaterThan(0.01);
});

test('resizing zooms the plugin: nothing moves, and it still takes input', async () => {
  const plugin = await launchPlugin();
  const hold = plugin.getByRole('togglebutton', { name: 'Hold' });
  const before = await hold.getBounds();
  expect(await plugin.screenshot()).toMatchObject({ width: 800, height: 600 });

  await plugin.host.resizeEditor(1600, 1200);

  // The editor takes the new size in its own time, after the call returns.
  await expect.poll(async () => (await plugin.screenshot()).width).toBe(1600);
  expect(await plugin.screenshot()).toMatchObject({ height: 1200, scale: 2 });
  // Layout rounds to device pixels, so it can move by less than one of the old.
  const after = await hold.getBounds();
  expect(Math.abs(after.x - before.x)).toBeLessThan(1);
  expect(Math.abs(after.y - before.y)).toBeLessThan(1);
  expect(after.width).toBe(before.width);
  await hold.click();
  await expect(hold).toBeChecked();
});

test('a saved session comes back in the UI of a new instance', async () => {
  const first = await launchPlugin();
  await first.getByRole('togglebutton', { name: 'Hold' }).click();
  await first.parameter('Mix').set(0.25);
  await expect(first.getByRole('adjustable', { name: 'Mix' })).toHaveValueText(
    '25%',
  );
  const state = await first.host.getState();

  const second = await launchPlugin();
  const mix = second.getByRole('adjustable', { name: 'Mix' });
  await expect(mix).toHaveValueText('60%');
  await second.host.setState(state);

  await expect(mix).toHaveValueText('25%');
  await expect(
    second.getByRole('togglebutton', { name: 'Hold' }),
  ).toBeChecked();
});

test('the tempo the host plays at shows in the plugin', async () => {
  const plugin = await launchPlugin();

  await plugin.host.process({
    frames: 512,
    transport: { playing: true, tempo: 90 },
  });

  await expect(plugin.getByText('90 BPM')).toBeVisible();
});

test.each(['auto', 'cpu'] as const)(
  'the debug badge shows the active compositor (%s)',
  async (renderer) => {
    const plugin = await launchPlugin({
      env: {
        SOUNDOR_SHOW_RENDERER: '1',
        SOUNDOR_RENDERER: renderer === 'cpu' ? 'cpu' : undefined,
      },
    });
    const badge = plugin.getByDebugId('soundor.renderer');
    await expect(badge).toBeVisible();
    // Hardware availability varies by runner; an explicit CPU request must win.
    await expect(badge).toHaveText(
      renderer === 'cpu' ? 'CPU composition' : /^(GPU|CPU) composition$/,
    );
    expect(await badge.getStyles()).toMatchObject({
      base: { pointerEvents: 'none' },
    });
  },
);
