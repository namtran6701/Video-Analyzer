import type { ReactNode } from 'react';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { AbsoluteFill, Img, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp01, Cursor, cursorAt, outQuart, typed } from './lib/kit';
import { spring } from './lib/motion';
import { color, font, FPS, motion, shadow } from './tokens';
import { CORNERS, MONTAGE, ORBIT, PHOTO_COUNT } from './data';
import { CONVO } from './claudeCapture';
import { CLAUDE_BG, ConvoReveal, RUNG_LAYOUT } from './hero';
import { Card, ClaudeMark, GlowCaret, Logo, Smoke, TypeLine, WaveText, type Seg } from './ui';

const useT = () => {
  const frame = useCurrentFrame();
  return { frame, t: frame / FPS };
};
const fr = (f: number) => f / FPS;
const cubic = Easing.inOut(Easing.cubic);
const lerp = (f: number, a: number, b: number, v0: number, v1: number, easing = cubic) =>
  interpolate(f, [a, b], [v0, v1], { easing, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

// ---------- 1 Open: logo on smoke ----------
export const Open = () => {
  const { frame, t } = useT();
  const COLD = 0;
  const lt = t - fr(COLD);
  const s = spring(lt, 'heavy');
  const pill = spring(lt - 0.6, 'snappy');
  return (
    <AbsoluteFill>
      <Smoke t={t + 3} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34, transform: `scale(${1 + (frame - COLD) * 0.0004})` }}>
        <Logo width={620} style={{ opacity: clamp01(s * 1.6), transform: `scale(${1.1 - 0.1 * s})` }} />
        <ClaudeMark size={60} light style={{ opacity: clamp01(pill * 2), transform: `scale(${0.6 + 0.4 * pill})` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 2 "Introducing" on black, glowing caret ----------
export const Introducing = () => {
  const { frame } = useT();
  const w = frame < 6 ? lerp(frame, 0, 6, 14, 260) : lerp(frame, 6, 12, 260, 14);
  const word = 'Introducing';
  const n = frame < 12 ? 0 : Math.min(word.length, Math.floor((frame - 12) * motion.typeCharsPerFrame * 1.4));
  return (
    <AbsoluteFill style={{ background: '#000', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', fontFamily: font.sans, fontSize: font.statement, color: '#fff', whiteSpace: 'pre' }}>
        <span style={{ visibility: 'hidden' }}>{word}</span>
        <span style={{ position: 'absolute', left: 0, top: 0, display: 'flex', alignItems: 'center' }}>
          {word.slice(0, n)}
          <span style={{ marginLeft: 6 }}><GlowCaret w={w} h={90} /></span>
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 Name: word stack scrolls away, chat window rises ----------
export const NameStack = () => {
  const { frame } = useT();
  const name = 'Store Walk in Claude';
  const rows = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const scroll = lerp(frame, 34, 78, 0, -1250);
  const rise = lerp(frame, 40, 80, 1250, 0);
  return (
    <AbsoluteFill style={{ background: color.stageSoft, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateY(${scroll}px)` }}>
        {rows.map((r) => {
          const appear = r === 0 ? 1 : clamp01((frame - 14 - Math.abs(r) * 2) / 4);
          const txt = r === 0 ? typed(name, fr(frame), 0, fr(14)) : name;
          return (
            <div key={r} style={{ position: 'absolute', left: 0, right: 0, top: 540 - 60 + r * 124, textAlign: 'center', fontFamily: font.sans, fontSize: font.statement, color: r === 0 ? color.ink : r > 0 ? color.inkDim : color.stackInk, opacity: appear * (r === 0 ? 1 : 0.9 - Math.abs(r) * 0.06), transform: r > 0 ? `translateX(${Math.sin(frame * 0.3 + r) * 10}px)` : undefined, whiteSpace: 'pre' }}>
              {txt}
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 960 - 800, top: 540 - 330 + rise, width: 1600, height: 660, background: CLAUDE_BG, borderRadius: 22, boxShadow: '0 40px 100px rgba(15,26,27,.35)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('claude/empty_hd.png')} style={{ width: 1560, height: 476 }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Generic cards ----------
export const TypeCard = ({ segs, lead, cps = 30, t0 = 0.05, flipAt = null, size = font.statement, caps = false }: { segs: Seg[]; lead?: string; cps?: number; t0?: number; flipAt?: number | null; size?: number; caps?: boolean }) => {
  const { t } = useT();
  return (
    <Card lead={lead ? <TypeLine segs={[{ text: lead }]} t={t} t0={0} cps={60} size={font.lead} ink={color.inkDim} caret={false} /> : undefined}>
      <TypeLine segs={segs} t={t} t0={t0} cps={cps} size={size} flipAt={flipAt} caps={caps} />
    </Card>
  );
};


export const Specific = () => {
  const { frame, t } = useT();
  const s = spring(t - fr(18), 'heavy');
  return (
    <Card lead={<TypeLine segs={[{ text: 'What about something more' }]} t={t} t0={0} cps={75} size={font.lead} ink={color.inkDim} caret={false} />}>
      <div style={{ fontFamily: font.sans, fontSize: font.punch, color: color.ink, background: color.accent, padding: '0 0.14em', lineHeight: 1.2, opacity: frame < 18 ? 0 : 1, transform: `scale(${1.25 - 0.25 * s})` }}>SPECIFIC?</div>
    </Card>
  );
};

// Connector types fast, the accent phrase rolls up out of its slot with a ghost copy.
export const RungCard = ({ connector, phrase }: { connector: string; phrase: string }) => {
  const { frame, t } = useT();
  const p = outQuart(clamp01((frame - 5) / motion.slotRoll));
  const size = font.statement;
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', fontFamily: font.sans, fontSize: size, color: color.ink, whiteSpace: 'pre', lineHeight: 1.25 }}>
        <TypeLine segs={[{ text: connector + ' ' }]} t={t} t0={0} cps={75} size={size} caret={false} />
        <div style={{ position: 'relative', overflow: 'hidden', height: size * 1.25 }}>
          <span style={{ visibility: 'hidden', padding: '0 0.12em' }}>{phrase}</span>
          <span style={{ position: 'absolute', left: 0, top: 0, padding: '0 0.12em', background: color.accent, transform: `translateY(${(1 - p) * 100}%)` }}>{phrase}</span>
          <span style={{ position: 'absolute', left: 0, top: 0, padding: '0 0.12em', color: color.ink, opacity: 0.25 * (1 - p), transform: `translateY(${(2 - p) * 100}%)` }}>{phrase}</span>
        </div>
      </div>
    </Card>
  );
};

// ---------- 11/13/15 Rung result: the real Claude reply, floated on smoke ----------
const RUNG_SRC = ['claude/rung_competitor_hd.png', 'claude/rung_price_hd.png', 'claude/rung_channel_hd.png'] as const;
export const RungResult = ({ i }: { i: 0 | 1 | 2 }) => {
  const { frame, t } = useT();
  const { durationInFrames } = useVideoConfig();
  const push = 1 + 0.04 * (frame / durationInFrames);
  const sc = 1.35;
  return (
    <AbsoluteFill>
      <Smoke t={t + 14 + i * 3} seed={`rung${i}`} />
      <AbsoluteFill style={{ perspective: 1800 }}>
        <div style={{ position: 'absolute', left: 960 - (CONVO.w / CONVO.k) / 2 - CONVO.x0, top: 560 - (CONVO.h / CONVO.k) / 2 - CONVO.y0, width: 1440, height: 723, transformOrigin: `${CONVO.x0 + CONVO.w / CONVO.k / 2}px ${CONVO.y0 + CONVO.h / CONVO.k / 2}px`, transform: `rotateY(${i === 1 ? 7 : -7}deg) scale(${sc * push})` }}>
          <div style={{ position: 'absolute', left: CONVO.x0 - 14, top: CONVO.y0 - 10, width: CONVO.w / CONVO.k + 28, height: CONVO.h / CONVO.k + 20, background: CLAUDE_BG, borderRadius: 12, boxShadow: '0 30px 80px rgba(0,0,0,.45)' }} />
          <ConvoReveal src={RUNG_SRC[i]} f={frame + 22} start={0} layout={RUNG_LAYOUT} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 17 Montage: real photos, full frame ----------
export const Montage = () => {
  const { frame } = useT();
  const each = 18;
  const i = Math.min(MONTAGE.length - 1, Math.floor(frame / each));
  const f = frame - i * each;
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <Img src={staticFile(MONTAGE[i].src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.06 + f * 0.004})` }} />
    </AbsoluteFill>
  );
};

// ---------- 18 1,915 Photos with orbiting thumbnails ----------
export const Orbit = () => {
  const { t } = useT();
  const s = spring(t, 'heavy');
  const n = ORBIT.length;
  const slots = Array.from({ length: n }, (_, k) => (k / n) * 360);
  return (
    <AbsoluteFill style={{ background: color.stage }}>
      {ORBIT.map((src, k) => {
        const a = ((slots[k] + t * 10) * Math.PI) / 180;
        const p = spring(t - (k * 1) / FPS, 'snappy');
        const x = 960 + Math.cos(a) * 760 * (0.6 + 0.4 * p);
        const y = 500 + Math.sin(a) * 270 * (0.6 + 0.4 * p);
        return (
          <div key={src} style={{ position: 'absolute', left: x - 66, top: y - 66, width: 132, height: 132, border: '3px solid #000', boxShadow: `4px 4px 0 ${color.ink}`, overflow: 'hidden', background: '#fff', opacity: clamp01(p * 1.5), transform: `rotate(${(k % 2 ? 1 : -1) * 4}deg) scale(${0.4 + 0.6 * p})` }}>
            <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        );
      })}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: font.sans, fontSize: font.punch, color: color.ink, transform: `scale(${1.15 - 0.15 * s})`, opacity: clamp01(s * 2), whiteSpace: 'pre', marginTop: -40 }}>
          <span style={{ background: color.accent, padding: '0 0.12em' }}>{PHOTO_COUNT}</span> Photos
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 19 Everywhere with four real stores at the corners ----------
export const Everywhere = () => {
  const { frame, t } = useT();
  const pos = [
    { left: 150, top: 110 },
    { right: 150, top: 110 },
    { left: 150, bottom: 110 },
    { right: 150, bottom: 110 },
  ];
  return (
    <AbsoluteFill style={{ background: color.stage }}>
      {CORNERS.map((c, k) => {
        const p = spring(t - (k * 2) / FPS, 'snappy');
        return (
          <div key={c.label} style={{ position: 'absolute', ...pos[k], width: 300, border: '3px solid #000', background: '#fff', boxShadow: `5px 5px 0 ${color.ink}`, opacity: clamp01(p * 1.5), transform: `translateY(${Math.sin(t * 2 + k) * 6}px) scale(${0.9 + 0.1 * p})` }}>
            <Img src={staticFile(c.src)} style={{ width: '100%', height: 230, objectFit: 'cover', display: 'block' }} />
            <div style={{ borderTop: '3px solid #000', padding: '8px 12px', fontFamily: font.mono, fontWeight: 700, fontSize: 18, letterSpacing: '0.15em' }}>{c.label}</div>
          </div>
        );
      })}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <WaveText text="Everywhere" frame={frame} start={2} size={font.punch} accent />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Upload proof: the real Store Walk gallery, a walk is added, new photos land ----------
const UPLOADS = ['photos/up/1.jpg', 'photos/up/2.jpg', 'photos/up/3.jpg'];
export const UploadProof = () => {
  const { frame, t } = useT();
  const sc = 1.24; // CSS px of the 1440x900 capture -> frame px (capture is 3x, so this stays sharp)
  const click = 20;
  const cur = cursorAt([{ t: 0, x: 1180, y: 520 }, { t: fr(click), x: 1323, y: 150, click: true }], t, 0.6);
  const count = 1915 + UPLOADS.filter((_, i) => frame >= click + 14 + i * 5).length;
  const push = 1 + 0.03 * (frame / 96);
  return (
    <AbsoluteFill style={{ background: color.stage }}>
      <div style={{ position: 'absolute', left: 960 - 720, top: 24, width: 1440, height: 900, transformOrigin: '50% 0', transform: `scale(${sc * push})` }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${1})`, boxShadow: shadow.float, border: '2px solid #000', overflow: 'hidden' }}>
          <Img src={staticFile('ui/storewalk_gallery@3x.png')} style={{ width: 1440, height: 900, display: 'block' }} />
          <div style={{ position: 'absolute', left: 38, top: 140, width: 118, height: 22, background: color.stage, fontFamily: font.mono, fontWeight: 700, fontSize: 13, letterSpacing: '0.15em', color: '#8d9696', display: 'flex', alignItems: 'center' }}>
            {count.toLocaleString('en-US')} PHOTOS
          </div>
          {UPLOADS.map((src, i) => {
            const p = spring(fr(frame - click - 6 - i * 5), 'stagger');
            if (p <= 0) return null;
            const x = 51 + i * 455;
            return (
              <div key={src} style={{ position: 'absolute', left: x, top: 184 + (1 - p) * 760, width: 433, height: 294, border: '2px solid #000', background: '#fff', overflow: 'hidden', boxShadow: `4px 4px 0 ${color.ink}` }}>
                <Img src={staticFile(src)} style={{ width: '100%', height: 206, objectFit: 'cover', display: 'block' }} />
                <span style={{ position: 'absolute', left: 10, top: 10, fontFamily: font.mono, fontWeight: 700, fontSize: 9, letterSpacing: '0.15em', background: color.accent, padding: '3px 7px', border: '1.5px solid #000' }}>NEW</span>
                <div style={{ padding: '9px 14px', borderTop: '2px solid #000' }}>
                  <div style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 14 }}>Just uploaded</div>
                  <div style={{ fontFamily: font.mono, fontWeight: 700, fontSize: 10, letterSpacing: '0.15em', color: '#8d9696', marginTop: 8 }}>NOV 16, 2026</div>
                </div>
              </div>
            );
          })}
          {frame < click + 14 && <Cursor x={cur.x} y={cur.y} size={26} press={cur.press} />}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 20 One Question Away, blur-scale punch ----------
export const OneQuestion = () => {
  const { frame } = useT();
  const punch = lerp(frame, 28, 34, 1, 1.25, Easing.in(Easing.cubic));
  const white = frame >= 34 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: color.stage }}>
      <CameraMotionBlur samples={6} shutterAngle={180}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `scale(${punch})` }}>
          <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
            <WaveText text="One" frame={frame} start={0} size={font.punch} settle={12} />
            <WaveText text="Question" frame={frame} start={3} size={font.punch} accent settle={12} />
            <WaveText text="Away" frame={frame} start={11} size={font.punch} settle={12} />
          </div>
        </AbsoluteFill>
      </CameraMotionBlur>
      <AbsoluteFill style={{ background: '#fff', opacity: white }} />
    </AbsoluteFill>
  );
};

// ---------- Thumbnail (also frame 0 of the film) ----------
export const Thumbnail = () => {
  const W = 900;
  const k = W / CONVO.w;
  return (
    <AbsoluteFill>
      <Smoke t={3} />
      <AbsoluteFill style={{ perspective: 1800 }}>
        <div style={{ position: 'absolute', left: 860, top: 200, width: W + 40, padding: 20, background: CLAUDE_BG, borderRadius: 20, boxShadow: '0 40px 100px rgba(0,0,0,.55)', transform: 'rotateY(-12deg)', transformOrigin: '0 50%' }}>
          <div style={{ position: 'relative', width: W, height: 1390 * k, overflow: 'hidden' }}>
            <Img src={staticFile('claude/hero_gallery_hd.png')} style={{ width: W, height: CONVO.h * k, display: 'block' }} />
            <div style={{ position: 'absolute', left: 1950 * k, top: 38 * k, width: 230 * k, height: 112 * k, border: `4px solid ${color.accent}`, borderRadius: 8, boxShadow: `0 0 14px ${color.accent}88` }} />
          </div>
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 110, top: 110 }}>
        <Logo width={380} />
      </div>
      <div style={{ position: 'absolute', left: 110, top: 360, fontFamily: font.sans, fontSize: 118, lineHeight: 1.18, color: '#fff', letterSpacing: '-0.01em' }}>
        <div>Store Walk</div>
        <div>is now in</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 22, background: color.accent, color: '#000', padding: '0 26px 0 18px', marginTop: 10 }}>
          <Img src={staticFile('brand/claude_spark.svg')} style={{ width: 100, height: 100 }} />
          Claude
        </div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 880, fontFamily: font.mono, fontWeight: 700, fontSize: 30, letterSpacing: '0.15em', color: '#fff', textTransform: 'uppercase' }}>
        Just mention <span style={{ color: color.accent }}>Store Walk</span> in your question
      </div>
    </AbsoluteFill>
  );
};

// ---------- Ending: Store Walk docks into Claude ----------
const DOCK_PHOTOS = ['thumbs/1.jpg', 'thumbs/competitor/2.jpg', 'thumbs/price/1.jpg', 'thumbs/channel/2.jpg'];
export const Ending = () => {
  const { frame, t } = useT();
  const T = 340; // tile size
  const apart = lerp(frame, 62, 86, 520, 232);
  const swX = 960 - apart;
  const clX = 960 + apart;
  const cy = 455;
  const inSW = spring(t, 'heavy');
  const inCL = spring(t - fr(5), 'heavy');
  const line = outQuart(clamp01((frame - 8) / 18)) * (1 - clamp01((frame - 80) / 6));
  const lineL = swX + T / 2;
  const lineR = clX - T / 2;
  const arrivals = DOCK_PHOTOS.map((_, i) => 24 + i * 9 + 20);
  const pulse = Math.max(0, ...arrivals.map((a) => Math.max(0, 1 - Math.abs(frame - a) / 6)));
  const dock = spring(t - fr(84), 'snappy');
  const ring = clamp01((frame - 84) / 16);
  const labels = spring(t - fr(96), 'default');
  const push = 1 + 0.03 * clamp01((frame - 90) / 102);
  const tile = (x: number, s: number, bg: string, child: ReactNode, extra = 1) => (
    <div style={{ position: 'absolute', left: x - T / 2, top: cy - T / 2, width: T, height: T, borderRadius: 78, background: bg, border: '4px solid #000', boxShadow: `10px 10px 0 ${color.ink}, 0 40px 80px rgba(15,26,27,.18)`, overflow: 'hidden', opacity: clamp01(s * 1.5), transform: `scale(${(0.7 + 0.3 * s) * extra})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {child}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: color.stage }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: 'absolute', left: 960 - 560, top: cy - 560, width: 1120, height: 1120, borderRadius: 560, background: color.stageSoft, transform: `scale(${0.6 + 0.4 * spring(t - fr(70), 'heavy')})`, opacity: 0.55 + 0.45 * clamp01((frame - 70) / 20) }} />
        {line > 0 && (
          <div style={{ position: 'absolute', left: lineL, top: cy - 12, width: (lineR - lineL) * line, height: 24, background: color.accent, border: '3px solid #000', borderLeft: 'none', boxSizing: 'border-box' }} />
        )}
        {DOCK_PHOTOS.map((src, i) => {
          const s0 = 24 + i * 9;
          const p = clamp01((frame - s0) / 20);
          if (p <= 0 || p >= 1) return null;
          const e = Easing.inOut(Easing.cubic)(p);
          const x = lineL + (lineR - lineL) * e;
          const y = cy - Math.sin(e * Math.PI) * 90;
          return (
            <div key={src} style={{ position: 'absolute', left: x - 62, top: y - 62, width: 124, height: 124, border: '3px solid #000', background: '#fff', boxShadow: `4px 4px 0 ${color.ink}`, transform: `rotate(${(i % 2 ? 6 : -6) * (1 - e)}deg) scale(${1 - 0.35 * e})`, overflow: 'hidden' }}>
              <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          );
        })}
        {tile(swX, inSW, color.ink, <Img src={staticFile('brand/icon-512.png')} style={{ width: '100%', height: '100%' }} />)}
        {tile(clX, inCL, '#d97757', <Img src={staticFile('brand/claude_spark.svg')} style={{ width: 205, height: 205, filter: 'brightness(0) invert(1)' }} />, 1 + 0.07 * pulse)}
        {ring > 0 && ring < 1 && (
          <div style={{ position: 'absolute', left: 960 - 80, top: cy - 80, width: 160, height: 160, borderRadius: 80, border: `${8 * (1 - ring)}px solid ${color.accent}`, transform: `scale(${1 + 2.2 * ring})`, opacity: 1 - ring }} />
        )}
        {dock > 0 && (
          <div style={{ position: 'absolute', left: 960 - 60, top: cy - 60, width: 120, height: 120, borderRadius: 60, background: color.accent, border: '3px solid #000', boxShadow: `4px 4px 0 ${color.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${dock})`, fontFamily: font.sans, fontSize: 92, lineHeight: 1, color: '#000', paddingBottom: 10, boxSizing: 'border-box' }}>+</div>
        )}
        <div style={{ position: 'absolute', left: swX - 200, width: 400, top: cy + T / 2 + 48, textAlign: 'center', fontFamily: font.sans, fontSize: 58, color: color.ink, opacity: labels, transform: `translateY(${(1 - labels) * 16}px)` }}>Store Walk</div>
        <div style={{ position: 'absolute', left: clX - 200, width: 400, top: cy + T / 2 + 48, textAlign: 'center', fontFamily: font.sans, fontSize: 58, color: color.ink, opacity: labels, transform: `translateY(${(1 - labels) * 16}px)` }}>Claude</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
