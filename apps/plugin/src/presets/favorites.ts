import { useSyncExternalStore } from 'react';
import type { PresetRef } from 'soundor:presets';
import { storage } from 'soundor:storage';

// The starred presets: the user's own, for every project, kept in the
// plugin's storage as the theme is.

const KEY = 'favoritePresets';

/** A preset as one string: its source and its id there. */
export const presetKey = (ref: PresetRef) => `${ref.source}:${ref.id}`;

let favorites: readonly string[] = [];
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: readonly string[]) {
  if (
    next.length === favorites.length &&
    next.every((key, index) => key === favorites[index])
  ) {
    return;
  }
  favorites = next;
  listeners.forEach((listener) => listener());
}

export const useFavorites = () =>
  useSyncExternalStore(subscribe, () => favorites);

async function read(): Promise<readonly string[]> {
  const saved = await storage.get(KEY);
  return Array.isArray(saved)
    ? saved.filter((key) => typeof key === 'string')
    : [];
}

/** Reads the stored stars, which another instance may have changed. */
export async function loadFavorites(): Promise<void> {
  try {
    const pending = writing;
    await pending;
    const saved = await read();
    if (pending === writing) publish(saved);
  } catch (error) {
    console.warn('Orbit could not read the favorite presets', error);
  }
}

let writing: Promise<void> = Promise.resolve();

/** Shows the change at once, and makes it to what is stored by then. */
function change(edit: (keys: readonly string[]) => readonly string[]) {
  publish(edit(favorites));
  writing = writing
    .then(async () => storage.set(KEY, edit(await read())))
    .catch((error: unknown) =>
      console.warn('Orbit could not store the favorite presets', error),
    );
}

export function setFavorite(ref: PresetRef, on: boolean) {
  const key = presetKey(ref);
  change((keys) => [
    ...keys.filter((other) => other !== key),
    ...(on ? [key] : []),
  ]);
}

/** Keeps a renamed preset's star. */
export function moveFavorite(from: PresetRef, to: PresetRef) {
  const [old, now] = [presetKey(from), presetKey(to)];
  change((keys) => keys.map((key) => (key === old ? now : key)));
}
