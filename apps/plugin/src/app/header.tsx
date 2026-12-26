import { useTheme } from '@soundor/components/theme';
import { View } from '@soundor/react';

import { BypassToggle } from '../controls/bypass-toggle';
import { PresetPicker } from '../presets/preset-picker';
import { Logo } from './logo';
import { ThemeSwitch } from './theme-switch';

export function Header() {
  const { spacing } = useTheme();
  return (
    <View
      style={{
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Logo />
      <PresetPicker />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.spaceMd,
        }}
      >
        <ThemeSwitch />
        <BypassToggle />
      </View>
    </View>
  );
}
