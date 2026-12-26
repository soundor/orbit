import { expect, test } from '@playwright/test';

import { openOrbit } from './orbit';

test('user presets can be shared as files and persist after reload', async ({
  page,
}, testInfo) => {
  await openOrbit(page);
  const open = page.getByRole('button', { name: 'Open preset browser' });
  const browser = page.getByRole('dialog', { name: 'Presets' });
  await page.getByRole('button', { name: 'Save preset' }).click();
  await page.getByRole('menuitem', { name: 'Save as new preset…' }).click();
  const save = page.getByRole('dialog', { name: 'Save as new preset' });
  await save.getByRole('textbox', { name: 'Name' }).fill('My delay');
  await save.getByRole('button', { name: 'Save', exact: true }).click();
  await open.click();
  await expect(browser.getByRole('option', { name: 'My delay' })).toBeVisible();
  await browser.getByRole('button', { name: 'Close preset browser' }).click();

  await page.getByRole('button', { name: 'Save preset' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('menuitem', { name: 'Download preset file' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/\.orbit$/);
  const path = testInfo.outputPath(file.suggestedFilename());
  await file.saveAs(path);

  await open.click();
  const chooser = page.waitForEvent('filechooser');
  await browser.getByRole('button', { name: 'Import from file…' }).click();
  await (await chooser).setFiles(path);
  const imported = browser.getByRole('option', { name: 'My delay 2' });
  await expect(imported).toBeVisible();

  await imported.click();
  await page.keyboard.press('F2');
  const rename = page.getByRole('dialog', { name: 'Rename preset' });
  await rename.getByRole('textbox', { name: 'Name' }).fill('Long delay');
  await rename.getByRole('button', { name: 'Rename' }).click();
  await expect(
    browser.getByRole('option', { name: 'Long delay' }),
  ).toBeVisible();

  await page.reload();
  await open.click();
  const renamed = browser.getByRole('option', { name: 'Long delay' });
  await renamed.click();
  await page.keyboard.press('Delete');
  const confirmation = page.getByRole('dialog', {
    name: 'Delete “Long delay”?',
  });
  await confirmation.getByRole('button', { name: 'Delete' }).click();
  await expect(renamed).toHaveCount(0);
  await expect(browser.getByRole('option', { name: 'My delay' })).toBeVisible();
});
