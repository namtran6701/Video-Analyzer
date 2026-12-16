// Shot-to-shot handoffs. Copy to src/lib/transitions.tsx, next to kit.tsx.
// Each one carries a detail from the old picture into the new one instead of dissolving them.
// Style-neutral and pure: same t, same pixels. t is seconds local to the Sequence, start/dur in seconds.
// `from` and `to` are full-frame nodes (a screenshot, a UI rebuild, a type layer). Bands renders each one
// once per band, so keep them static content, not components that count their own frames.
import { useId, useMemo, type CSSProperties, type ReactNode } from 'react';
import { AbsoluteFill, random, useVideoConfig } from 'remotion';
import { getLength, getPointAtLength } from '@remotion/paths';
import { clamp01, inExpo, outExpo, outQuart, ramp } from './kit';

const full: CSSProperties = { position: 'absolute', inset: 0 };

// Pixelate the old picture up to `cell` px, cut at the coarsest frame, resolve the new one.
// Register the detail the viewer follows at the same spot in both pictures. dur about 0.28 s.
export const ResolutionCut = ({ t, start, dur = 0.28, from, to, cell = 48, peak = 0.41 }: {
  t: number; start: number; dur?: number; from: ReactNode; to: ReactNode; cell?: number; peak?: number;
}) => {
  const id = useId().replace(/:/g, '');
  const p = clamp01((t - start) / dur);
  const after = p >= peak;
  const k = after ? 1 - outQuart(clamp01((p - peak) / (1 - peak))) : clamp01(p / peak) ** 2;
  const c = Math.round(cell * k);
  return (
    <AbsoluteFill>
      {c >= 4 && (
        <svg width={0} height={0} style={{ position: 'absolute' }}>
          <filter id={id} x={0} y={0} width="100%" height="100%" filterUnits="userSpaceOnUse">
            <feFlood x={c / 2 - 1} y={c / 2 - 1} width={2} height={2} />
            <feComposite width={c} height={c} />
            <feTile result="grid" />
            <feComposite in="SourceGraphic" in2="grid" operator="in" />
            <feMorphology operator="dilate" radius={c / 2} />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{ filter: c >= 4 ? `url(#${id})` : undefined }}>{after ? to : from}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// The new picture grows out of a point cell by cell, a thin accent edge riding just ahead.
// origin is where the action happened (fractions of the frame). dur 0.4 to 0.7 s.
export const AdvancingMatte = ({ t, start, dur = 0.55, from, to, origin = [0.5, 0.5], cell = 40, jitter = 0.08, edge = 0.06, accent, seed = 7 }: {
  t: number; start: number; dur?: number; from: ReactNode; to: ReactNode; origin?: [number, number];
  cell?: number; jitter?: number; edge?: number; accent?: string; seed?: number;
}) => {
  const { width, height } = useVideoConfig();
  const p = outQuart(clamp01((t - start) / dur)) * (1 + edge + jitter);
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const reach = Math.hypot(Math.max(origin[0], 1 - origin[0]) * width, Math.max(origin[1], 1 - origin[1]) * height);
  let mask = '';
  let ink = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const d = Math.hypot((c + 0.5) * cell - origin[0] * width, (r + 0.5) * cell - origin[1] * height) / reach;
      const local = (p - d - random(`${seed}-${r}-${c}`) * jitter) / edge;
      if (local >= 1) mask += `<rect x="${c * cell}" y="${r * cell}" width="${cell + 1}" height="${cell + 1}"/>`;
      else if (local > 0) {
        mask += `<rect x="${c * cell}" y="${r * cell}" width="${cell + 1}" height="${cell + 1}" fill-opacity="${local.toFixed(3)}"/>`;
        if (accent) ink += `<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill-opacity="${(1 - local).toFixed(3)}"/>`;
      }
    }
  }
  const svg = (body: string, fill: string) =>
    `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><g fill="${fill}">${body}</g></svg>`)}")`;
  return (
    <AbsoluteFill>
      <AbsoluteFill>{from}</AbsoluteFill>
      <AbsoluteFill style={{ maskImage: svg(mask, '#fff'), WebkitMaskImage: svg(mask, '#fff') }}>{to}</AbsoluteFill>
      {accent && ink && <div style={{ ...full, backgroundImage: svg(ink, accent) }} />}
    </AbsoluteFill>
  );
};

// A line of type opens a slot, the new item is already inside it, then the slot drives the words off frame.
// open: [t0, d] about 0.17 s. drive: [t0, d] about 0.35 s, or leave it out to stay as an inline slot.
// gap and height are the slot size in px; the slot grows to the full frame width while driving.
export const OpenSeam = ({ t, left, right, inside, open, drive, gap, height, style }: {
  t: number; left: ReactNode; right: ReactNode; inside: ReactNode; open: [number, number]; drive?: [number, number];
  gap: number; height: number; style?: CSSProperties;
}) => {
  const { width, height: H } = useVideoConfig();
  const o = ramp(t, open[0], open[1], outExpo);
  const d = drive ? ramp(t, drive[0], drive[1], inExpo) : 0;
  const w = gap * o + (width * 1.02 - gap) * d;
  const h = height + (H * 1.02 - height) * d;
  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'nowrap', whiteSpace: 'nowrap', ...style }}>
      <div>{left}</div>
      <div style={{ width: w, height: o > 0 ? h : 0, overflow: 'hidden', position: 'relative', flex: 'none', borderRadius: height * 0.12 * (1 - d) }}>
        {o > 0 && <div style={{ position: 'absolute', left: '50%', top: '50%', width: width, height: H, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{inside}</div>}
      </div>
      <div>{right}</div>
    </AbsoluteFill>
  );
};

// The frame cut into strips along measured edges (chart rows, a strip of frames, UI sections).
// Each strip carries the old picture out and the new one in, `order` (0..1 each) staggering them,
// blurred along the travel. cuts are the interior boundaries in px. dur 0.27 to 0.5 s.
export const Bands = ({ t, start, dur = 0.4, from, to, cuts, order, axis = 'x', direction = -1, lag = 0.4, blur = 24 }: {
  t: number; start: number; dur?: number; from: ReactNode; to: ReactNode; cuts: number[]; order?: number[];
  axis?: 'x' | 'y'; direction?: 1 | -1; lag?: number; blur?: number;
}) => {
  const { width, height } = useVideoConfig();
  const id = useId().replace(/:/g, '');
  const span = axis === 'x' ? height : width;
  const travel = axis === 'x' ? width : height;
  const edges = [0, ...cuts, span];
  const p = clamp01((t - start) / dur);
  return (
    <AbsoluteFill>
      {edges.slice(1).map((e, i) => {
        const s = edges[i];
        const q = clamp01((p - (order?.[i] ?? i / (edges.length - 2 || 1)) * lag) / (1 - lag));
        const eased = q < 0.5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2;
        const speed = q > 0 && q < 1 ? Math.min(1, (q < 0.5 ? q : 1 - q) * 4) : 0;
        const off = direction * eased * travel;
        const sd = blur * speed;
        const move = (v: number) => (axis === 'x' ? `translateX(${v}px)` : `translateY(${v}px)`);
        const clip: CSSProperties = axis === 'x' ? { top: s, height: e - s, left: 0, right: 0 } : { left: s, width: e - s, top: 0, bottom: 0 };
        const shift: CSSProperties = axis === 'x' ? { top: -s, left: 0, width, height } : { left: -s, top: 0, width, height };
        return (
          <div key={i} style={{ position: 'absolute', overflow: 'hidden', ...clip }}>
            {sd > 0.5 && (
              <svg width={0} height={0} style={{ position: 'absolute' }}>
                <filter id={`${id}${i}`} x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation={axis === 'x' ? `${sd} 0` : `0 ${sd}`} />
                </filter>
              </svg>
            )}
            <div style={{ position: 'absolute', ...shift, filter: sd > 0.5 ? `url(#${id}${i})` : undefined }}>
              {q < 1 && <div style={{ ...full, transform: move(off) }}>{from}</div>}
              {q > 0 && <div style={{ ...full, transform: move(off - direction * travel) }}>{to}</div>}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// The same ink reused: one shape's contour breaks into points that fly along a bent path and land on the next.
// fromPath/toPath are SVG path data in one viewBox, drawn at (x, y, size) in px. dur 0.3 to 0.5 s.
// Shapes are filled at rest, so the caller shows the real artwork before start and after start + dur.
export const InkTransfer = ({ t, start, dur = 0.4, fromPath, toPath, viewBox, x, y, size, color, count = 600, dot = 2.5, bend = [0.12, -0.1], stagger = 0.24, seed = 2 }: {
  t: number; start: number; dur?: number; fromPath: string; toPath: string; viewBox: [number, number, number, number];
  x: number; y: number; size: number; color: string; count?: number; dot?: number; bend?: [number, number]; stagger?: number; seed?: number;
}) => {
  const p = clamp01((t - start) / dur);
  const [vx, vy, vw, vh] = viewBox;
  const k = size / Math.max(vw, vh);
  const pairs = useMemo(() => {
    const la = getLength(fromPath);
    const lb = getLength(toPath);
    return Array.from({ length: count }, (_, i) => [getPointAtLength(fromPath, (la * i) / count)!, getPointAtLength(toPath, (lb * i) / count)!] as const);
  }, [fromPath, toPath, count]);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const [a, b] = pairs[i];
    const q = outQuart(clamp01((p - random(`${seed}-${i}`) * stagger) / (1 - stagger)));
    const mx = (a.x + b.x) / 2 + bend[0] * vw;
    const my = (a.y + b.y) / 2 + bend[1] * vh;
    const px = (1 - q) ** 2 * a.x + 2 * (1 - q) * q * mx + q * q * b.x;
    const py = (1 - q) ** 2 * a.y + 2 * (1 - q) * q * my + q * q * b.y;
    pts.push(<circle key={i} cx={(px - vx) * k} cy={(py - vy) * k} r={dot * (0.6 + Math.sin(q * Math.PI) * 0.6)} />);
  }
  const fromInk = 1 - ramp(p, 0, 0.15, outQuart);
  const toInk = ramp(p, 0.6, 0.35, outQuart);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }} width={vw * k} height={vh * k}>
      <g transform={`scale(${k}) translate(${-vx} ${-vy})`} fill={color}>
        <path d={fromPath} opacity={fromInk} />
        <path d={toPath} opacity={toInk} />
      </g>
      {p > 0 && p < 1 && <g fill={color}>{pts}</g>}
    </svg>
  );
};

// A word group arriving at near-final size: a small shift and softness resolving in 0.1 to 0.2 s.
// Absent before `at`, already visible on that frame. The next group can start before this one settles.
export const FocusIn = ({ t, at, dur = 0.18, shift = [16, 0], blur = 5, children, style }: {
  t: number; at: number; dur?: number; shift?: [number, number]; blur?: number; children: ReactNode; style?: CSSProperties;
}) => {
  if (t < at) return null;
  const e = 1 - ramp(t, at, dur, outExpo);
  return (
    <div style={{ display: 'inline-block', transform: `translate(${shift[0] * e}px, ${shift[1] * e}px)`, filter: e > 0.01 ? `blur(${blur * e}px)` : undefined, ...style }}>
      {children}
    </div>
  );
};

// Real examples streaming past a protected read, one every `every` s, on lanes at different depths:
// the near lane accelerates, the far one brakes. At `pickAt` everything stops, the rest clear and `pick` stays.
// items are tiles (screenshots, cards) of size tile px. protect is the height in px kept clear around the centre.
export const PassingImages = ({ t, start, items, every = 0.14, cross = 1.1, tile, protect, pick, pickAt, blur = 18 }: {
  t: number; start: number; items: ReactNode[]; every?: number; cross?: number; tile: [number, number];
  protect: number; pick?: number; pickAt?: number; blur?: number;
}) => {
  const { width, height, fps } = useVideoConfig();
  const tt = pickAt === undefined ? t : Math.min(t, pickAt);
  const clear = pickAt === undefined ? 0 : ramp(t, pickAt, 0.2, outQuart);
  const lanes = [
    { y: height / 2 - protect / 2 - tile[1] * 0.55, scale: 1, ease: (v: number) => v ** 1.6, z: 2 },
    { y: height / 2 + protect / 2 + tile[1] * 0.8 * 0.55, scale: 0.8, ease: (v: number) => 1 - (1 - v) ** 1.6, z: 1 },
  ];
  return (
    <AbsoluteFill>
      {items.map((node, i) => {
        const lane = lanes[i % 2];
        const born = start + i * every;
        const u = (tt - born) / cross;
        if (u < 0 || u > 1) return null;
        const w = tile[0] * lane.scale;
        const xAt = (v: number) => width + w / 2 - (width + w) * lane.ease(Math.min(1, v));
        const x = xAt(u);
        // Travel over one frame sets the blur, so fast tiles smear and slow ones stay sharp.
        const sd = pickAt === undefined || t < pickAt ? Math.min(blur, Math.abs(x - xAt(u + 1 / (cross * fps)))) / 4 : 0;
        const fade = i === pick ? 1 : 1 - clear;
        if (fade <= 0) return null;
        return (
          <div key={i} style={{ position: 'absolute', left: x - w / 2, top: lane.y - (tile[1] * lane.scale) / 2, width: w, height: tile[1] * lane.scale, opacity: fade, zIndex: lane.z, filter: sd > 0.2 ? `blur(${sd}px)` : undefined }}>
            <div style={{ width: tile[0], height: tile[1], transform: `scale(${lane.scale})`, transformOrigin: '0 0' }}>{node}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Light where two things touch: charges in about 0.07 s from `at`, falls off over `decay` s.
// Screen-blended over whatever is below; fully gone by at + attack + decay, so the clean UI returns.
export const ContactLight = ({ t, at, x, y, radius, color, gain = 0.8, attack = 0.07, decay = 0.25, stretch = 1 }: {
  t: number; at: number; x: number; y: number; radius: number; color: string; gain?: number; attack?: number; decay?: number; stretch?: number;
}) => {
  if (t < at || t > at + attack + decay) return null;
  const a = t < at + attack ? ramp(t, at, attack, outQuart) : 1 - ramp(t, at + attack, decay, outQuart);
  const r = radius * (0.7 + 0.3 * ramp(t, at, attack + decay, outQuart));
  return (
    <div style={{ position: 'absolute', left: x - r * stretch, top: y - r, width: r * 2 * stretch, height: r * 2, borderRadius: '50%', mixBlendMode: 'screen', pointerEvents: 'none', opacity: a * gain, background: `radial-gradient(closest-side, ${color}, transparent)` }} />
  );
};
