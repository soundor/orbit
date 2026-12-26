<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/soundor-orbit-logo-on-dark.svg">
  <img alt="Soundor Orbit" src="assets/brand/soundor-orbit-logo.svg" height="64">
</picture>

A free, open-source stereo delay with three echoes you can play. Drag each one
on a map to set its time and level, shape the repeats with feedback, tone,
motion, and spread, and hold them in a loop while you play over it. Built with
[Soundor](https://soundor.dev).

[Website](https://orbit.soundor.dev) · [Try it in the browser](https://orbit.soundor.dev/demo) · [Download](https://github.com/soundor/orbit/releases/latest)

[![Verify](https://github.com/soundor/orbit/actions/workflows/verify.yml/badge.svg)](https://github.com/soundor/orbit/actions/workflows/verify.yml)

![Soundor Orbit's interface: an echo map with three numbered echoes and their fading repeats, above knobs for feedback, tone, motion, spread, and mix, and a Hold button, with the preset menu, theme switch, and Bypass in the header.](preview.webp)

## Features

### Delay

- **Three echoes.** Each has its own time, from 1/32 of a note to three beats,
  and its own level.
- **An echo map you can play.** Drag an echo sideways for time and up or down
  for level, and see how its repeats fade.
- **Sync or Free.** Sync snaps times to 1/32 notes at your project's tempo; Free
  moves them freely.

The echoes come from a mono sum of the input; your dry signal keeps its stereo
image. There is no latency compensation or oversampling.

### Shape and perform

- **Feedback and Tone.** Go from a single repeat to long, saturated tails, and
  from dark repeats to open ones. Each repeat darkens more.
- **Motion and Spread.** Add tape-like drift in pitch and timing, and spread the
  three echoes across the stereo field.
- **Hold.** Catch what the echoes carry and loop it while you keep playing over
  it.
- **Bypass.** Compare with your dry sound, with a short fade and without
  changing any settings.

### Presets

- **Four factory presets.** Starting points from a tight, wide double to long,
  moving tails.
- **Your own presets.** Save them, star favorites, and share them as `.orbit`
  files.
- **Preset browser.** Search presets, see the time and level of their echoes,
  and audition them before you load one.

### Interface

- **Light and dark themes.** Orbit remembers your choice.
- **One scalable layout.** An 800 × 600 editor, scaled as a whole from 50 % to
  200 %.
- **Keyboard control.** Move echoes, turn knobs, and browse presets without a
  mouse.

## Getting Started

### Formats and platforms

| Format | Platforms                 |
| ------ | ------------------------- |
| VST3   | Linux x86-64, Windows x64 |
| Web    | Tested in Chromium        |

macOS builds are not released yet.

### Install

Download the zip for your platform from
[the latest release](https://github.com/soundor/orbit/releases/latest), and
unzip `Soundor Orbit.vst3` into your VST3 folder: `~/.vst3` on Linux,
`C:\Program Files\Common Files\VST3` on Windows. Then rescan plugins in your
DAW.

`SHA256SUMS` in the release lists each zip's checksum, and
`gh attestation verify <zip> --repo soundor/orbit` checks that this
repository's release workflow built it.

### Try it in the browser

Open [orbit.soundor.dev/demo](https://orbit.soundor.dev/demo), press **Play**
to hear a short phrase, and listen for the echoes in the gaps. The host's
settings have other sources to try, including a piano, a guitar, a drum loop,
your own audio file, and your microphone. The same interface and audio
processing run there as in the VST3.

## Documentation

The user guide, with every control, presets, and keyboard use, is at
[orbit.soundor.dev/docs](https://orbit.soundor.dev/docs).

## Development

Use Node.js 24 (exact version in [`.nvmrc`](.nvmrc)) with Corepack, which
provides the pnpm version pinned in [`package.json`](package.json). Install
Rust stable; the VST3 build also needs
[Soundor's native prerequisites](https://soundor.dev/docs/vst3-runtime#requirements).

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm check          # format, lint, types, UI tests, Rust tests, and the site: what CI runs
pnpm dev:web        # the plugin in the browser
pnpm dev            # the VST3 in Soundor's VST3 host
pnpm build:vst3     # apps/plugin/.soundor/dist/vst3/Soundor Orbit.vst3
pnpm test:e2e       # the web build in Chromium (Playwright)
pnpm test:vst3      # the Debug VST3 in the VST3 host (xvfb-run -a without a display)
pnpm website        # orbit.soundor.dev, with the live player
```

`apps/plugin` is the plugin (package `orbit`): its React UI in `src/`, and its
Rust processor in `lib/`, which both runtimes run. `apps/website` is the site.
The first Playwright run needs its Chromium:
`pnpm --filter orbit exec playwright install chromium`. Versions and releases
are described in [RELEASING.md](RELEASING.md).

## Contributing

Contributions, bug reports, and ideas are welcome. Open an
[issue](https://github.com/soundor/orbit/issues) to discuss a change before a
large pull request.

## License & Branding

Soundor Orbit is licensed under the
[GNU Affero General Public License v3](LICENSE), Copyright (c) 2026-present
Dmitrii Balakin. Releases up to 0.1.1 were published under the MIT License,
and those copies stay under it.

The license covers Orbit, not what is made with it: music and audio
processed or rendered with Orbit belong to whoever made them, free of any
condition from Orbit's license.

The Soundor name and the Soundor Orbit logos are not part of the software
license: the logo files in [`assets/brand`](assets/brand) have their own
[notice](assets/brand/LICENSE.md). You are free to study, change, and
redistribute Orbit's code under the AGPL, and to build plugins of your own
with Soundor; please give a fork its own name and logo rather than presenting
it as an official Soundor release. See [BRANDING.md](BRANDING.md), the
[Soundor Brand Guidelines](https://soundor.dev/brand), and the
[Privacy Policy](https://soundor.dev/privacy).
