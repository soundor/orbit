import { usePresetSelection } from '@soundor/react';
import { useSyncExternalStore } from 'react';
import { presets, type Preset, type PresetRef } from 'soundor:presets';

export function loadPreset(preset: Preset) {
  presets.load(preset.ref, { history: true });
}

export function revertPreset() {
  const { selected, name } = presets.getSnapshot();
  if (selected)
    presets.load(selected, { history: { label: `Revert ${name}` } });
}

export const samePreset = (a: PresetRef, b: PresetRef | null) =>
  a.source === b?.source && a.id === b.id;

interface PresetList {
  factory: readonly Preset[];
  user: readonly Preset[];
}

let cache: { all: readonly Preset[]; list: PresetList } | null = null;

/** The factory presets in the config's order, and the user's by name. */
function presetList(): PresetList {
  const all = presets.list();
  if (cache?.all !== all) {
    const from = (source: PresetRef['source']) =>
      all.filter((p) => p.ref.source === source);
    cache = {
      all,
      list: {
        factory: from('factory'),
        user: from('user').sort((a, b) => a.name.localeCompare(b.name)),
      },
    };
  }
  return cache.list;
}

const subscribe = (listener: () => void) => presets.subscribe(listener);

export const usePresetCatalog = () =>
  useSyncExternalStore(subscribe, () => presets.list());

export const usePresetList = () => useSyncExternalStore(subscribe, presetList);

/**
 * Loads the preset after or before the selected one, in library order and
 * around its ends. With none selected, it starts from the end it steps from.
 */
export function stepPreset(delta: -1 | 1) {
  const { factory, user } = presetList();
  const all = [...factory, ...user];
  const { selected } = presets.getSnapshot();
  const index = all.findIndex((preset) => samePreset(preset.ref, selected));
  const from = index < 0 && delta < 0 ? 0 : index;
  const preset = all[(from + delta + all.length) % all.length];
  if (preset) loadPreset(preset);
}

/** The selected preset, and whether its settings have changed. */
export function useSelectedPreset() {
  const {
    selected: ref,
    name,
    modified,
    missing,
  } = usePresetSelection(presets);
  return {
    ref,
    /** Null when there is no such preset to load again. */
    source: ref && !missing ? ref.source : null,
    name: name ?? 'Untitled',
    modified,
  };
}

export const errorMessage = (reason: unknown) =>
  reason instanceof Error ? reason.message : String(reason);
