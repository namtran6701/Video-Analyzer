import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Img, random, staticFile } from 'remotion';
import { clamp01, Caret, outQuart } from './lib/kit';
import { color, font, shadow } from './tokens';

// ---------- Backgrounds ----------

export const Smoke = ({ t, seed = 'smoke' }: { t: number; seed?: string }) => (
  <AbsoluteFill style={{ background: color.smoke[1], overflow: 'hidden' }}>
    {[0, 1, 2, 3].map((i) => {
      const r = (k: string) => random(`${seed}-${i}-${k}`);
      const x = 50 + 34 * Math.sin(t * (0.25 + r('fx') * 0.2) + r('px') * 6.28);
      const y = 50 + 28 * Math.cos(t * (0.2 + r('fy') * 0.2) + r('py') * 6.28);
      const c = i % 2 ? color.smoke[2] : color.smoke[0];
      return (
        <div
          key={i}
          style={{
            position: 'absolute', left: `${x}%`, top: `${y}%`, width: 1400, height: 1100,
            transform: 'translate(-50%,-50%)',
            background: `radial-gradient(closest-side, ${c} 0%, ${c}cc 35%, transparent 100%)`,
            opacity: 0.85,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

// ---------- Type ----------

export type Seg = { text: string; accent?: boolean };

// Types left-anchored at the x where the finished line will be centered (the invisible copy sets the box).
// The accent segment gets a lime block that wipes in left to right at flipAt (or as it types when flipAt is null).
export const TypeLine = ({
  segs, t, t0, cps, size, ink = color.ink, flipAt = null, caret = true, weight = 400, caps = false, style,
}: {
  segs: Seg[]; t: number; t0: number; cps: number; size: number; ink?: string; flipAt?: number | null;
  caret?: boolean; weight?: number; caps?: boolean; style?: CSSProperties;
}) => {
  const full = segs.map((s) => s.text).join('');
  const n = Math.max(0, Math.min(full.length, Math.floor((t - t0) * cps)));
  const done = n >= full.length;
  const doneAt = t0 + full.length / cps;
  let left = n;
  const base: CSSProperties = { fontFamily: font.sans, fontSize: size, fontWeight: weight, color: ink, whiteSpace: 'pre', lineHeight: 1.25, textTransform: caps ? 'uppercase' : undefined, letterSpacing: caps ? '0.02em' : '-0.01em' };
  const render = (hidden: boolean) =>
    segs.map((s, i) => {
      const shown = hidden ? s.text : s.text.slice(0, Math.max(0, left));
      if (!hidden) left -= s.text.length;
      if (!s.accent) return <span key={i}>{shown}</span>;
      const p = flipAt == null ? 1 : outQuart(clamp01((t - flipAt) / 0.2));
      return (
        <span
          key={i}
          style={{
            background: `linear-gradient(${color.accent}, ${color.accent}) no-repeat`,
            backgroundSize: `${(hidden ? 0 : p) * 100}% 100%`,
            padding: '0 0.12em', margin: '0 -0.12em', boxDecorationBreak: 'clone',
          }}
        >
          {shown}
        </span>
      );
    });
  const showCaret = caret && t >= t0 && t < doneAt + 0.35;
  return (
    <div style={{ position: 'relative', display: 'inline-block', ...base, ...style }}>
      <span style={{ visibility: 'hidden' }}>{render(true)}</span>
      <span style={{ position: 'absolute', left: 0, top: 0 }}>
        {render(false)}
        {showCaret && <Caret t={t} h={size * 0.95} color={ink} blink={done} />}
      </span>
    </div>
  );
};

// Card on the stage: optional dim lead-in above, one main line.
export const Card = ({ lead, children, bg = color.stage }: { lead?: ReactNode; children: ReactNode; bg?: string }) => (
  <AbsoluteFill style={{ background: bg, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26 }}>
    {lead}
    {children}
  </AbsoluteFill>
);

// Letters enter on a sine baseline with a 1-frame stagger and settle in `settle` frames.
export const WaveText = ({ text, frame, start, size, ink = color.ink, accent = false, settle = 15 }: { text: string; frame: number; start: number; size: number; ink?: string; accent?: boolean; settle?: number }) => (
  <div style={{ position: 'relative', fontFamily: font.sans, fontSize: size, color: ink, whiteSpace: 'pre', letterSpacing: '-0.01em', display: 'flex', lineHeight: 1.2, padding: accent ? '0 0.14em' : undefined }}>
    {accent && <div style={{ position: 'absolute', inset: 0, background: color.accent, clipPath: `inset(0 ${(1 - clamp01((frame - start - text.length * 0.5) / 6)) * 100}% 0 0)` }} />}
    {text.split('').map((ch, i) => {
      const f = frame - start - i;
      const p = clamp01(f / settle);
      const y = f < 0 ? size * 0.6 : Math.sin(f * 0.55 + i * 0.6) * size * 0.35 * (1 - p) * (1 - p);
      return <span key={i} style={{ position: 'relative', display: 'inline-block', transform: `translateY(${y}px)`, opacity: f < 0 ? 0 : Math.min(1, f / 3) }}>{ch}</span>;
    })}
  </div>
);

// White block caret with glow, for type on black.
export const GlowCaret = ({ w, h }: { w: number; h: number }) => (
  <span style={{ display: 'inline-block', width: w, height: h, background: '#fff', boxShadow: shadow.glow, verticalAlign: 'middle' }} />
);

// ---------- Brand ----------

export const Logo = ({ width, dark = false, style }: { width: number; dark?: boolean; style?: CSSProperties }) => (
  <Img src={staticFile(dark ? 'brand/storewalk_logo_black.svg' : 'brand/storewalk_logo_white_clean.svg')} style={{ width, display: 'block', ...style }} />
);

// Claude's spark (captured from claude.ai) beside "in Claude".
export const ClaudeMark = ({ size, light = false, style }: { size: number; light?: boolean; style?: CSSProperties }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.32, fontFamily: font.sans, fontSize: size, color: light ? '#fff' : color.ink, lineHeight: 1, ...style }}>
    <Img src={staticFile('brand/claude_spark.svg')} style={{ width: size * 1.05, height: size * 1.05 }} />
    <span>in Claude</span>
  </div>
);

