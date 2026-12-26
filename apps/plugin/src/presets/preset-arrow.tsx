import { Button, Tooltip } from '@soundor/components';
import { useTheme } from '@soundor/components/theme';
import { ChevronLeft, ChevronRight } from '@soundor/icons/lucide';

export const PRESET_ARROW_WIDTH = 26;

/** A step button with rounded corners along the outer edge of the picker. */
export function PresetArrow({
  direction,
  height,
  onPress,
}: {
  direction: 'previous' | 'next';
  height: number;
  onPress: () => void;
}) {
  const theme = useTheme();
  const previous = direction === 'previous';
  const Icon = previous ? ChevronLeft : ChevronRight;
  const label = previous ? 'Previous preset' : 'Next preset';
  const radius = theme.radius.radiusMd;
  const corners = previous
    ? { borderTopLeftRadius: radius, borderBottomLeftRadius: radius }
    : { borderTopRightRadius: radius, borderBottomRightRadius: radius };

  return (
    <Tooltip content={label}>
      <Button
        size="sm"
        variant="ghost"
        accessibilityLabel={label}
        onPress={onPress}
        renderLeadingIcon={() => (
          <Icon
            size={14}
            color={theme.color.textSecondary}
            strokeWidth={1.75}
          />
        )}
        styles={{
          root: ({ hovered }) => ({
            width: PRESET_ARROW_WIDTH,
            height,
            paddingHorizontal: 0,
            borderWidth: 0,
            borderRadius: 0,
            ...corners,
            backgroundColor: hovered ? theme.color.surface : 'transparent',
          }),
        }}
      />
    </Tooltip>
  );
}
