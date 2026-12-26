import { textStyle, useTheme } from '@soundor/components/theme';
import { Text, View } from '@soundor/react';
import type { PresetParameters } from 'soundor:presets';

import { beatLabel, milliseconds } from '../../echo-map/timing';
import { voices } from '../../echo-map/voices';

export function EchoPreview({ values }: { values: PresetParameters }) {
  const theme = useTheme();
  const times = [values.time1, values.time2, values.time3];
  const levels = [values.level1, values.level2, values.level3];
  const caption = textStyle(theme, 'caption');

  return (
    <View style={{ gap: 5 }}>
      <Text style={textStyle(theme, 'section')}>ECHO VOICES</Text>
      {voices.map(({ color }, index) => {
        const time = times[index]!;
        const timing = values.sync
          ? beatLabel(time)
          : `${Math.round(milliseconds(time, false, 120))} ms`;
        const level = Math.round(levels[index]! * 100);
        return (
          <View key={color} style={{ gap: 3 }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={caption}>{`Echo ${index + 1} · ${timing}`}</Text>
              <Text style={caption}>{`${level}%`}</Text>
            </View>
            <View
              style={{
                height: 4,
                borderRadius: theme.radius.radiusFull,
                backgroundColor: theme.color.surface,
              }}
            >
              <View
                style={{
                  height: 4,
                  width: `${level}%`,
                  borderRadius: theme.radius.radiusFull,
                  backgroundColor: color,
                }}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}
