import { registerFonts } from '@soundor/components';
import { ThemeProvider } from '@soundor/components/theme';
import { render } from '@soundor/react';

import { CoveredEditor } from './app/covered-editor';

void registerFonts().catch((error: unknown) =>
  console.warn('Orbit fonts could not load', error),
);
render(
  <ThemeProvider theme="light">
    <CoveredEditor />
  </ThemeProvider>,
);
