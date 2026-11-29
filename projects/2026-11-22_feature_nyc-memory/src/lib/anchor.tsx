// Transitions that hand one shot to the next through something on screen.
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { clamp01, easeInOut } from '../ui';

export type R = [number, number, number, number]; // x, y, w, h as fractions of the frame
export type P = [number, number];

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Camera move that grows rect r until its width fills the frame (p = 1), keeping it vertically centered.
export const zoomInto = (r: R, p: number, W: number, H: number) => {
  const S = 1 / r[2];
  const s = Math.pow(S, p);
  const q = (s - 1) / (S - 1);
  const x = lerp(r[0] * W, 0, q);
  const y = lerp(r[1] * H, (H - r[3] * H * S) / 2, q);
  return {
    transform: `translate(${x - s * r[0] * W}px, ${y - s * r[1] * H}px) scale(${s})`,
    box: [x, y, s * r[2] * W, s * r[3] * H] as R,
  };
};

// Scale about a point, for pushes that a later anchor has to follow.
export const pushAt = (p: P, z: number): CSSProperties => ({ transformOrigin: `${p[0] * 100}% ${p[1] * 100}%`, transform: `scale(${z})` });
export const pushRect = (r: R, p: P, z: number): R => [p[0] + (r[0] - p[0]) * z, p[1] + (r[1] - p[1]) * z, r[2] * z, r[3] * z];
export const pushPoint = (q: P, p: P, z: number): P => [p[0] + (q[0] - p[0]) * z, p[1] + (q[1] - p[1]) * z];

// Zoom into a region of your own scene.
export const Cam = ({ r, p, children }: { r: R; p: number; children: ReactNode }) => {
  const { width, height } = useVideoConfig();
  return <AbsoluteFill style={{ transformOrigin: '0 0', transform: zoomInto(r, p, width, height).transform }}>{children}</AbsoluteFill>;
};

// Zoom into rect r of shot a; shot b is already playing inside it and takes over the frame.
export const Portal = ({ k, r, shape = 'rect', a, b }: { k: number; r: R; shape?: 'rect' | 'oval'; a: ReactNode; b: ReactNode }) => {
  const { width: W, height: H } = useVideoConfig();
  const p = easeInOut(k);
  const cam = zoomInto(r, p, W, H);
  const f = easeInOut(clamp01((p - 0.5) / 0.5));
  const box = cam.box.map((v, i) => lerp(v, [0, 0, W, H][i], f)) as R;
  const sc = Math.max(box[2] / W, box[3] / H);
  const bx = box[0] + (box[2] - W * sc) / 2;
  const by = box[1] + (box[3] - H * sc) / 2;
  const clip =
    shape === 'oval'
      ? `ellipse(${lerp(box[2] / 2, W * 0.75, f)}px ${lerp(box[3] / 2, H * 0.75, f)}px at ${box[0] + box[2] / 2}px ${box[1] + box[3] / 2}px)`
      : `inset(${box[1]}px ${W - box[0] - box[2]}px ${H - box[1] - box[3]}px ${box[0]}px)`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transformOrigin: '0 0', transform: cam.transform }}>{a}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>
        <AbsoluteFill style={{ transformOrigin: '0 0', transform: `translate(${bx}px, ${by}px) scale(${sc})` }}>{b}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// A light in shot a blooms until it fills the frame, then recedes into a light in shot b.
// dark: shot a goes dark first (lights out), and only b's light blooms.
export const Bloom = ({ k, a, b, pa, pb, color, dark = false }: { k: number; a: ReactNode; b: ReactNode; pa: P; pb: P; color: string; dark?: boolean }) => {
  const { width: W, height: H } = useVideoConfig();
  const first = k < 0.5;
  const g = dark ? (first ? 0 : 1 - (k - 0.5) * 2) : 1 - Math.abs(k - 0.5) * 2;
  const p = first ? pa : pb;
  const rad = Math.hypot(W, H) * lerp(0.04, 1.1, easeInOut(g));
  const zoom = first ? 1 + 0.2 * easeInOut(k * 2) : 1 + 0.2 * (1 - easeInOut((k - 0.5) * 2));
  const node = first ? a : b;
  const dim = dark && first ? `brightness(${1 - easeInOut(k * 2)})` : undefined;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ ...pushAt(p, zoom), filter: dim }}>{node}</AbsoluteFill>
      {g > 0 && (
        <AbsoluteFill
          style={{ background: `radial-gradient(circle ${rad}px at ${p[0] * W}px ${p[1] * H}px, ${color} 0%, ${color} ${lerp(5, 55, g)}%, transparent 100%)`, opacity: Math.min(1, g * 1.25) }}
        />
      )}
    </AbsoluteFill>
  );
};

// Forward motion: push through a's vanishing point and land in b's.
export const Push = ({ k, a, b, pa, pb }: { k: number; a: ReactNode; b: ReactNode; pa: P; pb: P }) => {
  const e = easeInOut(k);
  const mix = clamp01((k - 0.4) / 0.2);
  const blur = 6 * (1 - Math.abs(k - 0.5) * 2);
  return (
    <AbsoluteFill style={{ background: '#000', filter: `blur(${blur}px)` }}>
      <AbsoluteFill style={pushAt(pa, lerp(1, 2.2, e))}>{a}</AbsoluteFill>
      <AbsoluteFill style={{ ...pushAt(pb, lerp(2.2, 1, e)), opacity: mix }}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// Keyhole outline as an SVG path, centered on (cx, cy) with head radius r.
export const keyhole = (cx: number, cy: number, r: number) => {
  const hy = cy - 0.66 * r;
  return `path('M ${cx - 0.42 * r} ${hy + 0.91 * r} L ${cx - 0.78 * r} ${hy + 2.6 * r} L ${cx + 0.78 * r} ${hy + 2.6 * r} L ${cx + 0.42 * r} ${hy + 0.91 * r} A ${r} ${r} 0 1 0 ${cx - 0.42 * r} ${hy + 0.91 * r} Z')`;
};
