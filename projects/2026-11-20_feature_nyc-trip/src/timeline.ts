export const FPS = 30;
export const AUDIO = 'mix.wav'; // "New York, New York" 2:34.5 to the end, plus transition SFX
export const f = (s: number) => Math.round(s * FPS);

// Measured beats of song.wav (librosa), seconds.
// prettier-ignore
export const B = [
  0.03, 0.61, 1.19, 1.72, 2.26, 2.81, 3.35, 3.91, 4.39, 4.95, 5.53, 6.11, 6.67, 7.23, 7.78, 8.36, 8.92, 9.48, 10.04, 10.57,
  11.13, 11.66, 12.22, 12.75, 13.26, 13.8, 14.35, 14.91, 15.45, 15.96, 16.47, 17.02, 17.54, 18.05, 18.63, 19.21, 19.74,
  20.28, 20.76, 21.3, 21.85, 22.41, 22.95, 23.48, 23.99, 24.5, 24.99, 25.48, 25.96, 26.45, 26.96, 27.47, 27.98, 28.5,
  29.01, 29.56, 30.12, 30.72, 31.35, 31.98, 32.58, 33.19, 33.84, 34.46, 35.11, 35.74, 36.39, 36.99, 37.64, 38.25, 38.9,
  39.5, 40.15, 40.76, 41.27, 41.8, 42.33, 42.87, 43.4,
];

export type Dir = 'l' | 'r' | 'u' | 'd';
export type Move = 'in' | 'out' | 'up' | 'down' | 'left' | 'right';
// Transition into a shot, centred on its cut. Hard cut when omitted.
export type Tr = { whip: Dir } | 'zoom' | 'leak' | 'sky' | 'portal' | 'pull' | 'bleed' | 'match' | 'spin';
export type Shot = {
  t: number; // cut time, seconds
  src: string;
  trim?: number; // clip start, seconds
  ramp?: [number, number]; // playback speed at the cut, then settling to (x realtime)
  cx?: number; // crop centre, 0..1
  ax?: number; // subject anchor in frame, 0..1: lined up near centre across cuts
  ay?: number;
  exit?: [number, number]; // spot in this shot (frame 0..1) the next 'portal' shot grows out of, or 'match' pushes into
  into?: [number, number]; // spot in this shot the previous one shrinks into ('pull')
  spin?: boolean; // part of the continuous rotation chain
  move: Move;
  tr?: Tr;
  lift?: number; // brighten dark shots
};

const ph = (b: number, id: string, move: Move, extra: Partial<Shot> = {}): Shot => ({ t: B[b], src: `photos/${id}.jpg`, move, ...extra });
const cl = (b: number, id: string, trim: number, move: Move, extra: Partial<Shot> = {}): Shot => ({ t: B[b], src: `clips/${id}.mp4`, trim, move, ...extra });

// Mostly hard cuts on the beat. Three signature moves only, at section changes:
// leak into leaving, portal into coming back, leak into the last shot.
export const SHOTS: Shot[] = [
  { ...cl(0, 'IMG_3619', 1.5, 'in', { ramp: [1, 0.5] }), t: 0 },
  // "I'm gonna make a brand new start of it": 2019
  ph(5, 'IMG_9186', 'in'),
  ph(9, 'F5ED84B5', 'right'),
  ph(12, 'F4A0D3BC', 'out'),
  cl(15, 'IMG_2361', 4.5, 'in'),
  // "in old New York"
  cl(18, 'IMG_9682', 0.3, 'in'),
  cl(22, 'IMG_5324', 0, 'in'),
  // brass vamp: college years
  cl(25, 'AF39BD7A', 1, 'in'),
  cl(28, '8237FF5B', 1, 'in'),
  cl(31, 'IMG_7837', 0.5, 'in'),
  cl(34, 'BD6D839C', 1, 'in'),
  // "And if I can make it there"
  cl(37, 'BC5D887A', 0.3, 'in'),
  ph(40, 'IMG_7170', 'right', { cx: 0.45 }),
  ph(41, 'IMG_7995', 'in', { lift: 0.2 }),
  ph(43, '39AA275E', 'up'),
  // "I'm gonna make it anywhere": leaving the state
  cl(45, '913A962A', 3, 'in', { tr: 'leak', exit: [0.5, 0.62] }),
  // "It's up to you": coming back
  ph(53, 'IMG_7667', 'in', { tr: 'portal' }),
  cl(55, 'DF9766D1', 2, 'in', { ramp: [1.4, 0.8] }),
  // "New York"
  ph(59, 'IMG_7685', 'in'),
  ph(61, 'IMG_7691', 'in'),
  cl(64, 'IMG_7721', 0.7, 'in', { ramp: [1.6, 0.7] }),
  ph(67, 'IMG_7698', 'in'),
  ph(69, 'IMG_7703', 'in', { lift: 0.3 }),
  ph(71, 'IMG_7711', 'in', { lift: 0.3 }),
  // final "New York"
  ph(72, 'IMG_7701', 'in'),
  { ...cl(0, 'IMG_7670', 0.2, 'in', { lift: 0.35, tr: 'leak', ramp: [0.6, 0.45] }), t: 44.0 },
];

// Small chapter lines, seconds.
export const CHAPTERS: [number, string][] = [
  [B[25], 'New Paltz'],
  [B[45], 'Leaving'],
  [B[53], 'Back'],
];

// 60 fps frame counts in public/seq/<name>/
// prettier-ignore
export const SEQ: Record<string, number> = {
  IMG_3619: 653, IMG_9682: 248, AF39BD7A: 429, IMG_7837: 511, IMG_5324: 291, IMG_2361: 435, '8237FF5B': 617, IMG_7721: 392, BC5D887A: 487, IMG_7670: 179, BD6D839C: 385, DF9766D1: 507, '913A962A': 681,
};

export const SPIN = { mid: 33.2, rate: 5 }; // degrees per second through the tower chain

export const DURATION = f(48.85);
export const FADE = f(3);
