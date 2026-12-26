import type { ThemeName } from '@soundor/components/theme';
import { useSyncExternalStore } from 'react';
import { storage } from 'soundor:storage';

const KEY = 'theme';
let theme: ThemeName = 'dark';
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useThemeName() {
  return useSyncExternalStore(subscribe, () => theme);
}

export async function loadTheme() {
  try {
    const saved = await storage.get(KEY);
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (error) {
    console.warn('Orbit could not read the theme', error);
  }
}

export function setTheme(name: ThemeName) {
  if (name === theme) return;
  theme = name;
  listeners.forEach((listener) => listener());
  void storage
    .set(KEY, name)
    .catch((error: unknown) =>
      console.warn('Orbit could not store the theme', error),
    );
}
