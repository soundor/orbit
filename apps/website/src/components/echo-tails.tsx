import { Link } from '@tanstack/react-router';
import { useState } from 'react';

// The Drifting space preset (apps/plugin/soundor.config.ts), drawn without
// starting the web audio host.
const preset = {
  name: 'Drifting space',
  feedback: 82,
  echoes: [
    { time: 1, level: 0.7 },
    { time: 1.75, level: 0.7 },
    { time: 2.75, level: 0.7 },
  ],
};
/** Feedback's maximum, in percent. */
const MAX_FEEDBACK = 92;
const BEATS = 16;
const LANE = 46;
const HEIGHT = LANE * preset.echoes.length;
const LEFT = 12;
const x = (beat: number) => LEFT + (beat / BEATS) * 380;

/** Each voice feeds back into itself: every repeat is `feedback` of the last. */
const repeats = (time: number, level: number, feedback: number) =>
  Array.from({ length: Math.floor(BEATS / time) }, (_, i) => ({
    beat: time * (i + 1),
    level: level * feedback ** i,
  })).filter((repeat) => repeat.level > 0.01);

function Tails() {
  const [feedback, setFeedback] = useState(preset.feedback);
  return (
    <div className="rounded-2xl border bg-fd-card p-5 sm:p-6">
      <p className="font-medium">{preset.name}</p>
      <svg
        viewBox={`0 0 400 ${HEIGHT + 24}`}
        className="my-3 w-full"
        aria-hidden
      >
        {[0, 4, 8, 12, 16].map((beat) => (
          <g key={beat}>
            <path
              d={`M${x(beat)} 0V${HEIGHT}`}
              className="stroke-fd-border"
              strokeDasharray={beat === 0 ? undefined : '3 4'}
            />
            <text
              x={beat === BEATS ? 400 : beat === 0 ? 0 : x(beat)}
              y={HEIGHT + 19}
              textAnchor={
                beat === BEATS ? 'end' : beat === 0 ? 'start' : 'middle'
              }
              className="fill-fd-muted-foreground text-sm"
            >
              {beat === 0 ? 'Note' : beat === BEATS ? '16 beats' : beat}
            </text>
          </g>
        ))}
        {preset.echoes.map(({ time, level }, voice) => {
          const base = LANE * (voice + 1);
          const color = `var(--orbit-voice-${voice + 1})`;
          return (
            <g key={time}>
              <path
                d={`M${LEFT} ${base}H${x(BEATS)}`}
                className="stroke-fd-border"
              />
              {repeats(time, level, feedback / 100).map((repeat) => {
                const y = base - repeat.level * 50;
                return (
                  <g key={repeat.beat}>
                    <path
                      d={`M${x(repeat.beat)} ${base}V${y}`}
                      stroke={color}
                      strokeWidth="2"
                    />
                    <circle cx={x(repeat.beat)} cy={y} r="3.5" fill={color} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <label className="grid grid-cols-[1fr_auto] items-center gap-1 text-sm">
        Feedback
        <span className="tabular-nums" aria-hidden>
          {feedback}%
        </span>
        <input
          type="range"
          className="col-span-2 h-7 w-full cursor-pointer accent-[var(--orbit-voice-1)]"
          min={0}
          max={MAX_FEEDBACK}
          value={feedback}
          aria-valuetext={`${feedback}%`}
          onChange={(event) => setFeedback(event.currentTarget.valueAsNumber)}
        />
      </label>
    </div>
  );
}

export function EchoTails() {
  return (
    <section
      aria-labelledby="tails"
      className="grid items-center gap-6 pb-16 sm:pb-24 md:grid-cols-2 md:gap-12"
    >
      <div className="space-y-4 text-fd-muted-foreground">
        <h2
          id="tails"
          className="text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl"
        >
          Three echoes, three tails
        </h2>
        <p>
          Each echo has its own time and level, and feeds back only into itself.
          Set to different times, the three tails weave around each other
          instead of landing together.
        </p>
        <p>
          Move the slider to see how Feedback stretches the {preset.name}{' '}
          preset, from one repeat per echo to tails that last for bars. In the
          plugin, each repeat also gets darker, as Tone sets.
        </p>
        <Link
          className="inline-block text-fd-foreground underline underline-offset-4"
          to="/docs/$/"
          params={{ _splat: 'controls' }}
          hash="knobs"
        >
          Explore the knobs
        </Link>
      </div>
      <Tails />
    </section>
  );
}
