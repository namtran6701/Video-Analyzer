import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useVideoConfig } from 'remotion';
import { Cam, keyhole, pushAt, type P, type R } from './lib/anchor';
import { spring, track } from './lib/motion';
import { BEAT_S, f, T } from './timeline';
import { Clip, clamp01, easeInOut, easeOut, PAPER, Photo, ramp, SANS, Stamp, useT, useU } from './ui';

const GRAY: CSSProperties = { filter: 'grayscale(1)' };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// Media that starts later than the scene around it.
const At = ({ s, children }: { s: number; children: ReactNode }) => <Sequence from={f(s)}>{children}</Sequence>;

// Image or clip cover-fit inside a box given in frame fractions.
const InBox = ({ r, children, style }: { r: R; children: ReactNode; style?: CSSProperties }) => {
  const { width: W, height: H } = useVideoConfig();
  return <div style={{ position: 'absolute', left: r[0] * W, top: r[1] * H, width: r[2] * W, height: r[3] * H, overflow: 'hidden', ...style }}>{children}</div>;
};

const Sticker = ({ src, t, t0, h, left, bottom, rot, out = Infinity }: { src: string; t: number; t0: number; h: number; left: number; bottom: number; rot: number; out?: number }) => {
  if (t < t0) return null;
  const pop = spring(t - t0, 'playful');
  const gone = easeInOut(ramp(t, out, 0.3));
  return (
    <Img
      src={staticFile(src)}
      style={{ position: 'absolute', height: h, left, top: bottom - h, transform: `scale(${(0.6 + 0.4 * pop) * (1 - gone)}) rotate(${rot}deg)`, transformOrigin: '50% 100%', opacity: clamp01(pop * 3), filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.25))' }}
    />
  );
};

// Airplane window in a cabin wall; z zooms about the frame center (2 = window fills the frame width).
const WIN: R = [0.25, 0.25, 0.5, 0.5];
const Window = ({ z, wall = 1, children }: { z: number; wall?: number; children: ReactNode }) => {
  const { width: W, height: H } = useVideoConfig();
  const rad = `${W * 0.5 * 0.46}px / ${H * 0.5 * 0.3}px`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #ece8e1, #d6d0c4)', opacity: wall }} />
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        <div style={{ position: 'absolute', left: 0.21 * W, top: 0.225 * H, width: 0.58 * W, height: 0.55 * H, borderRadius: '46% / 31%', background: '#cfc8ba', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.35), 0 10px 40px rgba(0,0,0,0.25)', opacity: wall }} />
        <InBox r={WIN} style={{ borderRadius: rad }}>
          {children}
        </InBox>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 1. Arriving: the landing through the plane window, the window becomes a keyhole, the ID card turns in it, it opens on campus.
export const Open = () => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const z = t < 3.45 ? lerp(2.75, 1, easeInOut(ramp(t, 0, 1.8))) - 0.03 * ramp(t, 1.8, 1.65) : lerp(0.97, 0.42, easeInOut(ramp(t, 3.45, 0.55)));
  const wall = 1 - ramp(t, 3.45, 0.5);
  if (t < 4.03) {
    return (
      <Window z={z} wall={wall}>
        <Clip src="getty/2282553809.mp4" from={9} />
      </Window>
    );
  }
  const cx = W / 2;
  const cy = H * 0.47;
  const r0 = 92 * u;
  const open = easeInOut(ramp(t, 7.9, 1.1));
  const r = lerp(r0, H * 1.4, open);
  const slide = spring(t - 4.67, 'title');
  const turn = spring(t - 6.1, 'default');
  const cardOut = ramp(t, 7.3, 0.5);
  const cardW = 760 * u;
  const ccx = cx + (1 - slide) * W * 0.7;
  const glow = ramp(t, 7.3, 0.5);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ clipPath: keyhole(cx, cy, r) }}>
        {t < T.deer ? (
          <AbsoluteFill style={{ filter: `brightness(${lerp(1, 0.12, ramp(t, 4.03, 0.6)) + 0.9 * glow})` }}>
            <Clip src="getty/2282553809.mp4" from={13.03} />
          </AbsoluteFill>
        ) : (
          <At s={T.deer}>
            <Deer />
          </At>
        )}
      </AbsoluteFill>
      {open < 0.05 && (
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
          <path d={keyhole(cx, cy, r0 + 6 * u).slice(6, -2)} fill="none" stroke={`rgba(214,196,150,${0.5 + 0.5 * glow})`} strokeWidth={5 * u} />
        </svg>
      )}
      {cardOut < 1 && (
        <div style={{ position: 'absolute', left: ccx - cardW / 2, top: cy - cardW * 0.61 + 40 * u, width: cardW, opacity: 1 - cardOut, transform: `rotate(${-18 + 90 * turn}deg) scale(${(1 - 0.15 * turn) * (1 - 0.5 * cardOut)})` }}>
          <Img src={staticFile('cutouts/IMG_9186.png')} style={{ width: '100%' }} />
        </div>
      )}
      <div style={{ opacity: 1 - cardOut }}>
        <Sticker src="cutouts/F5ED84B5.png" t={t} t0={5.5} h={300 * u} left={W * 0.64} bottom={H * 0.72} rot={4} />
      </div>
    </AbsoluteFill>
  );
};

// The campus clip that opens inside the keyhole (rendered by the film under Open's keyhole).
export const Deer = () => <Clip src="clips/BD6D839C.mp4" rate={0.6} />;

// 2. Student years: the lawn becomes a postage stamp; strips of the first year swap on the beat; the fishing strip takes over.
const SW = 480;
const SH = 822;
const SM = 20;
const stampRects = (u: number, W: number, H: number) => {
  const y = (H - SH * u) / 2;
  const inner = (x: number): R => [(x + SM) * u / W, (y + SM * u) / H, (SW - 2 * SM) * u / W, (SH - 2 * SM) * u / H];
  return { y, L: inner(40), Rr: inner(40 + SW + 40) };
};
const STRIP_ITEMS: { src: string; gray?: boolean }[] = [
  { src: 'photos/IMG_7170.jpg', gray: true },
  { src: 'photos/IMG_7170.jpg' },
  { src: 'photos/F4A0D3BC.jpg' },
  { src: 'photos/35AE70D1.jpg' },
];
export const Stamps = () => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const { y, L, Rr } = stampRects(u, W, H);
  const out = 1 - easeInOut(ramp(t, 0, 0.56));
  const into = easeInOut(ramp(t, 4.5, 0.56));
  const fishAt = T.fish - T.stamps;
  const widen = easeInOut(ramp(t, fishAt + 0.3, 0.6));
  const N = 4;
  const n = Math.floor((t - 0.56) / BEAT_S + 1e-6) + 1;
  const stamp = (x: number, rot: number, inner: ReactNode) => (
    <div style={{ position: 'absolute', left: x * u, top: y, width: SW * u, height: SH * u, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.18))' }}>
      <Stamp w={SW * u} h={SH * u} bg="#fafafa">
        <div style={{ position: 'absolute', inset: SM * u, overflow: 'hidden' }}>{inner}</div>
      </Stamp>
    </div>
  );
  const strips = (
    <AbsoluteFill>
      {Array.from({ length: N }, (_, i) => {
        let k = 0;
        for (let m = 1; m <= n; m++) if ((m - 1) % N === i) k++;
        const it = STRIP_ITEMS[Math.min(STRIP_ITEMS.length - 1, k)];
        return (
          <AbsoluteFill key={i} style={{ clipPath: `inset(0 ${(1 - (i + 1) / N) * 100}% 0 ${(i / N) * 100}%)` }}>
            <Photo src={it.src} style={it.gray ? GRAY : undefined} />
          </AbsoluteFill>
        );
      })}
      {t >= fishAt && (
        <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${lerp(75, 0, widen)}%)` }}>
          <At s={fishAt}>
            <Clip src="clips/IMG_7837.mp4" from={1} />
          </At>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
  const scene = (rotL: number, rotR: number) => (
    <AbsoluteFill style={{ background: PAPER }}>
      {stamp(40, rotL, <Clip src="clips/BD6D839C.mp4" rate={0.6} from={(T.stamps - T.deer) * 0.6} />)}
      {stamp(40 + SW + 40, rotR, strips)}
    </AbsoluteFill>
  );
  return t < 2 ? <Cam r={L} p={out}>{scene(-2.5 * (1 - out), 2)}</Cam> : <Cam r={Rr} p={into}>{scene(-2.5, 2 * (1 - into))}</Cam>;
};

// 3. The Hudson: the fishing clip holds the river; bands of other quiet moments slide in along it.
const SHARDS: { src: string; from?: number; focus: number }[] = [
  { src: 'clips/IMG_6460.mp4', from: 0.5, focus: 0.86 },
  { src: 'photos/39AA275E.jpg', focus: 0.48 },
  { src: 'clips/IMG_7892.mp4', from: 1, focus: 0.55 },
  { src: 'photos/IMG_7995.jpg', focus: 0.6 },
];
const BANDS = [0.38, 0.55, 0.7, 0.86];
const SLOPE = 0.25;
const bandMid = (i: number) => ((i === 0 ? SLOPE / 2 : BANDS[i - 1]) + (i === BANDS.length ? 1 + SLOPE / 2 : BANDS[i])) / 2 - SLOPE / 2;
const band = (i: number) => {
  const top = i === 0 ? [[0, 0], [1, 0]] : [[0, BANDS[i - 1]], [1, BANDS[i - 1] - SLOPE]];
  const bot = i === BANDS.length ? [[1, 1], [0, 1]] : [[1, BANDS[i] - SLOPE], [0, BANDS[i]]];
  return `polygon(${[...top, ...bot].map(([x, y]) => `${x * 100}% ${y * 100}%`).join(',')})`;
};
export const SUN: P = [0.615, 0.87]; // the low sun in the last band, where the bloom into home starts
export const Hudson = () => {
  const t = useT();
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Clip src="clips/IMG_7837.mp4" from={1} />
      {SHARDS.map((s, j) => {
        const i = j + 1;
        const t0 = 3.0 + j * BEAT_S;
        if (t < t0) return null;
        const p = spring(t - t0, 'snappy');
        const dir = i % 2 === 0 ? -1 : 1;
        const m = s.src.endsWith('.mp4') ? (
          <At s={t0}>
            <Clip src={s.src} from={s.from} />
          </At>
        ) : (
          <Photo src={s.src} />
        );
        return (
          <AbsoluteFill key={i} style={{ transform: `translate(${dir * W * 1.1 * (1 - p)}px, ${-dir * H * SLOPE * 1.1 * (1 - p)}px)`, clipPath: band(i) }}>
            <AbsoluteFill style={{ transform: `translateY(${(bandMid(i) - s.focus) * H}px) scale(1.15)` }}>{m}</AbsoluteFill>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

// 4. Home: the cat, a friend pops in.
export const Home = () => {
  const t = useT();
  const u = useU();
  const { height: H } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Clip src="clips/IMG_8248.mp4" from={0.5} />
      <Sticker src="cutouts/61BEB56C.png" t={t} t0={1.6} h={760 * u} left={30 * u} bottom={H * 0.8} rot={-4} />
    </AbsoluteFill>
  );
};

// 5. Driving down at night, over the purple bridge.
export const DRIVE_VP: P = [0.5, 0.62];
export const DRIVE_LIGHT: P = [0.2, 0.33];
export const Drive = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={pushAt(DRIVE_VP, 1 + 0.06 * clamp01(t / 3.5))}>
        <Clip src="clips/913A962A.mp4" from={2} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const City = () => <Clip src="clips/DF9766D1.mp4" from={1} />;

// 6. The road tilts into an isometric street; the bus pops in and the street builds around it, then lies flat.
export const WINDSHIELD: R = [0.41, 0.785, 0.22, 0.04];
export const Bus = () => {
  const t = useT();
  const { width: W, height: H } = useVideoConfig();
  const tilt = easeInOut(ramp(t, 0, 0.6));
  const flat = easeInOut(ramp(t, 2.6, 0.9));
  const iso = tilt * (1 - flat);
  const plate = ramp(t, 0.45, 0.28);
  const steps: [number, number, number][] = [[0.73, 0.5, 0.12], [1.31, 0.34, 0.08], [1.88, 0.18, 0.04], [2.45, 0, 0]];
  const top = t < 0.73 ? 0.5 * tilt : track(t, steps.map(([s, a]) => [s, a] as [number, number]), 'snappy');
  const bot = t < 0.73 ? 0.12 * tilt : track(t, steps.map(([s, , c]) => [s, c] as [number, number]), 'snappy');
  const s = lerp(1, 0.7, tilt) + 0.3 * flat;
  const pop = spring(t - 0.73, 'playful');
  return (
    <AbsoluteFill style={{ background: '#000', perspective: 3200 }}>
      <AbsoluteFill style={{ transform: `rotateX(${56 * iso}deg) rotateZ(${-38 * iso}deg) scale(${s})`, transformOrigin: `${W / 2}px ${H / 2}px` }}>
        <AbsoluteFill style={{ clipPath: `inset(${top * 100}% 0% ${bot * 100}% 0%)` }}>
          {plate < 1 && <Clip src="clips/DF9766D1.mp4" from={1 + (T.bus - T.city)} />}
          <Photo src="photos/71ABA2E6_bus.jpg" style={{ opacity: plate }} />
        </AbsoluteFill>
        {t >= 0.73 && (
          <AbsoluteFill style={{ transform: `scale(${t < 1.31 ? 0.85 + 0.15 * pop : 1})`, transformOrigin: '52% 70%' }}>
            <Photo src="cutouts/71ABA2E6_bus.png" />
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 7. The subway: one-point perspective, a slow push toward the end door.
export const SUB_VP: P = [0.555, 0.335];
export const SUB_DOOR: R = [0.51, 0.29, 0.09, 0.09];
export const SUB_PUSH = 1.06;
export const Subway = ({ dur }: { dur: number }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={pushAt(SUB_VP, 1 + (SUB_PUSH - 1) * clamp01(t / dur))}>
        <Clip src="clips/IMG_7721.mp4" from={0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 8. Times Square from above; clips from other years paste in; the night one opens up.
export const PASTE_NIGHT: R = [0.1, 0.4, 0.46, 0.2];
export const Times = () => {
  const t = useT();
  const pastes: { r: R; t0: number; node: ReactNode }[] = [
    { r: [0.06, 0.12, 0.52, 0.2], t0: 1.15, node: <Clip src="clips/IMG_5324.mp4" /> },
    { r: [0.42, 0.62, 0.52, 0.18], t0: 1.73, node: <Clip src="clips/IMG_9682.mp4" rate={0.85} /> },
    { r: PASTE_NIGHT, t0: 2.3, node: <Photo src="photos/D3A062FA_still.jpg" /> },
  ];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Clip src="getty/2298167933.mp4" />
      {pastes.map(({ r, t0, node }, i) =>
        t >= t0 ? (
          <InBox key={i} r={r} style={{ transform: `scale(${0.88 + 0.12 * spring(t - t0, 'snappy')})`, boxShadow: '0 8px 24px rgba(0,0,0,0.35)' }}>
            <At s={t0}>{node}</At>
          </InBox>
        ) : null,
      )}
    </AbsoluteFill>
  );
};

// 9. Times Square at night: black and white with the people left in color, then color slides back.
export const BILLBOARD: R = [0.5, 0.36, 0.14, 0.19];
export const Night = () => {
  const t = useT();
  const gray = t >= 0.57 && t < 2.3;
  const colorIn = track(t, [[2.3, 0], [2.3, 0.34], [2.88, 0.67], [3.45, 1]], 'snappy');
  const patch = (r: R) => (
    <AbsoluteFill style={{ clipPath: `inset(${r[1] * 100}% ${(1 - r[0] - r[2]) * 100}% ${(1 - r[1] - r[3]) * 100}% ${r[0] * 100}%)` }}>
      <Photo src="photos/D3A062FA_still.jpg" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Photo src="photos/D3A062FA_still.jpg" style={t >= 0.57 ? GRAY : undefined} />
      {t >= 2.3 && patch([0, 0, colorIn, 1])}
      {t >= 0.57 && <Img src={staticFile('cutouts/D3A062FA_people.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
      {gray && t >= 1.15 && patch([0.04, 0.7, 0.58, 0.12])}
      {gray && t >= 1.73 && patch(BILLBOARD)}
    </AbsoluteFill>
  );
};

// 10. Wall Street: night falls, the street lamp flickers on, floodlights come up on the facade.
export const LAMP: P = [0.537, 0.31];
export const WALL_PUSH = 1.05;
export const WallSt = ({ dur }: { dur: number }) => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const n = easeInOut(ramp(t, 0.6, 1.1));
  const lampOn = t >= 2.3 && !(t > 2.37 && t < 2.44) ? 1 : 0;
  const lamp = lampOn * (0.85 + 0.15 * ramp(t, 2.3, 0.4));
  const flood = easeOut(ramp(t, 2.88, 0.35));
  const bmask = `url(${staticFile('cutouts/AF39BD7A_building.png')})`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={pushAt([0.5, 0.5], 1 + (WALL_PUSH - 1) * clamp01(t / dur))}>
        <Photo src="photos/AF39BD7A_still.jpg" style={{ filter: `brightness(${lerp(1, 0.3, n)}) saturate(${lerp(1, 0.55, n)}) hue-rotate(${-12 * n}deg)` }} />
        <AbsoluteFill style={{ background: '#16255e', mixBlendMode: 'multiply', opacity: 0.45 * n }} />
        <AbsoluteFill style={{ WebkitMaskImage: bmask, maskImage: bmask, WebkitMaskSize: 'cover', maskSize: 'cover', opacity: flood }}>
          <Photo src="photos/AF39BD7A_still.jpg" style={{ filter: 'brightness(0.55) sepia(0.6) saturate(1.4)' }} />
          <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(255,160,70,0.6), rgba(255,160,70,0) 55%)', mixBlendMode: 'screen' }} />
        </AbsoluteFill>
        {lamp > 0 && (
          <AbsoluteFill style={{ background: `radial-gradient(circle ${260 * u}px at ${LAMP[0] * W}px ${LAMP[1] * H}px, rgba(255,214,140,${0.95 * lamp}), rgba(255,190,110,${0.35 * lamp}) 25%, rgba(255,190,110,0) 100%)`, mixBlendMode: 'screen' }} />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 11. The bar night.
export const BAR_LIGHT: P = [0.72, 0.1];
export const Bar = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={pushAt(BAR_LIGHT, 1 + 0.05 * clamp01(t / 2.3))}>
        <Clip src="clips/BC5D887A.mp4" from={5} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 12. Leaving: the Brooklyn Bridge at evening drains to black and white.
export const BRIDGE_SKY: P = [0.3, 0.12];
export const Bridge = () => {
  const t = useT();
  return <Clip src="getty/1464300765.mp4" from={2} style={{ filter: `grayscale(${easeInOut(ramp(t, 1.2, 1.0))})` }} />;
};

// 13. The years away: the bridge becomes a postcard on paper; it flips over to the car window, coming back.
const CARD: R = [0.25, 0.25, 0.5, 0.5];
export const Card = () => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const out = 1 - easeInOut(ramp(t, 0, 0.57));
  const into = easeInOut(ramp(t, 1.72, 0.57));
  const sway = Math.sin(Math.PI * ramp(t, 0.57, 0.57));
  const flip = easeInOut(ramp(t, 1.14, 0.58)) * 180;
  const b = 22 * u;
  const faceEl = (back: boolean, node: ReactNode) => (
    <div style={{ position: 'absolute', inset: 0, background: '#fbfaf7', padding: b, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : undefined, boxShadow: '0 10px 24px rgba(0,0,0,0.2)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>{node}</div>
    </div>
  );
  const p = t < 1.72 ? out : into;
  return (
    <Cam r={CARD} p={p}>
      <AbsoluteFill style={{ background: PAPER, perspective: 2400 * u }}>
        <div
          style={{
            position: 'absolute',
            left: CARD[0] * W - b,
            top: CARD[1] * H - b,
            width: CARD[2] * W + 2 * b,
            height: CARD[3] * H + 2 * b,
            transformStyle: 'preserve-3d',
            transform: `translateY(${-0.03 * H * sway}px) rotateZ(${-5 * sway}deg) rotateY(${flip}deg)`,
          }}
        >
          {faceEl(false, <Clip src="getty/1464300765.mp4" from={2 + (T.card - T.bridge)} style={GRAY} />)}
          {faceEl(
            true,
            <At s={T.car - T.card}>
              <Clip src="clips/IMG_7670_slow.mp4" rate={0.97} style={{ filter: 'grayscale(1) brightness(1.22) contrast(1.08)' }} />
            </At>,
          )}
        </div>
      </AbsoluteFill>
    </Cam>
  );
};

// 14. Coming back: the car window at dusk, the color returns.
export const CAR_LIGHT: P = [0.62, 0.16];
export const Car = () => {
  const t = useT();
  const c = easeInOut(ramp(t, 1.6, 0.6));
  return <Clip src="clips/IMG_7670_slow.mp4" rate={0.97} style={{ filter: `grayscale(${1 - c}) brightness(${1.22 + 0.1 * c}) contrast(1.08)` }} />;
};

// 15. Midtown: dusk, then the windows light up in clusters on the beats.
export const MID_WINDOW: R = [0.76, 0.15, 0.12, 0.08];
export const MID_P: P = [0.82, 0.19];
export const MID_PUSH = 1.04;
const CLUSTERS = ['inset(0 66% 0 0)', 'inset(0 0 0 60%)', 'inset(0 34% 0 30%)'];
export const Midtown = ({ dur }: { dur: number }) => {
  const t = useT();
  const dusk = easeInOut(ramp(t, 0.6, 0.5));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={pushAt(MID_P, 1 + (MID_PUSH - 1) * clamp01(t / dur))}>
        <Photo src="photos/IMG_7685.jpg" />
        <Photo src="images/IMG_7685_dusk.png" style={{ opacity: dusk, filter: 'brightness(0.7) saturate(0.9)' }} />
        {CLUSTERS.map((c, i) => {
          const o = ramp(t, 1.16 + i * BEAT_S, 0.1);
          return o > 0 ? (
            <AbsoluteFill key={i} style={{ clipPath: c, opacity: o }}>
              <Photo src="images/IMG_7685_lights.png" style={{ filter: `brightness(2.3) blur(${6 * (1 - o) + 3}px)`, mixBlendMode: 'screen' }} />
              <Photo src="images/IMG_7685_lights.png" style={{ filter: 'brightness(2.3)' }} />
            </AbsoluteFill>
          ) : null;
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 16. Radio City: the sign lights up piece by piece, then the marquee; a friend pops in.
export const RADIO_STICKER = { left: 0.56, bottom: 0.69, h: 600, rot: 3 };
export const Radio = () => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const pos = '70% 50%';
  const sign = [0.58, 1.15, 1.73].reduce((acc, k) => acc + easeOut(ramp(t, k, 0.2)) / 3, 0);
  const m = easeOut(ramp(t, 2.0, 0.3));
  const all = t >= 2.3;
  const clipR = (r: R) => `inset(${r[1] * 100}% ${(1 - r[0] - r[2]) * 100}% ${(1 - r[1] - r[3]) * 100}% ${r[0] * 100}%)`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Photo src="photos/IMG_7691.jpg" pos={pos} style={all ? undefined : GRAY} />
      {!all && sign > 0 && (
        <AbsoluteFill style={{ clipPath: clipR([0.1, 0.32, 0.135, 0.38 * sign]) }}>
          <Photo src="photos/IMG_7691.jpg" pos={pos} />
        </AbsoluteFill>
      )}
      {!all && m > 0 && (
        <AbsoluteFill style={{ clipPath: clipR([0, 0.69, m, 0.13]) }}>
          <Photo src="photos/IMG_7691.jpg" pos={pos} />
        </AbsoluteFill>
      )}
      <Sticker src="cutouts/IMG_7702.png" t={t} t0={2.6} h={RADIO_STICKER.h * u} left={W * RADIO_STICKER.left} bottom={H * RADIO_STICKER.bottom} rot={RADIO_STICKER.rot} />
    </AbsoluteFill>
  );
};

// 17. Dinner: the friend sticker carries over and leaves; plates turn to color, then a warm wash.
const PLATES: R[] = [
  [0.14, 0.26, 0.34, 0.22],
  [0, 0.6, 0.6, 0.26],
  [0.56, 0.3, 0.34, 0.26],
];
export const Dinner = () => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const color = t >= 1.73;
  const warm = 0.64 * ramp(t, 1.8, 0.8);
  const clipR = (r: R) => `inset(${r[1] * 100}% ${(1 - r[0] - r[2]) * 100}% ${(1 - r[1] - r[3]) * 100}% ${r[0] * 100}%)`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Photo src="photos/IMG_7711.jpg" style={color ? undefined : GRAY} />
      {!color &&
        PLATES.map((r, i) =>
          t >= 0.86 + i * 0.29 ? (
            <AbsoluteFill key={i} style={{ clipPath: clipR(r) }}>
              <Photo src="photos/IMG_7711.jpg" />
            </AbsoluteFill>
          ) : null,
        )}
      <AbsoluteFill style={{ background: '#ff9a3c', mixBlendMode: 'soft-light', opacity: warm }} />
      <Sticker src="cutouts/IMG_7702.png" t={t} t0={-1} h={RADIO_STICKER.h * u} left={W * RADIO_STICKER.left} bottom={H * RADIO_STICKER.bottom} rot={RADIO_STICKER.rot} out={0.57} />
    </AbsoluteFill>
  );
};

// 18. The plane window again, over Manhattan: we go through it, color spreads, the title.
export const Aerial = ({ dur }: { dur: number }) => {
  const t = useT();
  const u = useU();
  const { width: W, height: H } = useVideoConfig();
  const z = lerp(1, 2.75, easeInOut(ramp(t, 0.6, 1.1)));
  const r = easeInOut(ramp(t, 1.4, 1.6)) * Math.hypot(W, H) * 0.62;
  const title = ramp(t, 2.0, 0.6);
  const fade = ramp(t, dur - 1.0, 1.0);
  const mask = `radial-gradient(circle ${Math.max(1, r)}px at 50% 50%, black 85%, transparent 100%)`;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Window z={z}>
        <AbsoluteFill style={GRAY}>
          <Clip src="clips/IMG_3619.mp4" rate={0.75} />
        </AbsoluteFill>
        <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask }}>
          <Clip src="clips/IMG_3619.mp4" rate={0.75} />
        </AbsoluteFill>
      </Window>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.28), rgba(0,0,0,0) 55%)', opacity: title }} />
      <div style={{ position: 'absolute', top: H * 0.3, width: '100%', textAlign: 'center', fontFamily: SANS, color: '#fff', textShadow: '0 2px 18px rgba(0,0,0,0.35)' }}>
        <div style={{ fontSize: 150 * u, fontWeight: 600, letterSpacing: '-0.02em', opacity: title, transform: `translateY(${(1 - easeOut(title)) * 24 * u}px)` }}>New York</div>
      </div>
      <AbsoluteFill style={{ background: '#000', opacity: fade }} />
    </AbsoluteFill>
  );
};

