import { loadFont } from '@remotion/fonts';
import { Video } from '@remotion/media';
import type { CSSProperties, ReactNode } from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FPS } from './timeline';

export const SANS = 'Inter';
export const PAPER = '#ececec';
loadFont({ family: SANS, url: staticFile('fonts/Inter-Variable.ttf'), weight: '100 900' });

export const useT = () => useCurrentFrame() / FPS;
export const useU = () => {
  const { width, height } = useVideoConfig();
  return Math.min(width, height) / 1080;
};
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ramp = (t: number, t0: number, dur: number) => clamp01((t - t0) / dur);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const fill: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

export const Photo = ({ src, style, pos = 'center' }: { src: string; style?: CSSProperties; pos?: string }) => (
  <Img src={staticFile(src)} style={{ ...fill, objectFit: 'cover', objectPosition: pos, ...style }} />
);

export const Clip = ({ src, from = 0, rate = 1, style }: { src: string; from?: number; rate?: number; style?: CSSProperties }) => (
  <Video
    src={staticFile(src)}
    muted
    trimBefore={Math.round(from * FPS)}
    playbackRate={rate}
    objectFit="cover"
    style={{ ...fill, ...style }}
  />
);

// Postage stamp: scalloped perforation cut into a rectangle. Children fill it.
export const Stamp = ({ w, h, children, bg }: { w: number; h: number; children?: ReactNode; bg?: string }) => {
  const u = useU();
  const r = 13 * u;
  const step = r * 2.6;
  const holes: string[] = [];
  const nx = Math.round(w / step);
  const ny = Math.round(h / step);
  for (let i = 0; i <= nx; i++) {
    const cx = (i / nx) * w;
    holes.push(`radial-gradient(circle at ${cx}px 0px, transparent ${r}px, black ${r + 0.5}px)`);
    holes.push(`radial-gradient(circle at ${cx}px ${h}px, transparent ${r}px, black ${r + 0.5}px)`);
  }
  for (let j = 0; j <= ny; j++) {
    const cy = (j / ny) * h;
    holes.push(`radial-gradient(circle at 0px ${cy}px, transparent ${r}px, black ${r + 0.5}px)`);
    holes.push(`radial-gradient(circle at ${w}px ${cy}px, transparent ${r}px, black ${r + 0.5}px)`);
  }
  const mask = holes.join(',');
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: bg, WebkitMaskImage: mask, WebkitMaskComposite: 'source-in', maskImage: mask, maskComposite: 'intersect' }}>
      {children}
    </div>
  );
};
