import { textStyle, useTheme } from '@soundor/components/theme';
import { Text, View } from '@soundor/react';

import { PresetBrowser } from './browser/browser';
import {
  samePreset,
  stepPreset,
  usePresetList,
  useSelectedPreset,
} from './library';
import { PresetArrow } from './preset-arrow';
import { SaveMenu } from './save-menu';

/** The current preset, previous and next shortcuts, and the full library. */
export function PresetPicker() {
  const theme = useTheme();
  const { factory } = usePresetList();
  const selection = useSelectedPreset();
  const index = factory.findIndex((entry) =>
    samePreset(entry.ref, selection.ref),
  );
  const category =
    index >= 0
      ? String(index + 1).padStart(2, '0')
      : selection.source === 'user'
        ? 'USER'
        : selection.ref
          ? 'MISSING'
          : 'CUSTOM';

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.spaceSm,
      }}
    >
      <PresetArrow direction="previous" onPress={() => stepPreset(-1)} />
      <View style={{ width: 164, gap: theme.spacing.spaceXxs }}>
        <Text style={textStyle(theme, 'technical')}>
          PRESET / {category}
          {selection.modified ? ' *' : ''}
        </Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={textStyle(theme, 'title')}
        >
          {selection.ref ? selection.name : 'Custom'}
        </Text>
      </View>
      <PresetArrow direction="next" onPress={() => stepPreset(1)} />
      <SaveMenu />
      <PresetBrowser />
    </View>
  );
}
