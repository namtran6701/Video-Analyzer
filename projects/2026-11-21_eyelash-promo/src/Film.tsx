import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, Cursor } from "./lib/kit";
import { Finish } from "./lib/finish";
import lashes from "./lashes.json";
import { BRAND, color, EDITOR, END_CARD, PANEL, PHOTO_CUTS, PHOTOS, REVEAL } from "./tokens";

loadFont({ family: "Jost", url: staticFile("fonts/jost-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant Garamond", url: staticFile("fonts/cormorant-garamond-latin-500-normal.woff2"), weight: "500" });

type Pt = [number, number];
type Lash = { line: number; anchors: Pt[]; handles: [Pt, Pt][]; pts: Pt[] };
const LASH = lashes as unknown as Record<string, Lash>;
const VX = [PANEL.w / 3, (2 * PANEL.w) / 3];
// p1's eye opening (lid to lid, panel units). In act 1 the moving line passes behind it instead of across the iris.
const EYE_P1: Pt[] = [
  [320, 890], [360, 830], [410, 795], [460, 770], [525, 758], [575, 762], [625, 778], [662, 798],
  [690, 818], [650, 832], [600, 842], [550, 860], [500, 873], [450, 886], [400, 896], [350, 898],
];
const eyeClip = `polygon(${EYE_P1.map(([x, y]) => `${(x / PANEL.w) * 100}% ${(y / PANEL.h) * 100}%`).join(", ")})`;
const HY = [Math.round(PANEL.h / 3), Math.round((2 * PANEL.h) / 3)];

const easeDrag = Easing.inOut(Easing.quad);
const poly = (pts: Pt[]) => pts.map(([x, y]) => `${x},${y}`).join(" ");

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = width / 1080;
  const idx = Math.max(0, PHOTO_CUTS.filter((c) => frame >= c).length - 1);
  return (
    <AbsoluteFill style={{ background: color.ivory }}>
      <Finish>
        {frame < REVEAL ? <Editor frame={frame} k={k} /> : frame < END_CARD ? <GridPhoto name={PHOTOS[idx]} k={k} /> : <EndCard k={k} />}
        {frame < END_CARD && <Watermark k={k} />}
      </Finish>
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};

// Reels cover: the p1 reveal with a paper label breaking the panel's top edge. Everything that matters sits
// inside the centered 3:4 band (y 240-1680) the profile grid crops to.
export const Cover: React.FC = () => {
  const { width } = useVideoConfig();
  const k = width / 1080;
  return (
    <AbsoluteFill style={{ background: color.ivory }}>
      <GridPhoto name="p1" k={k} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: (PANEL.y - 40) * k,
          transform: "translateX(-50%)",
          background: color.paper,
          padding: `${26 * k}px ${54 * k}px ${22 * k}px`,
          textAlign: "center",
          boxShadow: `0 ${4 * k}px ${14 * k}px rgba(40,25,10,.18)`,
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ fontFamily: "Cormorant Garamond", fontWeight: 500, fontSize: 64 * k, letterSpacing: 9 * k, color: color.charcoal, lineHeight: 1.05 }}>LASHES BY AMBER</div>
        <div style={{ fontFamily: "Jost", fontSize: 34 * k, color: "#6E655D", marginTop: 10 * k, letterSpacing: 0.5 * k }}>Winston-Salem · {BRAND.handle}</div>
      </div>
    </AbsoluteFill>
  );
};

// Act 2: framed photo on the lash pattern; the grid's third line hugs the lash tips.
const GridPhoto: React.FC<{ name: string; k: number }> = ({ name, k }) => {
  const l = LASH[name];
  const straightY = HY.find((y) => y !== l.line)!;
  return (
    <AbsoluteFill>
      <Pattern />
      <div style={{ position: "absolute", left: PANEL.x * k, top: PANEL.y * k, width: PANEL.w * k, height: PANEL.h * k, overflow: "hidden" }}>
        <Img src={staticFile(`photos/${name}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <svg viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {VX.map((x) => (
            <line key={x} x1={x} x2={x} y1={0} y2={PANEL.h} stroke={color.line} strokeWidth={4} />
          ))}
          <line x1={0} x2={PANEL.w} y1={straightY} y2={straightY} stroke={color.line} strokeWidth={4} />
        </svg>
        <svg viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: `drop-shadow(0 ${3 * k}px ${5 * k}px rgba(40,25,10,.62))` }}>
          <polyline points={poly(l.pts)} fill="none" stroke={color.line} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Handle on every frame before the end card, inside the photo area (corners outside it crop away too easily).
const Watermark: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ position: "absolute", left: (PANEL.x + 26) * k, top: (PANEL.y + 22) * k, fontFamily: "Jost", fontSize: 32 * k, letterSpacing: 0.6 * k, color: "rgba(255,255,252,.62)", textShadow: `0 ${1 * k}px ${3 * k}px rgba(40,25,10,.35)` }}>
    {BRAND.handle}
  </div>
);

// End beat in the look of Amber's booking post: paper panel, faint grid, the lower line arched over her line.
const EndCard: React.FC<{ k: number }> = ({ k }) => {
  const L = Math.round((2 * PANEL.h) / 3);
  const arch = `M0 ${L} C 170 ${L}, 120 500, 486 500 C 852 500, 802 ${L}, ${PANEL.w} ${L}`;
  return (
    <AbsoluteFill>
      <Pattern />
      <div style={{ position: "absolute", left: PANEL.x * k, top: PANEL.y * k, width: PANEL.w * k, height: PANEL.h * k, background: color.paper }}>
        <svg viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <g stroke={color.champagne} strokeOpacity={0.45} strokeWidth={3}>
            {VX.map((x) => <line key={x} x1={x} x2={x} y1={0} y2={PANEL.h} />)}
            <line x1={0} x2={PANEL.w} y1={HY[0]} y2={HY[0]} />
          </g>
          <path d={arch} fill="none" stroke={color.champagne} strokeWidth={4.5} strokeLinecap="round" />
          {/* Paper-colored stroke behind each glyph knocks the grid out around the type. */}
          <g textAnchor="middle" fill={color.charcoal} stroke={color.paper} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
            {BRAND.lines.map((t, i) => (
              <text key={t} x={PANEL.w / 2} y={700 + i * 72} fontFamily="Cormorant Garamond" fontWeight={500} fontSize={50} letterSpacing={6}>
                {t}
              </text>
            ))}
            <text x={PANEL.w / 2} y={L + 96} fontFamily="Jost" fontSize={42}>{BRAND.handle}</text>
            <text x={PANEL.w / 2} y={L + 150} fontFamily="Jost" fontSize={36} fill="#6E655D">{BRAND.studio}</text>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Closed-eye lash motif, staggered like the reference's star repeat.
const Pattern: React.FC = () => {
  const motif = (x: number, y: number) => (
    <g transform={`translate(${x} ${y}) scale(1.45)`} fill="none" stroke={color.champagne} strokeWidth={2.4} strokeLinecap="round">
      <path d="M-13 -3 Q0 7 13 -3" />
      <path d="M-11 -1 L-15 5 M-5.5 2 L-7.5 9 M0 3 L0 10.5 M5.5 2 L7.5 9 M11 -1 L15 5" />
    </g>
  );
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="lash" width={84} height={72} patternUnits="userSpaceOnUse">
          {motif(21, 16)}
          {motif(63, 52)}
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#lash)" />
    </svg>
  );
};

// Act 1: p1 zoomed in an editor. The cursor peels the straight grid line off its track and lays it
// along the lash tips; ahead of the cursor the track is still straight.
const Editor: React.FC<{ frame: number; k: number }> = ({ frame, k }) => {
  const l = LASH.p1;
  const L = l.line;
  const shotIdx = EDITOR.shots.findIndex((s) => frame < s.to);
  const shot = EDITOR.shots[shotIdx];
  let xp = EDITOR.shots[0].x0;
  for (const s of EDITOR.shots) if (frame >= s.drag[0]) xp = s.x0 + (s.x1 - s.x0) * easeDrag(clamp01((frame - s.drag[0]) / (s.drag[1] - s.drag[0])));
  const contourAt = (x: number) => {
    const i = l.pts.findIndex((p) => p[0] >= x);
    if (i <= 0) return i === 0 ? l.pts[0][1] : L;
    const [x0, y0] = l.pts[i - 1];
    const [x1, y1] = l.pts[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  };
  const tip: Pt = [xp, contourAt(xp)];
  const peeled: Pt[] = [...l.pts.filter((p) => p[0] < xp), tip];
  // Ahead of the cursor the line stays attached: a tape-like curve from the peel point back down to the track.
  const lift = L - tip[1];
  const reach = Math.min(170, 30 + 0.7 * lift);
  const dx = 4;
  const dy = contourAt(xp + dx) - contourAt(xp - dx);
  const n = Math.hypot(2 * dx, dy);
  const c1: Pt = [tip[0] + ((2 * dx) / n) * reach * 0.45, tip[1] + (dy / n) * reach * 0.45];
  const end: Pt = [xp + reach, L];
  const c2: Pt = [end[0] - reach * 0.45, L];
  const joint: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    const a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t ** 2, d = t ** 3;
    return [a * tip[0] + b * c1[0] + c * c2[0] + d * end[0], a * tip[1] + b * c1[1] + c * c2[1] + d * end[1]];
  });
  const track: Pt[] = [...joint, [PANEL.w + 20, L]];

  // Each close-up is framed on the stretch it peels: from the track up to the highest tip in it.
  const S = EDITOR.zoom * k;
  const half = { x: 540 / EDITOR.zoom, y: 960 / EDITOR.zoom };
  const span = l.pts.filter((p) => p[0] >= shot.x0 && p[0] <= shot.x1);
  const top = Math.min(...span.map((p) => p[1]));
  const cx = Math.min(PANEL.w - half.x, Math.max(half.x, (Math.max(shot.x0, 0) + Math.min(shot.x1, PANEL.w)) / 2));
  const cy = Math.min(PANEL.h - half.y, Math.max(half.y, (L + top) / 2));
  const toScreen = ([x, y]: Pt): Pt => [(x - cx) * S + 540 * k, (y - cy) * S + 960 * k];

  const passed = l.anchors.map((a, i) => [a, i] as const).filter(([a]) => a[0] <= xp && a[0] >= 0);
  const selIdx = passed.length ? passed[passed.length - 1][1] : -1;
  // The cursor rides the peel point from the first frame of each close-up; it clicks to grab and to commit.
  const cursor = toScreen(tip);
  const pressAt = (fc: number) => {
    const d = (frame - fc) / 30;
    return d < -0.06 || d > 0.2 ? 0 : d < 0 ? (d + 0.06) / 0.06 : 1 - d / 0.2;
  };
  const pressAmt = Math.max(pressAt(shot.drag[0]), pressAt(EDITOR.commit));
  const overlay = 1 - clamp01((frame - EDITOR.commit) / 4);

  const u = 1 / EDITOR.zoom; // one screen px (at 1080w) in panel units
  const white = (pts: Pt[]) => <polyline points={poly(pts)} fill="none" stroke={color.line} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{ background: "#1e1e1e", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PANEL.w, height: PANEL.h, transformOrigin: "0 0", transform: `translate(${540 * k - cx * S}px, ${960 * k - cy * S}px) scale(${S})` }}>
        <Img src={staticFile("photos/p1.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        <svg viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
          {white(track)}
          {white(peeled)}
        </svg>
        <Img src={staticFile("photos/p1.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", clipPath: eyeClip }} />
        <svg viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
          <line x1={VX[0]} x2={VX[0]} y1={0} y2={PANEL.h} stroke={color.line} strokeWidth={4.5} />
          <line x1={VX[1]} x2={VX[1]} y1={0} y2={PANEL.h} stroke={color.line} strokeWidth={4.5} />
          <g opacity={overlay}>
            <polyline points={poly(peeled)} fill="none" stroke={color.path} strokeWidth={2.6 * u} strokeLinejoin="round" />
            {selIdx >= 0 && <Handles anchor={l.anchors[selIdx]} handles={l.handles[selIdx]} u={u} />}
            {passed.map(([[x, y], i]) => {
              const r = 6.5 * u;
              return <rect key={i} x={x - r} y={y - r} width={2 * r} height={2 * r} fill={i === selIdx ? color.path : "#fff"} stroke={color.path} strokeWidth={2 * u} />;
            })}
          </g>
        </svg>
      </div>
      {shotIdx === 1 && <Chrome k={k} cx={cx} S={S} />}
      <Cursor x={cursor[0]} y={cursor[1]} size={40 * k} press={pressAmt} />
    </AbsoluteFill>
  );
};

// Bezier handle arms on the selected anchor, drawn longer than the true handles so they read on a phone.
const Handles: React.FC<{ anchor: Pt; handles: [Pt, Pt]; u: number }> = ({ anchor, handles, u }) => {
  const arm = (h: Pt): Pt => [anchor[0] + (h[0] - anchor[0]) * 1.8, anchor[1] + (h[1] - anchor[1]) * 1.8];
  const [a, b] = handles.map(arm);
  return (
    <g stroke={color.path} strokeWidth={2 * u} fill={color.path}>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
      <circle cx={a[0]} cy={a[1]} r={5.5 * u} />
      <circle cx={b[0]} cy={b[1]} r={5.5 * u} />
    </g>
  );
};

// Generic editor title bar and ruler (only on the middle close-up, like the reference).
const Chrome: React.FC<{ k: number; cx: number; S: number }> = ({ k, cx, S }) => {
  const ticks = [];
  for (let x = 0; x <= PANEL.w; x += 50) {
    const sx = (x - cx) * S + 540 * k;
    if (sx < -40 || sx > 1120 * k) continue;
    ticks.push(
      <g key={x}>
        <line x1={sx} x2={sx} y1={x % 100 ? 30 * k : 18 * k} y2={36 * k} stroke="#777" strokeWidth={1.2 * k} />
        {x % 100 === 0 && (
          <text x={sx + 4 * k} y={16 * k} fontSize={13 * k} fontFamily="Jost" fill="#555">
            {Math.round(x * 2.6)}
          </text>
        )}
      </g>,
    );
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%" }}>
      <div style={{ height: 44 * k, background: color.chrome, color: "#c8c8c8", fontFamily: "Jost", fontSize: 19 * k, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 0.3 * k }}>
        amber_01.jpg @ 150% (RGB/8)
      </div>
      <svg width="100%" height={36 * k} style={{ display: "block", background: color.ruler }}>
        {ticks}
      </svg>
    </div>
  );
};
