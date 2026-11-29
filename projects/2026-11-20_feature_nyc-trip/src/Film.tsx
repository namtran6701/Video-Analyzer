import { loadFont } from '@remotion/fonts';
import type { ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export const SERIF = 'Cormorant Garamond';
loadFont({ family: SERIF, url: staticFile('fonts/cormorant-garamond-latin-300-normal.woff2'), weight: '300' });
loadFont({ family: SERIF, url: staticFile('fonts/cormorant-garamond-latin-300-italic.woff2'), weight: '300', style: 'italic' });

// Film print look: S-curve with deep blacks, teal shadows, warm highlights, softened saturation,
// and halation (highlights bleed a red-orange glow), all in one SVG filter on the picture.
const FilmDefs = ({ k }: { k: number }) => (
  <svg width={0} height={0} style={{ position: 'absolute' }}>
    <defs>
      <filter id="film" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feComponentTransfer in="SourceGraphic" result="curve">
          <feFuncR type="table" tableValues="0.02 0.07 0.2 0.44 0.69 0.88 0.97" />
          <feFuncG type="table" tableValues="0.02 0.07 0.2 0.43 0.67 0.85 0.95" />
          <feFuncB type="table" tableValues="0.05 0.1 0.22 0.42 0.63 0.8 0.9" />
        </feComponentTransfer>
        <feColorMatrix in="curve" type="saturate" values="0.92" result="graded" />
        <feColorMatrix
          in="graded"
          type="matrix"
          values="0.3 0.59 0.11 0 -0.62  0.3 0.59 0.11 0 -0.62  0.3 0.59 0.11 0 -0.62  0 0 0 1 0"
          result="hi"
        />
        <feGaussianBlur in="hi" stdDeviation={14 * k} result="hiBlur" />
        <feColorMatrix in="hiBlur" type="matrix" values="1.6 0 0 0 0  0 0.55 0 0 0  0 0 0.25 0 0  0 0 0 1 0" result="halo" />
        <feBlend in="graded" in2="halo" mode="screen" />
      </filter>
    </defs>
  </svg>
);

// Wraps the picture: grade, gentle gate weave, vignette and cinema bars.
export const Film = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const k = width / 1080;
  const wx = (Math.sin(frame * 0.71) + Math.sin(frame * 1.37 + 1.3) * 0.5) * 0.9 * k;
  const wy = (Math.sin(frame * 0.53 + 2.1) + Math.sin(frame * 1.91) * 0.5) * 0.9 * k;
  const bar = height * 0.075;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <FilmDefs k={k} />
      <AbsoluteFill style={{ filter: 'url(#film)', transform: `translate(${wx}px, ${wy}px) scale(1.01)` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 85% 70% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)' }} />
      <AbsoluteFill style={{ justifyContent: 'space-between' }}>
        <div style={{ height: bar, background: '#000' }} />
        <div style={{ height: bar, background: '#000' }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Opening title: wide-tracked serif that slowly tightens, with a thin italic line under it.
export const Title = ({ from, to }: { from: number; to: number }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const p = interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeIn = Easing.out(Easing.cubic)(interpolate(frame, [from, from + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const fadeOut = interpolate(frame, [to - 12, to], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sub = interpolate(frame, [from + 12, from + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const a = Math.min(fadeIn, fadeOut);
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 140 * u }}>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 300,
          fontSize: 92 * u,
          letterSpacing: `${0.62 - 0.2 * p}em`,
          marginRight: `-${0.62 - 0.2 * p}em`,
          color: '#f4ede2',
          opacity: a,
          filter: `blur(${(1 - fadeIn) * 8 * u}px)`,
          textShadow: `0 0 ${30 * u}px rgba(0,0,0,0.45)`,
        }}
      >
        NEW YORK
      </div>
      <div
        style={{
          marginTop: 18 * u,
          fontFamily: SERIF,
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 40 * u,
          letterSpacing: '0.08em',
          color: 'rgba(244,237,226,0.85)',
          opacity: Math.min(sub, fadeOut),
        }}
      >
        2019 – 2026
      </div>
    </AbsoluteFill>
  );
};

// Chapter line: small italic serif low on the frame, fading in and out over about two seconds.
export const Chapter = ({ at, text }: { at: number; text: string }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const u = width / 1080;
  const a = interpolate(frame, [at + 3, at + 15, at + 50, at + 62], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 80 * u,
        bottom: height * 0.24,
        fontFamily: SERIF,
        fontStyle: 'italic',
        fontWeight: 300,
        fontSize: 64 * u,
        letterSpacing: '0.04em',
        color: '#f4ede2',
        opacity: a,
        transform: `translateY(${(1 - a) * 10 * u}px)`,
        textShadow: `0 0 ${18 * u}px rgba(0,0,0,0.75), 0 0 ${40 * u}px rgba(0,0,0,0.5)`,
      }}
    >
      {text}
    </div>
  );
};
