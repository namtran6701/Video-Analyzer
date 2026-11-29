import type { Pose } from './lib/camera';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const BPM = 150;
export const BEAT = (FPS * 60) / BPM; // 12 frames
export const at = (beats: number) => Math.round(beats * BEAT);
export const TOTAL = at(124);

export const color = {
  stage: '#fcfcf8',
  stageSoft: '#e9efef',
  ink: '#1c2c2e',
  inkDim: 'rgba(28,44,46,.6)',
  stackInk: '#8d9696',
  black: '#000000',
  accent: '#eeff97',
  accentSoft: 'rgba(238,255,151,.5)',
  night: '#000000',
  smoke: ['#1c2c2e', '#0f1a1b', '#2f4648'],
  chat: '#faf9f5',
  chatLine: '#e6e3da',
  chatMuted: '#8a877f',
  ok: '#3f9b5b',
} as const;

export const font = {
  sans: "'Plex', sans-serif",
  mono: "'PlexMono', monospace",
  lead: 56,
  statement: 96,
  punch: 150,
  tagline: 64,
} as const;

export const shadow = {
  float: '0 30px 80px rgba(15,26,27,.18), 0 2px 8px rgba(15,26,27,.08)',
  hard: `4px 4px 0 ${'#1c2c2e'}`,
  glow: '0 0 18px 4px #fff',
} as const;

export const motion = {
  typeCharsPerFrame: 0.6,
  cardCharsPerFrame: 1,
  pushThrough: 12,
  pushScale: 2.2,
  whiteGap: 3,
  slotRoll: 8,
  waveSettle: 15,
} as const;

export const flat = (x: number, y: number, s = 1): Pose => ({ x, y, s, rx: 0, rz: 0 });
export const tilted = (x: number, y: number, s: number, rx = 10, rz = -6): Pose => ({ x, y, s, rx, rz });
