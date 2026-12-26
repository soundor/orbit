import { SegmentedControl, type SegmentOption } from '@soundor/components';
import type { ThemeName } from '@soundor/components/theme';
import { Moon, Sun } from '@soundor/icons/lucide';

import { setTheme, useThemeName } from './theme';

const themes: readonly SegmentOption<ThemeName>[] = [
  { value: 'light', label: 'Light theme', icon: Sun },
  { value: 'dark', label: 'Dark theme', icon: Moon },
];

export function ThemeSwitch() {
  return (
    <SegmentedControl
      size="sm"
      label="Theme"
      styles={{
        root: { padding: 2, borderRadius: 6 },
        segment: { height: 18, minWidth: 28, paddingHorizontal: 0 },
        label: { fontSize: 10, lineHeight: 14 },
      }}
      options={themes}
      value={useThemeName()}
      onChange={setTheme}
    />
  );
}
