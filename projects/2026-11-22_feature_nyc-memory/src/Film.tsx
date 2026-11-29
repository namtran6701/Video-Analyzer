import { Audio } from '@remotion/media';
import type { ReactNode } from 'react';
import { AbsoluteFill, getStaticFiles, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Bloom, type P, Portal, Push, pushPoint, pushRect, type R } from './lib/anchor';
import { Finish } from './lib/finish';
import {
  Aerial, Bar, BAR_LIGHT, BILLBOARD, Bridge, BRIDGE_SKY, Bus, Car, CAR_LIGHT, Card, City, Deer, Dinner, Drive, DRIVE_LIGHT, DRIVE_VP, Home, Hudson, LAMP,
  MID_P, MID_PUSH, MID_WINDOW, Midtown, Night, Open, PASTE_NIGHT, Radio, Stamps, SUB_DOOR, SUB_PUSH, SUB_VP, Subway, SUN, Times, WALL_PUSH, WallSt, WINDSHIELD,
} from './Shots';
import { END, f, OPEN, T } from './timeline';
import { Clip, easeInOut, ramp, useT } from './ui';

// Shots in story order, each with its own clock start.
const SHOTS: [number, ReactNode][] = [
  [T.open, <Open />],
  [T.deer, <Deer />],
  [T.stamps, <Stamps />],
  [T.fish, <Hudson />],
  [T.home, <Home />],
  [T.drive, <Drive />],
  [T.city, <City />],
  [T.bus, <Bus />],
  [T.subway, <Subway dur={T.times - T.subway} />],
  [T.times, <Times />],
  [T.night, <Night />],
  [T.wall, <WallSt dur={T.bar - T.wall} />],
  [T.bar, <Bar />],
  [T.bridge, <Bridge />],
  [T.card, <Card />],
  [T.car, <Car />],
  [T.midtown, <Midtown dur={T.radio - T.midtown} />],
  [T.radio, <Radio />],
  [T.dinner, <Dinner />],
  [T.aerial, <Aerial dur={END - T.aerial} />],
];

// How each shot hands over to the next. A cut is seamless: the next shot was already playing inside this one.
type Join =
  | { s: number; e: number; kind: 'cut' }
  | { s: number; e: number; kind: 'portal'; r: R; shape?: 'rect' | 'oval' }
  | { s: number; e: number; kind: 'bloom'; pa: P; pb: P; color: string; dark?: boolean }
  | { s: number; e: number; kind: 'push'; pa: P; pb: P }
  | { s: number; e: number; kind: 'wipe' };
const cut = (s: number): Join => ({ s, e: s, kind: 'cut' });
const JOINS: Join[] = [
  cut(9.03),
  cut(T.stamps),
  cut(17.65),
  { s: T.home, e: 22.31, kind: 'bloom', pa: SUN, pb: [0.4, 0.5], color: '#ffd9a0' },
  { s: T.drive, e: 25.77, kind: 'bloom', pa: [0.5, 0.5], pb: DRIVE_LIGHT, color: '#fff1d6', dark: true },
  { s: T.city, e: 29.26, kind: 'push', pa: DRIVE_VP, pb: [0.5, 0.5] },
  cut(T.bus),
  { s: T.subway, e: 37.35, kind: 'portal', r: WINDSHIELD },
  { s: T.times, e: 41.93, kind: 'portal', r: pushRect(SUB_DOOR, SUB_VP, SUB_PUSH) },
  { s: T.night, e: 46.52, kind: 'portal', r: PASTE_NIGHT },
  { s: T.wall, e: 51.06, kind: 'portal', r: BILLBOARD },
  { s: T.bar, e: 55.63, kind: 'bloom', pa: pushPoint(LAMP, [0.5, 0.5], WALL_PUSH), pb: BAR_LIGHT, color: '#b483ff' },
  { s: T.bridge, e: 57.94, kind: 'bloom', pa: BAR_LIGHT, pb: BRIDGE_SKY, color: '#ead2ff' },
  cut(T.card),
  cut(61.95),
  { s: T.midtown, e: 64.8, kind: 'bloom', pa: CAR_LIGHT, pb: [0.5, 0.3], color: '#fff3dc' },
  { s: T.radio, e: 67.65, kind: 'portal', r: pushRect(MID_WINDOW, MID_P, MID_PUSH) },
  { s: T.dinner, e: 71.05, kind: 'wipe' },
  { s: T.aerial, e: 73.93, kind: 'bloom', pa: [0.5, 0.55], pb: [0.5, 0.5], color: '#ffd49a' },
];

if (JOINS.length !== SHOTS.length - 1) throw new Error('one join between each pair of shots');

// A shot whose clock started at `clock`, shown from s to e (seconds).
const Place = ({ clock, s, e, children }: { clock: number; s: number; e: number; children: ReactNode }) =>
  f(e) > f(s) ? (
    <Sequence from={f(s)} durationInFrames={f(e) - f(s)}>
      <Sequence from={f(clock) - f(s)}>{children}</Sequence>
    </Sequence>
  ) : null;

const JoinBody = ({ j, a, b }: { j: Join; a: ReactNode; b: ReactNode }) => {
  const k = useCurrentFrame() / Math.max(1, f(j.e) - f(j.s));
  switch (j.kind) {
    case 'portal':
      return <Portal k={k} r={j.r} shape={j.shape} a={a} b={b} />;
    case 'bloom':
      return <Bloom k={k} a={a} b={b} pa={j.pa} pb={j.pb} color={j.color} dark={j.dark} />;
    case 'push':
      return <Push k={k} a={a} b={b} pa={j.pa} pb={j.pb} />;
    case 'wipe':
      return (
        <AbsoluteFill>
          {a}
          <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - easeInOut(k)) * 100}% 0 0)` }}>{b}</AbsoluteFill>
        </AbsoluteFill>
      );
    default:
      return null;
  }
};

const Story = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    {SHOTS.map(([clock, node], i) => (
      <Place key={`s${i}`} clock={clock} s={i === 0 ? 0 : JOINS[i - 1].e} e={i === SHOTS.length - 1 ? END : JOINS[i].s}>
        {node}
      </Place>
    ))}
    {JOINS.map((j, i) =>
      j.kind === 'cut' ? null : (
        <Sequence key={`j${i}`} from={f(j.s)} durationInFrames={f(j.e) - f(j.s)}>
          <JoinBody
            j={j}
            a={<Sequence from={f(SHOTS[i][0]) - f(j.s)}>{SHOTS[i][1]}</Sequence>}
            b={<Sequence from={f(SHOTS[i + 1][0]) - f(j.s)}>{SHOTS[i + 1][1]}</Sequence>}
          />
        </Sequence>
      ),
    )}
  </AbsoluteFill>
);

// Where the Studio preview sits in the recording, as fractions of the frame.
const PREVIEW = { x: 0.167, y: 0.0505, w: 0.666 };

// After the play press the film starts inside the Studio preview, then grows to fill the frame.
const FromPreview = ({ children }: { children: ReactNode }) => {
  const t = useT();
  const { width, height } = useVideoConfig();
  const k = easeInOut(ramp(t, 0.2, 0.65));
  const s = PREVIEW.w + (1 - PREVIEW.w) * k;
  return (
    <AbsoluteFill style={{ transformOrigin: '0 0', transform: `translate(${PREVIEW.x * width * (1 - k)}px, ${PREVIEW.y * height * (1 - k)}px) scale(${s})` }}>
      {children}
    </AbsoluteFill>
  );
};

const hasMix = () => getStaticFiles().some((s) => s.name === 'mix.wav');

export const Film = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Finish>
      <Sequence durationInFrames={OPEN + 30}>
        <Clip src="clips/studio_open.mp4" />
      </Sequence>
      <Sequence from={OPEN}>
        <FromPreview>
          <Story />
        </FromPreview>
      </Sequence>
    </Finish>
    {hasMix() && <Audio src={staticFile('mix.wav')} />}
  </AbsoluteFill>
);
