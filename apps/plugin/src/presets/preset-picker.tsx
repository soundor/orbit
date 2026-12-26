import {
  Button,
  DropdownMenu,
  Menu,
  Tooltip,
  type ButtonProps,
} from '@soundor/components';
import { textStyle, useTheme } from '@soundor/components/theme';
import { ChevronDown, Library } from '@soundor/icons/lucide';
import { Text, View } from '@soundor/react';
import { useRef, useState } from 'react';
import type { Preset } from 'soundor:presets';
import type { UiNode } from 'soundor:ui';

import { PresetBrowser } from './browser/browser';
import { loadFavorites, presetKey, useFavorites } from './favorites';
import {
  loadPreset,
  samePreset,
  stepPreset,
  usePresetList,
  useSelectedPreset,
} from './library';
import { PresetArrow, PRESET_ARROW_WIDTH } from './preset-arrow';
import { SaveMenu } from './save-menu';

const HEIGHT = 28;
/** Inside the capsule's hairline edge. */
const INNER_HEIGHT = HEIGHT - 2;
const FIELD_WIDTH = 252;
const FIELD_PADDING = 10;
const SOURCE_WIDTH = 46;
/** Two arrows, the field, two dividers and the edge. */
const WIDTH = 2 * PRESET_ARROW_WIDTH + FIELD_WIDTH + 2 + 2;
const MENU_MAX_HEIGHT = 508;

/** Previous, the loaded preset with its menu, and next, joined in one capsule. */
export function PresetPicker() {
  const theme = useTheme();
  const capsule = useRef<UiNode>(null);
  const [browserOpen, setBrowserOpen] = useState(false);
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.spaceSm,
      }}
    >
      <View
        ref={capsule}
        accessibilityRole="toolbar"
        accessibilityLabel="Presets"
        style={{
          width: WIDTH,
          height: HEIGHT,
          flexShrink: 0,
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: theme.radius.radiusMd + 1,
          borderWidth: theme.size.borderHairline,
          borderColor: theme.color.border,
          backgroundColor: theme.color.surfaceElevated,
        }}
      >
        <PresetArrow
          direction="previous"
          height={INNER_HEIGHT}
          onPress={() => stepPreset(-1)}
        />
        <Hairline />
        <DropdownMenu onOpenChange={(open) => open && void loadFavorites()}>
          <DropdownMenu.Trigger>
            <PresetField />
          </DropdownMenu.Trigger>
          <DropdownMenu.Content
            size="md"
            anchor={capsule}
            initialFocus="checked"
            accessibilityLabel="Presets"
            styles={{
              root: { width: WIDTH, maxHeight: MENU_MAX_HEIGHT },
              label: ({ checked }) => checked && { fontWeight: 'bold' },
            }}
          >
            <PresetMenu onBrowse={() => setBrowserOpen(true)} />
          </DropdownMenu.Content>
        </DropdownMenu>
        <Hairline />
        <PresetArrow
          direction="next"
          height={INNER_HEIGHT}
          onPress={() => stepPreset(1)}
        />
      </View>
      <SaveMenu />
      <PresetBrowser open={browserOpen} onOpenChange={setBrowserOpen} />
    </View>
  );
}

/** The loaded preset. The menu's trigger gives it the props it passes on. */
function PresetField(
  trigger: Pick<ButtonProps, 'ref' | 'onPress' | 'accessibilityState'>,
) {
  const theme = useTheme();
  const { ref, source, name: selectedName, modified } = useSelectedPreset();
  const name = ref ? selectedName : 'Custom';
  const status = source ?? (ref ? 'missing' : 'custom');
  return (
    // The whole name, which the field may cut short.
    <Tooltip content={modified ? `${name} (unsaved changes)` : name}>
      <Button
        {...trigger}
        variant="ghost"
        size="sm"
        accessibilityLabel={[
          `Preset: ${name}`,
          status,
          ...(modified ? ['modified'] : []),
        ].join(', ')}
        styles={{
          root: ({ hovered }) => ({
            width: FIELD_WIDTH,
            height: INNER_HEIGHT,
            paddingHorizontal: 0,
            borderWidth: 0,
            borderRadius: 0,
            backgroundColor: hovered ? theme.color.surface : 'transparent',
          }),
        }}
      >
        <View
          style={{
            width: FIELD_WIDTH - 2 * FIELD_PADDING,
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.spaceMd,
          }}
        >
          <Text
            style={[textStyle(theme, 'technical'), { width: SOURCE_WIDTH }]}
          >
            {status.toUpperCase()}
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[textStyle(theme, 'button'), { flex: 1, minWidth: 0 }]}
          >
            {name}
          </Text>
          {modified && (
            <View
              style={{
                width: 6,
                height: 6,
                flexShrink: 0,
                borderRadius: 3,
                backgroundColor: theme.color.textSecondary,
              }}
            />
          )}
          <ChevronDown
            size={12}
            color={theme.color.textMuted}
            strokeWidth={1.75}
          />
        </View>
      </Button>
    </Tooltip>
  );
}

function PresetMenu({ onBrowse }: { onBrowse: () => void }) {
  const { factory, user } = usePresetList();
  const keys = useFavorites();
  const favorites = [...factory, ...user].filter((preset) =>
    keys.includes(presetKey(preset.ref)),
  );
  return (
    <>
      {favorites.length > 0 && (
        <>
          <Menu.Label>Favorites</Menu.Label>
          <PresetItems presets={favorites} />
        </>
      )}
      <Menu.Label>Factory</Menu.Label>
      <PresetItems presets={factory} />
      <Menu.Label>User</Menu.Label>
      {user.length > 0 ? (
        <PresetItems presets={user} />
      ) : (
        <Menu.Item disabled>No user presets yet</Menu.Item>
      )}
      <Menu.Footer>
        <Menu.Item icon={Library} onPress={onBrowse}>
          Open preset browser…
        </Menu.Item>
      </Menu.Footer>
    </>
  );
}

function PresetItems({ presets }: { presets: readonly Preset[] }) {
  const { ref: selected } = useSelectedPreset();
  return presets.map((preset) => (
    <Menu.Item
      key={presetKey(preset.ref)}
      checked={samePreset(preset.ref, selected)}
      onPress={() => loadPreset(preset)}
    >
      {preset.name}
    </Menu.Item>
  ));
}

function Hairline() {
  const theme = useTheme();
  return (
    <View
      style={{
        width: theme.size.borderHairline,
        height: 16,
        backgroundColor: theme.color.divider,
      }}
    />
  );
}
