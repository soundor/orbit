# Releasing

How Soundor Orbit is versioned and released.

## Versions

Versions follow semver, judged by what users have saved:

- **major**: a session or preset made with an earlier version no longer loads
  as it did: a parameter removed, renamed or remapped, or state changed
  without a migration. Before 1.0 these are minor releases.
- **minor**: new parameters, presets or features.
- **patch**: fixes, and Soundor upgrades that change nothing users see.

The plugin's ID, `dev.soundor.orbit`, never changes: hosts know the plugin by
the class IDs derived from it.

## Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org).
[release-please](https://github.com/googleapis/release-please) keeps a release
pull request open with the next version in `apps/plugin/package.json`
(which `soundor.config.ts` reports to hosts) and `apps/plugin/CHANGELOG.md`,
from the commits that touch `apps/plugin`. Merging it tags the release and
runs `.github/workflows/release.yml`: the checks, the VST3 built on Linux and
Windows and validated by pluginval, the zips, `SHA256SUMS` and their
provenance uploaded to the draft release, which is then published, and the
website deployed. A run that stopped before publishing finishes from
Actions → Release → Run workflow, with the draft's tag.
