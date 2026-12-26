/**
 * A played note and its fading repeats on the hero grid, either side of the
 * title, fading out as they reach it.
 */
const BASE = 130;
const pulses = [
  { x: 70, level: 1, voice: 1 },
  { x: 190, level: 0.68, voice: 2 },
  { x: 310, level: 0.42, voice: 3 },
];
const top = (level: number) => BASE - level * 105;
const curve = Array.from({ length: 111 }, (_, i) => {
  const x = i * 4;
  const height = pulses.reduce(
    (sum, pulse) => sum + pulse.level * Math.exp(-(((x - pulse.x) / 26) ** 2)),
    0,
  );
  return `${i === 0 ? 'M' : 'L'}${x} ${top(height).toFixed(1)}`;
}).join(' ');

export function HeroEchoes({ right = false }: { readonly right?: boolean }) {
  const id = right ? 'echoes-right' : 'echoes-left';
  // Mirrored on the right, where the voices run the other way round.
  const color = (voice: number) =>
    `var(--orbit-voice-${right ? 4 - voice : voice})`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 440 180"
      className={`pointer-events-none absolute top-1/2 -z-10 hidden w-[calc(50%-17rem)] max-w-xl -translate-y-1/2 [mask-image:linear-gradient(to_right,black_60%,transparent)] lg:block ${right ? 'right-0 -scale-x-100' : 'left-0'}`}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="440">
          {pulses.map(({ x, voice }) => (
            <stop key={x} offset={x / 440} stopColor={color(voice)} />
          ))}
        </linearGradient>
      </defs>
      <path
        d={`M0 ${BASE}H440`}
        className="stroke-fd-foreground/25"
        strokeDasharray="3 5"
      />
      <path d={`${curve} V${BASE} H0 Z`} fill={`url(#${id})`} opacity={0.12} />
      <path d={curve} stroke={`url(#${id})`} strokeWidth={2} fill="none" />
      {pulses.map(({ x, level, voice }) => (
        <circle key={x} cx={x} cy={top(level)} r={8} fill={color(voice)} />
      ))}
    </svg>
  );
}
