import { Button, DropdownMenu, EmptyState } from '@soundor/components';
import { textStyle, useTheme } from '@soundor/components/theme';
import { Ellipsis, AudioWaveform } from '@soundor/icons/lucide';
import { Text, View } from '@soundor/react';
import { presets, type Preset } from 'soundor:presets';

import { setFavorite } from '../favorites';
import { EchoPreview } from './echo-preview';
import { FavoriteStar } from './favorite-star';
import {
  PresetActions,
  type LoadState,
  type PresetAction,
} from './preset-actions';

const WIDTH = 248;

/** The selected preset: its echo voices, and what can be done with it. */
export function PresetDetails({
  preset,
  loadState,
  favorite,
  onAction,
}: {
  preset: Preset | null;
  loadState: LoadState;
  favorite: boolean;
  onAction: (action: PresetAction, preset: Preset) => void;
}) {
  const theme = useTheme();
  return (
    <View
      style={{
        width: WIDTH,
        flexShrink: 0,
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderLeftWidth: theme.size.borderHairline,
        borderColor: theme.color.divider,
      }}
    >
      {preset ? (
        <>
          <Summary preset={preset} edited={loadState === 'edited'} />
          <View style={{ flex: 1 }} />
          <View style={{ flexDirection: 'row', gap: theme.spacing.spaceSm }}>
            <Button
              accessibilityState={{ checked: favorite }}
              onPress={() => setFavorite(preset.ref, !favorite)}
              renderLeadingIcon={() => (
                <FavoriteStar
                  size={13}
                  favorite={favorite}
                  color={
                    favorite ? theme.color.warning : theme.color.textSecondary
                  }
                />
              )}
              styles={{ root: { flex: 1 } }}
            >
              {favorite ? 'Favorite' : 'Add to favorites'}
            </Button>
            <DropdownMenu>
              <DropdownMenu.Trigger>
                <Button
                  accessibilityLabel="More actions"
                  leadingIcon={Ellipsis}
                  styles={{ root: { width: 34, paddingHorizontal: 0 } }}
                />
              </DropdownMenu.Trigger>
              <DropdownMenu.Content side="top" align="end">
                <PresetActions
                  preset={preset}
                  loadState={loadState}
                  favorite={favorite}
                  onAction={onAction}
                />
              </DropdownMenu.Content>
            </DropdownMenu>
          </View>
        </>
      ) : (
        <EmptyState
          icon={AudioWaveform}
          title="Select a preset to see its echoes"
        />
      )}
    </View>
  );
}

function Summary({ preset, edited }: { preset: Preset; edited: boolean }) {
  const theme = useTheme();
  const { parameters, state } = presets.read(preset.ref);
  const kind =
    preset.ref.source === 'factory' ? 'Factory preset' : 'User preset';
  return (
    <>
      <View style={{ gap: 3 }}>
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={textStyle(theme, 'title')}
        >
          {preset.name}
        </Text>
        <Text style={textStyle(theme, 'caption')}>{kind}</Text>
      </View>
      <EchoPreview values={parameters} />
      {preset.ref.source === 'factory' && (
        <Text style={textStyle(theme, 'caption')}>
          {state.presetDescription}
        </Text>
      )}
      {edited && (
        <Text style={textStyle(theme, 'caption', theme.color.warning)}>
          You have unsaved changes. This preview shows the saved settings.
        </Text>
      )}
    </>
  );
}
