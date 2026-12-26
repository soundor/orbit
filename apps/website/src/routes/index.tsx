import { createFileRoute } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';

import { Downloads } from '../components/downloads';
import { EchoTails } from '../components/echo-tails';
import { Gallery } from '../components/gallery';
import { HeroActions } from '../components/hero-actions';
import { HeroEchoes } from '../components/hero-echoes';
import {
  Docs,
  EchoMap,
  MorePlugins,
  Performing,
  Questions,
  TryIt,
} from '../components/home-sections';
import { SiteFooter } from '../components/site-footer';
import { homeLinks, layoutOptions } from '../layout-options';
import { released, version } from '../release';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Soundor Orbit | Free three-voice stereo delay' },
      {
        name: 'description',
        content:
          'Try Soundor Orbit in your browser. Drag three echoes in time and level, loop them with Hold and audition presets. Download the free VST3 for Linux or Windows.',
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <HomeLayout {...layoutOptions} links={homeLinks}>
      <main className="relative isolate w-full overflow-hidden">
        <div className="relative">
          {/* A faint grid behind the hero. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] [background-image:linear-gradient(to_right,var(--color-fd-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-fd-border)_1px,transparent_1px)] [background-size:48px_48px] opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)]"
          />
          <HeroEchoes />
          <HeroEchoes right />
          <section
            aria-labelledby="hero-heading"
            className="mx-auto flex max-w-2xl flex-col items-center px-4 py-10 text-center sm:pt-16 sm:pb-12"
          >
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,12vw,3rem)] leading-none font-semibold tracking-[-0.055em] sm:text-7xl"
            >
              Soundor Orbit
            </h1>
            <p className="mt-4 max-w-xl text-lg text-balance text-fd-muted-foreground sm:text-xl">
              A free stereo delay with three echoes you drag into place, tempo
              sync, and Hold to loop them while you play.
            </p>
            <HeroActions />
          </section>
        </div>
        {/* Screenshots of the editor, the ones either side peeking in from the edges. */}
        <section
          id="play"
          aria-label="Orbit in action"
          className="pb-16 sm:pb-24"
        >
          <Gallery />
        </section>
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-[960px]">
            <EchoTails />
            <Performing />
            <TryIt />
          </div>
          <section
            id="download"
            aria-labelledby="download-heading"
            className="mx-auto max-w-3xl scroll-mt-20 pb-16 text-center sm:pb-24"
          >
            <h2
              id="download-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Download Soundor Orbit{released && ` ${version}`}
            </h2>
            <p className="mt-2 mb-8 text-fd-muted-foreground">
              VST3 for 64-bit Linux and Windows.
            </p>
            <Downloads centered />
          </section>
          <div className="mx-auto max-w-[960px]">
            <EchoMap />
            <Questions />
            <Docs />
            <MorePlugins />
          </div>
        </div>
      </main>
      <SiteFooter />
    </HomeLayout>
  );
}
