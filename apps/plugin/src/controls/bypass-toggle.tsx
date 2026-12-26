import { Toggle } from '@soundor/components';
import { useTheme } from '@soundor/components/theme';
import { parameters } from 'soundor:parameters';

export function BypassToggle() {
  return (
    <Toggle
      parameter={parameters.bypass}
      label="Bypass"
      accessibilityLabel="Global bypass"
      size="sm"
      color={useTheme().color.displayWarning}
    />
  );
}
