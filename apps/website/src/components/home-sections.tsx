import { Link } from '@tanstack/react-router';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import {
  BookOpen,
  Code,
  ExternalLink,
  FileAudio,
  GitCompare,
  History,
  Keyboard,
  Library,
  Move,
  Play,
  Repeat,
  Scaling,
  ShieldCheck,
  SlidersHorizontal,
  SunMoon,
  Timer,
} from 'lucide-react';
import { useId, type ReactNode } from 'react';

import { soundor } from '../layout-options';

/**
 * On a phone, where every card takes the full width, a card puts its icon
 * beside its text rather than above it, so a list of them stays short.
 */
const row =
  'max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-3 max-sm:[&>div:first-child]:row-span-2 max-sm:[&>div:first-child]:mb-0 max-sm:[&>div:first-child]:self-start';

/** A block of the home page, headed as the Download section is. */
function Block({
  id,
  title,
  lead,
  children,
}: {
  readonly id: string;
  readonly title: string;
  readonly lead: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="scroll-mt-20 pb-16 sm:pb-24">
      <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
        <h2
          id={id}
          className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {title}
        </h2>
        <p className="mt-2 text-balance text-fd-muted-foreground">{lead}</p>
      </div>
      {children}
    </section>
  );
}

const performing = [
  {
    icon: <Repeat />,
    title: 'Hold',
    text: 'Loop whatever the echoes carry and keep playing over it. Move a held echo to change its loop’s speed and pitch.',
    hash: 'hold',
  },
  {
    icon: <Timer />,
    title: 'Sync and Free',
    text: 'Sync snaps the echoes to 1/32 notes at your song’s tempo. Free lets you place them anywhere, whatever the tempo.',
    hash: 'sync-and-free',
  },
  {
    icon: <GitCompare />,
    title: 'Bypass',
    text: 'Compare with your dry sound. Orbit fades between the two and keeps the echoes running underneath.',
    hash: 'bypass',
  },
];

export function Performing() {
  return (
    <section aria-labelledby="performing" className="pb-16 sm:pb-24">
      <h2
        id="performing"
        className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Play along with the echoes
      </h2>
      <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
        {performing.map(({ icon, title, text, hash }) => (
          <div key={title}>
            <h3 className="flex items-center gap-2 font-medium">
              <span aria-hidden className="[&>svg]:size-5">
                {icon}
              </span>
              <Link
                to="/docs/$/"
                params={{ _splat: 'controls' }}
                hash={hash}
                className="underline decoration-fd-muted-foreground/50 underline-offset-4 hover:decoration-current"
              >
                {title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const gestures = [
  {
    icon: <Move />,
    title: 'Drag to shape',
    text: 'Time across, level up and down, from 1/32 of a note to three beats.',
  },
  {
    icon: <Keyboard />,
    title: 'Use the keyboard',
    text: 'Tab to an echo, then move it with the arrow keys.',
  },
  {
    icon: <Scaling />,
    title: 'Resize the editor',
    text: 'Drag the window’s corner to zoom, from half to twice its size.',
  },
];

const knobs = [
  { name: 'Feedback', text: 'From a single repeat to long tails.' },
  { name: 'Tone', text: 'Dark to open. Each repeat darkens more.' },
  { name: 'Motion', text: 'Drift in pitch and timing, as tape does.' },
  { name: 'Spread', text: 'How far apart the echoes sit in stereo.' },
  { name: 'Mix', text: 'Your sound against the echoes.' },
];

export function EchoMap() {
  return (
    <Block
      id="echo-map"
      title="Shape it on the echo map"
      lead="Each echo is a dot: where it sits is when you hear it, and how loud."
    >
      <Cards className="sm:grid-cols-3">
        {gestures.map(({ icon, title, text }) => (
          <Card
            key={title}
            className={row}
            icon={icon}
            title={title}
            description={text}
          />
        ))}
      </Cards>
      <h3 className="mt-10 mb-4 text-sm font-medium text-fd-muted-foreground">
        Five knobs for the sound of the repeats
      </h3>
      <dl className="grid gap-px overflow-hidden rounded-xl border bg-fd-border text-sm sm:grid-cols-5">
        {knobs.map(({ name, text }) => (
          <div
            key={name}
            className="bg-fd-card p-4 max-sm:grid max-sm:grid-cols-[5.5rem_1fr] max-sm:gap-3"
          >
            <dt className="font-medium">{name}</dt>
            <dd className="text-fd-muted-foreground sm:mt-1">{text}</dd>
          </div>
        ))}
      </dl>
      <Card
        className={`mt-3 ${row}`}
        icon={<SunMoon />}
        title="Light and dark themes"
        description="Use the sun and moon switch at the top right of the editor. Orbit remembers your choice."
      />
    </Block>
  );
}

export function Questions() {
  return (
    <Block
      id="questions"
      title="Questions"
      lead="What people ask before they install it."
    >
      <Accordions className="mx-auto max-w-4xl">
        <Accordion title="Is Orbit free?">
          Yes. Its software is released under the GNU Affero General Public
          License v3, and the music you make with it is yours.
        </Accordion>
        <Accordion title="Which systems and DAWs does it run in?">
          Any DAW that loads VST3 effects, on 64-bit Linux and Windows.
        </Accordion>
        <Accordion title="Do my sessions keep working when I update?">
          Yes. Sessions and presets saved with an earlier version open as they
          were, within the same major version.
        </Accordion>
        <Accordion title="Does the browser demo upload my audio?">
          No. An audio file you choose stays on your device, and so does your
          microphone.
        </Accordion>
        <Accordion title="Can I build it myself?">
          Yes, with Node and Rust.{' '}
          <Link
            className="underline"
            to="/docs/$/"
            params={{ _splat: 'building' }}
          >
            Build from source
          </Link>{' '}
          has the steps.
        </Accordion>
      </Accordions>
    </Block>
  );
}

export function Docs() {
  return (
    <Block
      id="docs"
      title="Documentation"
      lead="What every control does, what changed, and how to build Orbit."
    >
      <Cards className="sm:grid-cols-2 lg:grid-cols-4">
        <Card
          className={row}
          icon={<SlidersHorizontal />}
          title="Controls"
          href="/docs/controls"
          description="The echo map, knobs, Hold and Bypass."
        />
        <Card
          className={row}
          icon={<BookOpen />}
          title="Presets"
          href="/docs/presets"
          description="Browse, audition, save and share."
        />
        <Card
          className={row}
          icon={<History />}
          title="Changelog"
          href="/docs/changelog"
          description="What changed in each release."
        />
        <Card
          className={row}
          icon={<Code />}
          title="Build the VST3"
          href="/docs/building"
          description="From source, for Linux and Windows."
        />
      </Cards>
    </Block>
  );
}

/**
 * Three echoes as the echo map draws them: a burst round each, quieter as
 * they go, in the voices' colours (orange, lime, purple).
 */
const signoffEchoes = [
  { x: 230, level: 0.8, color: 'var(--orbit-voice-1)' },
  { x: 520, level: 0.55, color: 'var(--orbit-voice-2)' },
  { x: 810, level: 0.35, color: 'var(--orbit-voice-3)' },
];
const BASE = 110;
const TALL = 85;
const height = (x: number) =>
  signoffEchoes.reduce(
    (sum, echo) =>
      sum +
      echo.level *
        Math.exp(-(((x - echo.x) / 38) ** 2)) *
        (0.65 + 0.35 * Math.cos((x - echo.x) / 9)),
    0,
  );
const signoffCurve = Array.from({ length: 193 }, (_, i) => {
  const x = i * 5;
  return `${i === 0 ? 'M' : 'L'}${x} ${(BASE - TALL * height(x)).toFixed(1)}`;
}).join(' ');
const signoffDots = signoffEchoes.map((echo) => ({
  ...echo,
  y: BASE - TALL * height(echo.x),
}));

function SignoffGraph() {
  const id = useId();
  return (
    <svg
      aria-hidden
      viewBox="0 0 960 130"
      preserveAspectRatio="none"
      className="block h-24 w-full sm:h-28"
    >
      <defs>
        <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="0">
          {signoffEchoes.map((echo) => (
            <stop
              key={echo.x}
              offset={echo.x / 960}
              style={{ stopColor: echo.color }}
            />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
          <stop
            offset="0"
            style={{ stopColor: 'var(--orbit-voice-2)', stopOpacity: 0.16 }}
          />
          <stop
            offset="1"
            style={{ stopColor: 'var(--orbit-voice-2)', stopOpacity: 0 }}
          />
        </linearGradient>
      </defs>
      <line
        x1="0"
        x2="960"
        y1={BASE}
        y2={BASE}
        className="stroke-fd-border"
        strokeDasharray="4 6"
        vectorEffect="non-scaling-stroke"
      />
      {signoffDots.map((dot) => (
        <line
          key={dot.x}
          x1={dot.x}
          x2={dot.x}
          y1={dot.y}
          y2={BASE}
          style={{ stroke: dot.color }}
          strokeOpacity={0.5}
          strokeDasharray="2 3"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path
        d={`${signoffCurve} L 960 130 L 0 130 Z`}
        fill={`url(#${id}-fill)`}
      />
      <path
        d={signoffCurve}
        fill="none"
        stroke={`url(#${id}-line)`}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * The page's sign-off: a panel that points to the other plugins, above three
 * echoes like the echo map's, so it reads as the end of the page rather than
 * one more card.
 */
export function MorePlugins() {
  return (
    <section aria-labelledby="more-plugins" className="pb-16 sm:pb-24">
      <div className="overflow-hidden rounded-2xl border bg-fd-card">
        <div className="flex flex-col items-start gap-6 px-6 pt-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pt-12">
          <div className="max-w-md">
            <h2
              id="more-plugins"
              className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
            >
              More plugins built with Soundor
            </h2>
            <p className="mt-2 text-balance text-fd-muted-foreground">
              Orbit is one of them. The rest are listed on soundor.dev.
            </p>
          </div>
          <a
            href={`${soundor}/plugins/`}
            className={buttonVariants({
              variant: 'primary',
              className: 'shrink-0 gap-1.5 px-4 py-2.5',
            })}
          >
            Browse plugins <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
        <div className="relative mt-6 sm:mt-8">
          <SignoffGraph />
          {/* Dots as HTML, so they stay round whatever the panel's width. */}
          {signoffDots.map((dot) => (
            <span
              key={dot.x}
              aria-hidden
              className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-fd-card shadow-sm"
              style={{
                left: `${(dot.x / 960) * 100}%`,
                top: `${(dot.y / 130) * 100}%`,
                backgroundColor: dot.color,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const demoPoints = [
  {
    icon: <Library />,
    text: 'Search by name, see each echo’s time and level, and star your favorites.',
  },
  {
    icon: <FileAudio />,
    text: 'Save your own presets and share them as .orbit files. Import them in the plugin or the demo.',
  },
  {
    icon: <ShieldCheck />,
    text: 'Try the demo phrase, a local file or your microphone. Your audio stays on your device.',
  },
];

/**
 * The way into the interactive example, which has a page of its own so the
 * home page does not load the web runtime for a visitor who only reads.
 */
export function TryIt() {
  return (
    <section aria-labelledby="try-it" className="pb-16 sm:pb-24">
      <div className="grid gap-8 rounded-2xl border bg-fd-card p-6 sm:p-10 md:grid-cols-2 md:items-center md:gap-12">
        <div className="flex flex-col items-start">
          <h2
            id="try-it"
            className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
          >
            Audition the factory presets
          </h2>
          <p className="mt-2 text-balance text-fd-muted-foreground">
            Press Play in the demo and select <strong>Drifting space</strong> in
            the preset browser. You’ll hear it right away. Choose{' '}
            <strong>Load</strong> to keep it or <strong>Cancel</strong> to
            return to your sound.
          </p>
          <Link
            to="/demo/"
            className={buttonVariants({
              variant: 'primary',
              className: 'mt-6 gap-2 px-5 py-3 text-base',
            })}
          >
            <Play aria-hidden className="size-4" /> Open the demo
          </Link>
        </div>
        <ul className="flex flex-col divide-y rounded-xl border bg-fd-background text-sm">
          {demoPoints.map(({ icon, text }) => (
            <li key={text} className="flex items-center gap-3 px-4 py-3.5">
              <span
                aria-hidden
                className="shrink-0 text-fd-muted-foreground [&>svg]:size-4"
              >
                {icon}
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
