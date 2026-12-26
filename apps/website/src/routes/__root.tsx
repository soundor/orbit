import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { RootProvider } from 'fumadocs-ui/provider/tanstack';

import { Analytics } from '../components/analytics';
import { SearchDialog } from '../components/search-dialog';
import { pageUrl } from '../page-url';

import styles from '../styles.css?url';

export const Route = createRootRoute({
  head: ({ matches }) => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Soundor Orbit: a three-voice stereo delay' },
      {
        name: 'description',
        content:
          'Soundor Orbit is a free three-voice stereo delay for Linux and Windows. Try it in your browser, then download the VST3.',
      },
      { property: 'og:site_name', content: 'Soundor Orbit' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'Soundor Orbit' },
      {
        property: 'og:image',
        content: 'https://orbit.soundor.dev/social-preview.png',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      ...matches
        .slice(1)
        .slice(-1)
        .flatMap((page) =>
          page.status === 'success'
            ? [{ rel: 'canonical', href: pageUrl(page.pathname) }]
            : [],
        ),
      { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
      { rel: 'stylesheet', href: styles },
      { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  component: Root,
});

function Root() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <Analytics />
      </head>
      <body>
        <RootProvider search={{ SearchDialog }}>
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
