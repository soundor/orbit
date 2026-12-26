import { registerFonts } from '@soundor/components';
import { render } from '@soundor/react';

import { CoveredEditor } from './app/covered-editor';
import { loadTheme } from './app/theme';

void registerFonts().catch((error: unknown) =>
  console.warn('Orbit fonts could not load', error),
);
void loadTheme().then(() => render(<CoveredEditor />));
