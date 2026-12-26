import { Button, DropdownMenu, Menu } from '@soundor/components';
import { Save } from '@soundor/icons/lucide';
import { useState } from 'react';
import { presets } from 'soundor:presets';

import { FailureDialog, type Failure } from './failure-dialog';
import { exportLabel, exportPreset } from './files';
import { errorMessage, revertPreset, useSelectedPreset } from './library';
import { SaveAsDialog } from './save-as-dialog';

export function SaveMenu() {
  const { ref, source, name, modified } = useSelectedPreset();
  const [savingAs, setSavingAs] = useState(false);
  const [failure, setFailure] = useState<Failure | null>(null);
  const saveHint =
    source === 'user'
      ? modified
        ? `Overwrites “${name}”`
        : 'No unsaved changes'
      : source === 'factory'
        ? 'Factory presets are read-only'
        : 'Use Save as new preset';

  async function attempt(title: string, action: () => void | Promise<unknown>) {
    try {
      await action();
    } catch (reason) {
      setFailure({ title, message: errorMessage(reason) });
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button
            variant="ghost"
            size="sm"
            accessibilityLabel="Save preset"
            leadingIcon={Save}
            style={{ width: 28, height: 28, paddingHorizontal: 0 }}
          />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content accessibilityLabel="Save preset">
          <Menu.Item
            disabled={source !== 'user' || !modified}
            hint={saveHint}
            onPress={() => {
              if (ref && source === 'user' && modified)
                void attempt('The preset could not be saved', () =>
                  presets.overwrite(ref),
                );
            }}
          >
            Save
          </Menu.Item>
          <Menu.Item onPress={() => setSavingAs(true)}>
            Save as new preset…
          </Menu.Item>
          <Menu.Divider />
          <Menu.Item
            disabled={source === null}
            hint={modified ? 'Exports the saved settings' : undefined}
            onPress={() => {
              if (ref && source)
                void attempt('The preset could not be exported', () =>
                  exportPreset(ref),
                );
            }}
          >
            {exportLabel}
          </Menu.Item>
          {source && modified && (
            <Menu.Item
              onPress={() =>
                void attempt('The preset could not be reverted', revertPreset)
              }
            >
              Revert to saved
            </Menu.Item>
          )}
        </DropdownMenu.Content>
      </DropdownMenu>
      <SaveAsDialog open={savingAs} onClose={() => setSavingAs(false)} />
      <FailureDialog failure={failure} onClose={() => setFailure(null)} />
    </>
  );
}
