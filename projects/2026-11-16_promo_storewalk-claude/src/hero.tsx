import { CameraMotionBlur } from '@remotion/motion-blur';
import type { ReactNode } from 'react';
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { cameraAt, cameraTransform, type Key } from './lib/camera';
import { clamp01, Cursor, cursorAt, outQuart } from './lib/kit';
import { spring } from './lib/motion';
import { COMPOSER, CONVO, MENTION, PROMPT_LEFT, PROMPT_LINE, PROMPT_RIGHTS, SEND } from './claudeCapture';
import { color, flat, font, FPS, motion, tilted } from './tokens';
import { Smoke, TypeLine, type Seg } from './ui';

export const CARD1: Seg[] = [{ text: 'Search Every Shelf, ' }, { text: 'Instantly', accent: true }];

const fr = (f: number) => f / FPS;
const lerp = (f: number, a: number, b: number, v0: number, v1: number, easing = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [v0, v1], { easing, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

export const CLAUDE_BG = '#191919';
export const CLAY = '#d97757';
export const HERO_PHOTO = 'photos/1LxTdzBOnxkWbFyzeS5yvo5j0ytWNXim3.jpg';
// Gap under the $10.48 spray-foam tag, as fractions of the portrait photo.
export const GAP = { left: 0.22, top: 0.25, w: 0.42, h: 0.5 };

// A capture placed in world (CSS px of the 1440x723 claude.ai viewport), optionally clipped to a world rect.
const Shot = ({ src, cap, clip, style }: { src: string; cap: { x0: number; y0: number; k: number; w: number; h: number }; clip?: { x: number; y: number; w: number; h: number }; style?: React.CSSProperties }) => {
  const W = cap.w / cap.k;
  const H = cap.h / cap.k;
  const c = clip ? `inset(${clip.y - cap.y0}px ${cap.x0 + W - clip.x - clip.w}px ${cap.y0 + H - clip.y - clip.h}px ${clip.x - cap.x0}px)` : undefined;
  return <Img src={staticFile(src)} style={{ position: 'absolute', left: cap.x0, top: cap.y0, width: W, height: H, clipPath: c, ...style }} />;
};

// Conversation capture revealed band by band, then cards pop. Rects in capture pixels.
export type ConvoLayout = { bubble: [number, number]; status: [number, number]; tool: [number, number]; header: [number, number]; row1: [number, number]; row2Top: number; cols: [number, number][] };
export const HERO_LAYOUT: ConvoLayout = { bubble: [15, 170], status: [265, 345], tool: [425, 505], header: [535, 605], row1: [612, 1382], row2Top: 1400, cols: [[12, 550], [572, 1110], [1132, 1670], [1692, 2230]] };
export const RUNG_LAYOUT: ConvoLayout = { bubble: [15, 170], status: [265, 345], tool: [425, 505], header: [535, 605], row1: [612, 1496], row2Top: 1496, cols: [[12, 550], [572, 1110], [1132, 1670], [1692, 2230]] };

export const ConvoReveal = ({ src, f, start, layout, lift, liftAmt = 0, bubbleOut = Infinity }: { src: string; f: number; start: number; layout: ConvoLayout; lift?: number; liftAmt?: number; bubbleOut?: number }) => {
  const k = CONVO.k;
  const band = (y0: number, y1: number, at: number, key: string, out = Infinity) => {
    const p = spring(fr(f - at), 'snappy');
    return (
      <div key={key} style={{ opacity: clamp01(p * 1.4) * (1 - clamp01((f - out) / 8)), transform: `translateY(${(1 - p) * 8}px)` }}>
        <Shot src={src} cap={CONVO} clip={{ x: CONVO.x0, y: CONVO.y0 + y0 / k, w: CONVO.w / k, h: (y1 - y0) / k }} />
      </div>
    );
  };
  const cards: ReactNode[] = [];
  const rows: [number, number][] = layout.row2Top < CONVO.h ? [layout.row1, [layout.row2Top, CONVO.h]] : [layout.row1];
  rows.forEach(([y0, y1], r) =>
    layout.cols.forEach(([x0, x1], c) => {
      const i = r * 4 + c;
      const p = spring(fr(f - start - 22 - i * 2), 'stagger');
      const up = lift === i ? liftAmt : 0;
      const cx = CONVO.x0 + (x0 + x1) / 2 / k;
      const cy = CONVO.y0 + (y0 + y1) / 2 / k;
      cards.push(
        <div key={`c${i}`} style={{ position: 'absolute', inset: 0, opacity: clamp01(p * 1.5), transformOrigin: `${cx}px ${cy}px`, transform: `translate(${-up * 3}px, ${-up * 3}px) scale(${0.92 + 0.08 * p})`, filter: up ? `drop-shadow(${3 * up}px ${3 * up}px 0 ${color.accent})` : undefined }}>
          <Shot src={src} cap={CONVO} clip={{ x: CONVO.x0 + x0 / k, y: CONVO.y0 + y0 / k, w: (x1 - x0) / k, h: (y1 - y0) / k }} />
        </div>,
      );
    }),
  );
  return (
    <>
      {band(layout.bubble[0], layout.bubble[1], start, 'b', bubbleOut)}
      {band(layout.status[0], layout.status[1], start + 8, 's', bubbleOut)}
      {band(layout.tool[0], layout.tool[1], start + 14, 't')}
      {band(layout.header[0], layout.header[1], start + 18, 'h')}
      {cards}
    </>
  );
};

// Card #2 of the hero gallery: the click target.
const k = CONVO.k;
const PICK = 1;
const pickThumb = () => {
  const [x0, x1] = HERO_LAYOUT.cols[PICK];
  const y0 = HERO_LAYOUT.row1[0] + 8;
  const w = (x1 - x0) / k;
  return { x: CONVO.x0 + (x0 + x1) / 2 / k, y: CONVO.y0 + y0 / k + w / 2, w };
};
const PT = pickThumb();
export const HERO_END_S = 1.9;

export const HeroDemo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const { width, height } = useVideoConfig();
  const f = frame;

  const typeStart = 22;
  const cpf = 0.9;
  const n = Math.max(0, Math.min(PROMPT_RIGHTS.length, Math.floor((f - typeStart) * cpf)));
  const typeEnd = typeStart + Math.ceil(PROMPT_RIGHTS.length / cpf);
  const click = 96;
  const convoAt = 106;
  const pickClick = 262;

  const mentionLeft = PROMPT_RIGHTS[MENTION.from - 1];
  const mentionRight = PROMPT_RIGHTS[MENTION.to];
  const mentionAt = typeStart + Math.ceil((MENTION.to + 1) / cpf);

  const keys: Key[] = [
    { f: 15, ...tilted(500, 560, 1.6, 8, -5) },
    { f: typeEnd - 6, ...tilted(590, 565, 1.7, 8, -5) },
    { f: mentionAt + 10, ...tilted(650, 568, 1.75, 8, -5) },
    { f: click - 4, ...tilted(920, 592, 1.7, 8, -6) },
    { f: click + 6, ...tilted(930, 594, 1.75, 8, -6) },
    { f: 124, ...flat(720, 262, 1.5) },
    { f: 168, ...flat(720, 266, 1.52) },
    { f: 204, ...flat(720, 470, 1.6) },
    { f: pickClick, ...flat(PT.x, PT.y, HERO_END_S) },
    { f: 336, ...flat(PT.x, PT.y, HERO_END_S * 1.03) },
  ];
  const pose = cameraAt(keys, f);

  const composerOut = clamp01((f - click - 6) / 10);
  const dot = f >= click + 2 && f < 130;
  const dotP = spring(fr(f - click - 2), 'snappy');
  const pillP = clamp01((f - click - 2) / 8);
  const travel = lerp(f, click + 8, 122, 0, 1);
  const pillOut = clamp01((f - 122) / 6);

  const ui = clamp01((f - 15) / 5);
  const pushP = clamp01(f / motion.pushThrough);

  const cur = cursorAt(
    [
      { t: fr(64), x: 1300, y: 760 },
      { t: fr(click), x: SEND.x + 4, y: SEND.y + 4, click: true },
      { t: fr(176), x: 1260, y: 820 },
      { t: fr(214), x: CONVO.x0 + (1132 + 1670) / 2 / k + 14, y: PT.y + 28 },
      { t: fr(pickClick), x: PT.x + 14, y: PT.y + 28, click: true },
    ],
    t,
    0.55,
  );
  const showCursor = (f >= 70 && f < click + 10) || (f >= 168 && f < pickClick + 8);
  const hover = f < 236 ? 2 : PICK;
  const hoverAmt = f < 236 ? clamp01((f - 200) / 6) * (1 - clamp01((f - 230) / 4)) : clamp01((f - 242) / 6);

  // Typed text clip in the capture's own box (840 x 270 CSS px at x0,y0).
  const W = COMPOSER.w / COMPOSER.k;
  const H = COMPOSER.h / COMPOSER.k;
  const textRight = n ? PROMPT_RIGHTS[n - 1] : PROMPT_LEFT;
  const caretX = textRight + 1;
  const caretOn = f < typeStart ? Math.floor(f / 8) % 2 === 0 : f < typeEnd ? true : Math.floor(f / 8) % 2 === 0;
  const mention = clamp01((f - mentionAt) / 8);

  return (
    <AbsoluteFill style={{ background: color.stage }}>
      {f < motion.pushThrough && (
        <CameraMotionBlur samples={6} shutterAngle={180}>
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + (motion.pushScale - 1) * Easing.in(Easing.cubic)(pushP)})`, opacity: 1 - 0.85 * pushP }}>
            <TypeLine segs={CARD1} t={10} t0={0} cps={30} size={font.statement} caret={false} />
          </AbsoluteFill>
        </CameraMotionBlur>
      )}
      <AbsoluteFill style={{ background: CLAUDE_BG, opacity: ui }} />
      <div style={{ position: 'absolute', inset: 0, perspective: 1800, opacity: ui, transform: `scale(${0.94 + 0.06 * outQuart(ui)})` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1440, height: 723, transformOrigin: '0 0', transform: cameraTransform(pose, width, height) }}>
          <div style={{ position: 'absolute', left: -4000, top: -4000, width: 9440, height: 8723, background: CLAUDE_BG }} />
          {f < 120 && (
            <div style={{ opacity: 1 - composerOut }}>
              <Shot src="claude/empty_hd.png" cap={COMPOSER} />
              {n > 0 && (
                <>
                  <div style={{ position: 'absolute', left: PROMPT_LEFT - 2, top: PROMPT_LINE.top - 4, width: 560, height: PROMPT_LINE.bottom - PROMPT_LINE.top + 8, background: '#303030' }} />
                  <Img src={staticFile('claude/typed_hd.png')} style={{ position: 'absolute', left: COMPOSER.x0, top: COMPOSER.y0, width: W, height: H, clipPath: `inset(${PROMPT_LINE.top - 4 - COMPOSER.y0}px ${COMPOSER.x0 + W - textRight}px ${COMPOSER.y0 + H - PROMPT_LINE.bottom - 4}px ${PROMPT_LEFT - 2 - COMPOSER.x0}px)` }} />
                  <Img src={staticFile('claude/typed_hd.png')} style={{ position: 'absolute', left: COMPOSER.x0, top: COMPOSER.y0, width: W, height: H, clipPath: `inset(${SEND.y - SEND.r - 1 - COMPOSER.y0}px ${COMPOSER.x0 + W - SEND.x - SEND.r - 1}px ${COMPOSER.y0 + H - SEND.y - SEND.r - 1}px ${SEND.x - SEND.r - 1 - COMPOSER.x0}px)`, transform: `scale(${1 - 0.12 * cur.press})`, transformOrigin: `${SEND.x - COMPOSER.x0}px ${SEND.y - COMPOSER.y0}px` }} />
                </>
              )}
              {caretOn && f < click && <div style={{ position: 'absolute', left: caretX, top: PROMPT_LINE.top + 1, width: 1.8, height: PROMPT_LINE.bottom - PROMPT_LINE.top - 2, background: '#e8e8e8' }} />}
              {mention > 0 && (
                <div style={{ position: 'absolute', left: mentionLeft - 1, top: PROMPT_LINE.top - 2, width: mentionRight - mentionLeft + 4, height: PROMPT_LINE.bottom - PROMPT_LINE.top + 4, border: `2.4px solid ${color.accent}`, borderRadius: 7, boxShadow: `0 0 12px ${color.accent}66`, clipPath: mention >= 1 ? undefined : `inset(-52px ${(1 - outQuart(mention)) * 100}% -4px -4px)` }}>
                  <span style={{ position: 'absolute', left: -2.4, top: -39, fontFamily: font.mono, fontWeight: 700, fontSize: 18, letterSpacing: '0.1em', background: color.accent, color: '#000', padding: '4px 9px', whiteSpace: 'nowrap', textTransform: 'uppercase', borderRadius: 4 }}>calls the connector</span>
                </div>
              )}
            </div>
          )}
          {dot && (
            <div style={{ position: 'absolute', left: SEND.x - 110 + (430 - (SEND.x - 110)) * travel, top: SEND.y + (262 - SEND.y) * travel, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * dotP})`, opacity: 1 - pillOut }}>
              <div style={{ transform: 'scale(2.5)', height: 22, width: 22 + 160 * pillP, borderRadius: 11, background: pillP > 0 ? '#2a2a2a' : CLAY, border: pillP > 0 ? '1px solid #3a3a3a' : undefined, display: 'flex', alignItems: 'center', gap: 6, padding: '0 9px', boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                <span style={{ width: 6, height: 6, borderRadius: 3, background: CLAY, flex: 'none' }} />
                <span style={{ fontSize: 10, color: '#bdbdbd', opacity: pillP, fontFamily: font.sans }}>Searching Store Walk…</span>
              </div>
            </div>
          )}
          {f >= convoAt && <ConvoReveal src="claude/hero_gallery_hd.png" f={f} start={convoAt + 2} layout={HERO_LAYOUT} lift={hover} liftAmt={hoverAmt} bubbleOut={168} />}
          {showCursor && <Cursor x={cur.x} y={cur.y} size={19} press={cur.press} fill="#fff" stroke="#111" />}
        </div>
      </div>
      <Sequence from={264}>
        <PhotoOpen />
      </Sequence>
    </AbsoluteFill>
  );
};

// The clicked photo grows out of card #2 into a floated window; push on the gap, lime outline.
export const PhotoOpen = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = spring(t, 'default');
  const W = 620;
  const H = W * (4 / 3);
  const w0 = PT.w * HERO_END_S;
  const w = w0 + (W - w0) * s;
  const h = w0 + (H - w0) * s;
  const bar = clamp01((frame - 16) / 8);
  const mono = { fontFamily: font.mono, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.15em' };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: clamp01(frame / 10) }}>
        <Smoke t={t + 9} />
      </AbsoluteFill>
      <AbsoluteFill style={{ perspective: 1800, alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transformOrigin: `${(GAP.left + GAP.w / 2) * 100}% ${(GAP.top + GAP.h / 2) * 100 * 0.93}%`, transform: `rotateY(${8 * s}deg) scale(${1 + 0.04 * clamp01(frame / 72) + 0.3 * lerp(frame, 24, 40, 0, 1)})`, display: 'flex', flexDirection: 'column', boxShadow: '0 40px 100px rgba(0,0,0,.45)', border: `${2 + 2 * s}px solid #000`, background: '#fff' }}>
          <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden' }}>
            <Img src={staticFile(HERO_PHOTO)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {frame >= 48 && <GapOutline p={lerp(frame, 48, 56, 0, 1)} scale={1} />}
          </div>
          <div style={{ height: 64 * bar, overflow: 'hidden', borderTop: bar > 0 ? '3px solid #000' : undefined, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', width: w, boxSizing: 'border-box' }}>
            <span style={{ ...mono, fontSize: 15, background: color.accent, padding: '4px 10px', border: '2px solid #000' }}>#2</span>
            <span style={{ fontFamily: font.sans, fontWeight: 700, fontSize: 21 }}>Lowe&apos;s</span>
            <span style={{ ...mono, fontSize: 14, color: '#8d9696' }}>Apr 22, 2026</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const GapOutline = ({ p, scale }: { p: number; scale: number }) => (
  <div style={{ position: 'absolute', left: `${GAP.left * 100}%`, top: `${GAP.top * 100}%`, width: `${GAP.w * 100}%`, height: `${GAP.h * 100}%`, border: `${6 * scale}px solid ${color.accent}`, boxShadow: '0 0 0 2px #000, inset 0 0 0 2px #000', clipPath: `inset(${-60 * scale}px ${(1 - p) * 100}% -10px -10px)` }}>
    <span style={{ position: 'absolute', left: -6 * scale, top: -44 * scale, fontFamily: font.mono, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: 19 * scale, background: color.accent, color: '#000', padding: `${6 * scale}px ${10 * scale}px`, border: '2px solid #000', whiteSpace: 'nowrap' }}>Empty facings</span>
  </div>
);
