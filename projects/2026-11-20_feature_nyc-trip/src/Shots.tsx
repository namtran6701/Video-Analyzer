import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { DURATION, f, FPS, SEQ, SHOTS, SPIN, type Dir, type Shot, type Tr } from './timeline';

const WHIP = 4; // frames each side of the cut
const ZOOM_OUT = 6; // frames the outgoing shot pushes in before the cut
const ZOOM_IN = 5; // frames the incoming shot settles after it
const LEAK = 11; // frames each side of the cut
const SKY = 10; // frames each side of the cut
const PORTAL = 14; // frames the camera takes to fly into the next shot, ending on the cut
const PORTAL_K = 0.1; // size the next shot starts at inside the previous one
const portalEase = Easing.bezier(0.55, 0, 0.35, 1);
const PULLBACK = 14; // frames the previous shot takes to shrink into the new one, starting on the cut
const BLEED = 9; // frames each side of the cut
const MATCH = 8;
const SPIN_TR = 7;
const PULL = 0.6; // how far each shot's anchor is pulled to frame centre, so subjects line up across cuts

const whipEase = Easing.bezier(0.75, 0, 0.25, 1);
const VEC: Record<Dir, [number, number]> = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
const BLUR_STEPS = 16;
const BLUR_STEP = 7; // px per step at 1080 wide

const isWhip = (tr?: Tr): tr is { whip: Dir } => typeof tr === 'object';
// How long a shot is still on screen after the next cut, and shown before its own.
// Frames a shot is shown before its own cut, and kept after the next one.
const LEAD: Partial<Record<string, number>> = { leak: LEAK, sky: SKY, portal: PORTAL, bleed: BLEED, match: MATCH, spin: SPIN_TR };
const lead = (tr?: Tr) => (isWhip(tr) ? WHIP : (LEAD[tr ?? ''] ?? 0));
const tail = (tr?: Tr) => (tr === 'portal' ? 0 : tr === 'pull' ? PULLBACK : lead(tr));

// One continuous camera move over the shot's whole time on screen.
const moveTransform = (s: Shot, t: number) => {
  const d = 0.035;
  switch (s.move) {
    case 'in':
      return `scale(${1.02 + 0.07 * t})`;
    case 'out':
      return `scale(${1.09 - 0.07 * t})`;
    case 'up':
      return `scale(1.08) translateY(${(d - 2 * d * t) * 100}%)`;
    case 'down':
      return `scale(1.08) translateY(${(-d + 2 * d * t) * 100}%)`;
    case 'left':
      return `scale(1.08) translateX(${(d - 2 * d * t) * 100}%)`;
    case 'right':
      return `scale(1.08) translateX(${(-d + 2 * d * t) * 100}%)`;
  }
};

// Directional motion blur filters, picked by speed.
export const BlurDefs = () => (
  <svg width={0} height={0} style={{ position: 'absolute' }}>
    <defs>
      {Array.from({ length: BLUR_STEPS }, (_, i) => i + 1).flatMap((i) => [
        <filter key={`x${i}`} id={`mbx${i}`} x="-10%" y="0%" width="120%" height="100%">
          <feGaussianBlur stdDeviation={`${i * BLUR_STEP} 0`} edgeMode="duplicate" />
        </filter>,
        <filter key={`y${i}`} id={`mby${i}`} x="0%" y="-10%" width="100%" height="120%">
          <feGaussianBlur stdDeviation={`0 ${i * BLUR_STEP}`} edgeMode="duplicate" />
        </filter>,
      ])}
    </defs>
  </svg>
);

type Fx = { x: number; y: number; scale: number; rot: number; top?: boolean; bleed?: number; origin?: [number, number]; mask?: number; blurDir?: 'x' | 'y'; blurStep: number; blur: number; opacity: number; glow: number };

// Whip: both shots ride one fast pan in the direction the content moves; blur follows the pan speed.
const whip = (dir: Dir, p: number, incoming: boolean, fx: Fx) => {
  const e = whipEase(Math.min(1, Math.max(0, p)));
  const v = (whipEase(Math.min(1, p + 0.02)) - whipEase(Math.max(0, p - 0.02))) / 0.04;
  const [dx, dy] = VEC[dir];
  const o = incoming ? -(1 - e) : e;
  fx.x += dx * o;
  fx.y += dy * o;
  fx.blurDir = dx ? 'x' : 'y';
  fx.blurStep = Math.max(fx.blurStep, Math.min(BLUR_STEPS, Math.round(v * 4.5)));
};

const fxAt = (i: number, frame: number): Fx => {
  const shot = SHOTS[i];
  const next = SHOTS[i + 1];
  const fx: Fx = { x: 0, y: 0, scale: 1, rot: 0, blurStep: 0, blur: 0, opacity: 1, glow: 0 };
  const cutIn = f(shot.t);
  const cutOut = next ? f(next.t) : Infinity;

  if (isWhip(shot.tr) && frame < cutIn + WHIP) whip(shot.tr.whip, (frame - (cutIn - WHIP)) / (2 * WHIP), true, fx);
  if (next && isWhip(next.tr) && frame >= cutOut - WHIP) whip(next.tr.whip, (frame - (cutOut - WHIP)) / (2 * WHIP), false, fx);

  if (shot.tr === 'zoom' && frame < cutIn + ZOOM_IN) {
    const r = Easing.out(Easing.cubic)((frame - cutIn) / ZOOM_IN);
    fx.scale *= 1.45 - 0.45 * r;
    fx.blur = Math.max(fx.blur, 16 * (1 - r) ** 2);
    fx.glow = Math.max(fx.glow, 0.12 * (1 - r));
  }
  if (next?.tr === 'zoom' && frame >= cutOut - ZOOM_OUT) {
    const q = (frame - (cutOut - ZOOM_OUT) + 1) / ZOOM_OUT;
    fx.scale *= 1 + 0.6 * q ** 3;
    fx.blur = Math.max(fx.blur, 16 * q ** 2);
    fx.glow = Math.max(fx.glow, 0.12 * q);
  }

  // Sky tilt: the camera tilts up out of one sky and settles down into the next, dissolving at the top of the move.
  const sky = (p: number, incoming: boolean) => {
    const c = Math.min(1, Math.max(0, p));
    const e = whipEase(c);
    const v = (whipEase(Math.min(1, c + 0.02)) - whipEase(Math.max(0, c - 0.02))) / 0.04;
    fx.y += incoming ? -0.22 * (1 - e) : 0.22 * e;
    fx.scale *= 1 + 0.7 * Math.sin(Math.PI * c);
    fx.blurDir = 'y';
    fx.blurStep = Math.max(fx.blurStep, Math.min(BLUR_STEPS, Math.round(v * 3.5)));
    if (incoming) fx.opacity = Easing.inOut(Easing.sin)(Math.min(1, Math.max(0, (c - 0.3) / 0.4)));
  };
  if (shot.tr === 'sky' && frame < cutIn + SKY) sky((frame - (cutIn - SKY)) / (2 * SKY), true);
  if (next?.tr === 'sky' && frame >= cutOut - SKY) sky((frame - (cutOut - SKY)) / (2 * SKY), false);

  // Portal: the camera flies into the previous shot's exit spot, where the next shot grows out of it.
  const portal = (p: number) => Math.pow(1 / PORTAL_K, portalEase(Math.min(1, Math.max(0, p))));
  if (next?.tr === 'portal' && frame >= cutOut - PORTAL) {
    const p = (frame - (cutOut - PORTAL)) / PORTAL;
    fx.scale *= portal(p);
    fx.origin = shot.exit ?? [0.5, 0.5];
    fx.blur = Math.max(fx.blur, 10 * portalEase(Math.min(1, p)) ** 2);
  }
  if (shot.tr === 'portal' && frame < cutIn) {
    const p = (frame - (cutIn - PORTAL)) / PORTAL;
    fx.scale *= portal(p) * PORTAL_K;
    fx.origin = SHOTS[i - 1]?.exit ?? [0.5, 0.5];
    fx.mask = portal(p) * PORTAL_K; // on-screen size, 0.1 to 1
  }

  // Pull-back: the reverse of a portal. The previous shot shrinks into a spot in the new one.
  if (shot.tr === 'pull' && frame < cutIn + PULLBACK) {
    const q = 1 - (frame - cutIn) / PULLBACK;
    fx.scale *= portal(q);
    fx.origin = shot.into ?? [0.5, 0.5];
    fx.blur = Math.max(fx.blur, 10 * portalEase(Math.min(1, Math.max(0, q))) ** 2);
  }
  if (next?.tr === 'pull' && frame >= cutOut) {
    const p = (frame - cutOut) / PULLBACK;
    fx.scale *= portal(1 - p) * PORTAL_K;
    fx.origin = next.into ?? [0.5, 0.5];
    fx.mask = portal(1 - p) * PORTAL_K;
    fx.opacity = Math.min(1, (1 - p) / 0.3);
    fx.top = true;
  }

  // Light bleed: the outgoing shot sits on top and dissolves brightest-first, so the next one shows through its lights.
  if (next?.tr === 'bleed' && frame >= cutOut - BLEED) {
    fx.bleed = Easing.inOut(Easing.sin)(Math.min(1, (frame - (cutOut - BLEED)) / (2 * BLEED)));
    fx.top = true;
    fx.glow = Math.max(fx.glow, 0.15 * Math.sin(Math.PI * fx.bleed));
  }
  if (shot.tr === 'bleed' && frame < cutIn + BLEED) {
    const p = Math.min(1, Math.max(0, (frame - (cutIn - BLEED)) / (2 * BLEED)));
    fx.scale *= 1.06 - 0.06 * Easing.out(Easing.cubic)(p);
  }

  // Match dissolve: the push carries on into a spot while the next shot melts in over it.
  if (next?.tr === 'match' && frame >= cutOut - MATCH) {
    const p = Math.min(1, (frame - (cutOut - MATCH)) / (2 * MATCH));
    fx.scale *= 1 + 0.18 * Easing.in(Easing.quad)(p);
    fx.origin = shot.exit ?? [0.5, 0.5];
    fx.blur = Math.max(fx.blur, 6 * Math.sin(Math.PI * p));
  }
  if (shot.tr === 'match' && frame < cutIn + MATCH) {
    const p = Math.min(1, Math.max(0, (frame - (cutIn - MATCH)) / (2 * MATCH)));
    fx.opacity = Easing.inOut(Easing.sin)(p);
    fx.scale *= 1.08 - 0.08 * Easing.out(Easing.quad)(p);
    fx.blur = Math.max(fx.blur, 6 * (1 - p));
  }

  // Spin carry: the turn the outgoing shot starts is finished by the incoming one.
  const spin = (p: number, incoming: boolean) => {
    const c = Math.min(1, Math.max(0, p));
    const e = whipEase(c);
    const k = incoming ? 1 - e : e;
    fx.rot += incoming ? -24 * k : 24 * k;
    fx.scale *= 1 + 0.65 * k;
    fx.blur = Math.max(fx.blur, 14 * Math.sin(Math.PI * c));
    if (incoming) fx.opacity = Easing.inOut(Easing.sin)(Math.min(1, Math.max(0, (c - 0.35) / 0.3)));
  };
  if (shot.tr === 'spin' && frame < cutIn + SPIN_TR) spin((frame - (cutIn - SPIN_TR)) / (2 * SPIN_TR), true);
  if (next?.tr === 'spin' && frame >= cutOut - SPIN_TR) spin((frame - (cutOut - SPIN_TR)) / (2 * SPIN_TR), false);

  if (shot.tr === 'leak' && frame < cutIn + LEAK) {
    const p = (frame - (cutIn - LEAK)) / (2 * LEAK);
    fx.opacity = Easing.inOut(Easing.sin)(Math.min(1, Math.max(0, p)));
  }
  return fx;
};

// Speed ramp: integrate the playback speed (fast out of the cut, easing into slow motion) over 60 fps frames.
const rampEase = Easing.bezier(0.2, 0, 0.1, 1);
const seqFrame = (shot: Shot, k: number, n: number) => {
  const name = shot.src.replace(/^clips\/|\.mp4$/g, '');
  const [a, b] = shot.ramp ?? [1.7, 0.55];
  let s = (shot.trim ?? 0) * 60;
  for (let i = 0; i < Math.max(0, k); i++) s += (a + (b - a) * rampEase(Math.min(1, i / n))) * 2;
  return `seq/${name}/${String(Math.min(SEQ[name] ?? 1, Math.floor(s) + 1)).padStart(4, '0')}.jpg`;
};

const Layer = ({ i, shown, to }: { i: number; shown: number; to: number }) => {
  const shot = SHOTS[i];
  const frame = useCurrentFrame() + shown;
  const { width, height } = useVideoConfig();
  const t = interpolate(frame, [shown, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fx = fxAt(i, frame);
  const k = width / 1080;
  const lift = (shot.lift ?? 0) + fx.glow;
  const filters = [
    fx.blurStep && fx.blurDir ? `url(#mb${fx.blurDir}${fx.blurStep})` : '',
    fx.blur > 0.3 ? `blur(${fx.blur * k}px)` : '',
    `brightness(${1 + lift}) contrast(${1.05 - (shot.lift ?? 0) * 0.1}) saturate(1.06)`,
  ].join(' ');
  // Anchor: pull the subject toward centre and scale/rotate around it, scaled up just enough to keep the frame covered.
  const ax = shot.ax ?? 0.5;
  const ay = shot.ay ?? 0.5;
  const need = (a: number) => (PULL * Math.abs(0.5 - a)) / Math.min(a, 1 - a);
  const base = 1 + Math.max(need(ax), need(ay)) + (shot.spin ? 0.3 : 0);
  const rot = shot.spin ? SPIN.rate * (frame / FPS - SPIN.mid) : 0;
  const style = {
    width,
    height,
    objectFit: 'cover' as const,
    objectPosition: `${(shot.cx ?? 0.5) * 100}% 50%`,
    transformOrigin: `${ax * 100}% ${ay * 100}%`,
    transform: `translate(${(0.5 - ax) * PULL * width}px, ${(0.5 - ay) * PULL * height}px) rotate(${rot}deg) scale(${base}) ${moveTransform(shot, t)}`,
  };
  const o = fx.origin ?? [ax + (0.5 - ax) * PULL, ay + (0.5 - ay) * PULL];
  const origin = `${o[0] * 100}% ${o[1] * 100}%`;
  // Feathered edge while a portal shot is still growing, so it reads as part of the previous picture.
  const r = fx.mask === undefined || fx.mask > 0.98 ? null : 40 + 300 * Math.max(0, (fx.mask - 0.75) / 0.25) ** 2;
  const mask = r === null ? undefined : `radial-gradient(ellipse ${r}% ${r}% at ${o[0] * 100}% ${o[1] * 100}%, black 50%, transparent 100%)`;
  // Luminance key: alpha falls off brightest-first as the threshold sweeps down through the picture.
  const th = fx.bleed === undefined ? 0 : 1.15 - 1.5 * fx.bleed;
  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        zIndex: fx.top ? 1 : undefined,
        filter: fx.bleed === undefined ? undefined : `url(#bleed${i})`,
        opacity: fx.opacity,
        transformOrigin: origin,
        maskImage: mask,
        WebkitMaskImage: mask,
        transform: `translate(${fx.x * width}px, ${fx.y * height}px) rotate(${fx.rot}deg) scale(${fx.scale})`,
      }}
    >
      {fx.bleed === undefined ? null : (
        <svg width={0} height={0} style={{ position: 'absolute' }}>
          <filter id={`bleed${i}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.3 0.59 0.11 0 0" />
            <feGaussianBlur stdDeviation={8 * k} />
            <feComponentTransfer result="key">
              <feFuncA type="linear" slope={-3} intercept={1 + 3 * th} />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="key" operator="in" />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{ filter: filters }}>
        <Img src={staticFile(shot.trim === undefined ? shot.src : seqFrame(shot, frame - shown, to - shown))} style={style} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Warm film light leak drifting across the frame around a cut.
const Leak = ({ cut }: { cut: number }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const p = (frame - (cut - LEAK * 2)) / (LEAK * 4);
  if (p <= 0 || p >= 1) return null;
  const a = Math.sin(Math.PI * p) ** 1.5;
  const x = -20 + 140 * p;
  return (
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: a, pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          background: [
            `radial-gradient(ellipse 55% 75% at ${x}% 35%, rgba(255,150,60,0.95), rgba(255,90,30,0.45) 40%, transparent 70%)`,
            `radial-gradient(ellipse 40% 60% at ${x + 25}% 75%, rgba(255,60,40,0.6), transparent 70%)`,
            `radial-gradient(ellipse 30% 40% at ${110 - x}% 15%, rgba(255,220,150,0.7), transparent 70%)`,
          ].join(','),
          filter: `blur(${0.02 * width}px)`,
          width,
          height,
        }}
      />
    </AbsoluteFill>
  );
};

export const Shots = () => (
  <AbsoluteFill>
    <BlurDefs />
    {SHOTS.map((s, i) => {
      const shown = f(s.t) - lead(s.tr);
      const next = SHOTS[i + 1];
      const to = next ? f(next.t) + tail(next.tr) : DURATION;
      return (
        <Sequence key={s.src} from={Math.max(0, shown)} durationInFrames={to - Math.max(0, shown)} premountFor={15}>
          <Layer i={i} shown={Math.max(0, shown)} to={to} />
        </Sequence>
      );
    })}
    {SHOTS.filter((s) => s.tr === 'leak').map((s) => (
      <Leak key={`leak-${s.src}`} cut={f(s.t)} />
    ))}
  </AbsoluteFill>
);
