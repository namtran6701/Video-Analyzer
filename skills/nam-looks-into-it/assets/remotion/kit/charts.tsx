// Hero-visual charts, light canvas per nam-design-principle (data.md, Charts in video). place, period and units are required props and the chart throws without them, so no chart ships
// without its context line. Bars start at zero, values are labeled directly, the finding gets `finding` and the rest `context`.
// Every reveal lands on a frame from at(row, word): bars finish growing on it, labels pop on it.
import { measureText } from "@remotion/layout-utils";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { color, font } from "../tokens";
import { fit, pop, useFaces, useHeader } from "./layouts";
import { MIN, zone, type Box } from "./zone";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DISPLAY = { fontFamily: font.display, fontWeight: 600 } as const;
const UI = { fontFamily: font.ui, fontWeight: 500 } as const;

type Context = { title: string; place: string; period: string; units: string; captions?: boolean };

const need = (c: Context) => {
  for (const k of ["title", "place", "period", "units"] as const) if (!c[k]?.trim()) throw new Error(`chart "${c.title}": ${k} is required`);
};

// Title, then "units, place, period" under it; returns the plot box below.
const useFrame = (c: Context) => {
  const { width, height } = useVideoConfig();
  need(c);
  return useHeader(zone(width, height, c.captions ?? true), c.title, `${c.units}, ${c.place}, ${c.period}`);
};

// Grows over `len` frames and lands exactly on t0.
const grow = (frame: number, t0: number, len = 10) => interpolate(frame, [t0 - len, t0], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

export type Bar = { label: string; value: number; display: string; at: number; finding?: boolean };

export const Bars = ({ bars, dir = "v", ...c }: Context & { bars: Bar[]; dir?: "v" | "h" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ready = useFaces();
  const { node, rest } = useFrame(c);
  const max = Math.max(...bars.map((b) => b.value));
  if (bars.some((b) => b.value < 0)) throw new Error(`chart "${c.title}": Bars starts at zero; negative values need another chart`);
  const fill = (b: Bar) => (b.finding ? color.finding : color.context);

  if (dir === "h") {
    const row = Math.min(380, Math.floor(rest.h / bars.length));
    const labelH = 70;
    const thick = Math.round((row - labelH) * 0.62);
    return (
      <>
        {node}
        {bars.map((b, i) => {
          const y = rest.y + i * row;
          const val = fit(b.display, rest.w * 0.4, 110, MIN.label, DISPLAY, ready, true);
          const reserve = Math.max(...bars.map((o) => (ready ? measureText({ text: o.display, fontSize: val.size, fontVariantNumeric: "tabular-nums", ...DISPLAY }).width : val.size * o.display.length * 0.62)));
          const w = Math.round((rest.w - reserve - 24) * (b.value / max) * grow(frame, b.at));
          const lp = pop(frame, b.at, fps);
          const name = fit(b.label, rest.w, 52, MIN.text, DISPLAY, ready);
          return (
            <div key={i}>
              <div data-check="text" style={{ position: "absolute", left: rest.x, top: y, ...DISPLAY, fontSize: name.size, color: color.text, whiteSpace: "nowrap" }}>{b.label}</div>
              <div style={{ position: "absolute", left: rest.x, top: y + labelH, width: w, height: thick, background: fill(b), borderRadius: "0 2px 2px 0" }} />
              {lp > 0 && (
                <div data-check="text" style={{ position: "absolute", left: rest.x + w + 24, top: y + labelH + thick / 2, transform: `translateY(-50%) scale(${0.97 + 0.03 * lp})`, transformOrigin: "0 50%", ...DISPLAY, fontSize: val.size, color: b.finding ? color.finding : color.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                  {b.display}
                </div>
              )}
            </div>
          );
        })}
      </>
    );
  }

  const n = bars.length;
  const slot = rest.w / n;
  const bw = Math.min(280, Math.round(slot * 0.72));
  const nameH = 90;
  const valH = 120;
  const base = rest.y + rest.h - nameH;
  const tall = rest.h - nameH - valH;
  return (
    <>
      {node}
      <div style={{ position: "absolute", left: rest.x, width: rest.w, top: base, height: 2, background: color.separator }} />
      {bars.map((b, i) => {
        const cx = rest.x + slot * (i + 0.5);
        const h = Math.round(tall * (b.value / max) * grow(frame, b.at));
        const lp = pop(frame, b.at, fps);
        const val = fit(b.display, slot - 8, 84, MIN.label, DISPLAY, ready, true);
        const name = fit(b.label, slot - 8, 46, MIN.text, DISPLAY, ready);
        return (
          <div key={i}>
            <div style={{ position: "absolute", left: Math.round(cx - bw / 2), top: base - h, width: bw, height: h, background: fill(b), borderRadius: "2px 2px 0 0" }} />
            {lp > 0 && (
              <div data-check="text" style={{ position: "absolute", left: cx - slot / 2, width: slot, top: base - h - val.size * 1.25, textAlign: "center", transform: `scale(${0.97 + 0.03 * lp})`, ...DISPLAY, fontSize: val.size, color: b.finding ? color.finding : color.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                {b.display}
              </div>
            )}
            <div data-check="text" style={{ position: "absolute", left: cx - slot / 2, width: slot, top: base + 18, textAlign: "center", ...DISPLAY, fontSize: name.size, lineHeight: 1.05, color: color.text, whiteSpace: name.lines === 1 ? "nowrap" : "normal" }}>
              {b.label}
            </div>
          </div>
        );
      })}
    </>
  );
};

// Round tick steps (1, 2, 2.5, 5 x 10^n) covering lo..hi in about n steps.
export const ticks = (lo: number, hi: number, n = 4) => {
  const raw = (hi - lo) / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const out: number[] = [];
  for (let v = Math.floor(lo / step) * step; v <= Math.ceil(hi / step) * step + step / 2; v += step) out.push(+v.toFixed(10));
  return out;
};

export type Pt = { x: string; y: number };
export type Mark = { i: number; label: string; at: number }; // vertical rule at point i (a rule change, a policy date)
export type Callout = { i: number; label: string; at: number }; // finding-colored dot and value label on point i

// Line drawn left to right from `from` to `to` (frames). X labels show first, last and marked points only.
export const Line = ({ points, from, to, marks = [], callouts = [], fmt = (v: number) => v.toLocaleString("en-US"), yMin = 0, ...c }: Context & { points: Pt[]; from: number; to: number; marks?: Mark[]; callouts?: Callout[]; fmt?: (v: number) => string; yMin?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ready = useFaces();
  const { node, rest } = useFrame(c);
  const ys = points.map((p) => p.y);
  const tk = ticks(Math.min(yMin, ...ys), Math.max(...ys));
  const lo = tk[0];
  const hi = tk[tk.length - 1];
  const widest = Math.max(...tk.map((v) => (ready ? measureText({ text: fmt(v), fontSize: MIN.text, ...UI, fontVariantNumeric: "tabular-nums" }).width : fmt(v).length * MIN.text * 0.6)));
  const gutter = Math.ceil(widest) + 24;
  const plot: Box = { x: rest.x + gutter, y: rest.y + 40, w: rest.w - gutter - 20, h: rest.h - 40 - 80 };
  const px = (i: number) => plot.x + (plot.w * i) / (points.length - 1);
  const py = (v: number) => plot.y + plot.h * (1 - (v - lo) / (hi - lo));
  const d = points.map((p, i) => `${i ? "L" : "M"}${px(i).toFixed(1)},${py(p.y).toFixed(1)}`).join(" ");
  const drawn = interpolate(frame, [from, to], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const xShown = new Set([0, points.length - 1, ...marks.map((m) => m.i)]);
  return (
    <>
      {node}
      <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width="100%" height="100%">
        {tk.map((v) => (
          <line key={v} x1={plot.x} x2={plot.x + plot.w} y1={py(v)} y2={py(v)} stroke={v === lo ? color.separatorStrong : color.separator} strokeWidth={2} />
        ))}
        {marks.map((m, j) => frame >= m.at && <line key={`m${j}`} x1={px(m.i)} x2={px(m.i)} y1={plot.y - 10} y2={plot.y + plot.h} stroke={color.separatorStrong} strokeWidth={3} strokeDasharray="10 8" />)}
        <path d={d} fill="none" stroke={color.context} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawn} />
        {callouts.map((k, j) => {
          const p = pop(frame, k.at, fps);
          return p > 0 && <circle key={`c${j}`} cx={px(k.i)} cy={py(points[k.i].y)} r={14 * (0.97 + 0.03 * p)} fill={color.finding} />;
        })}
      </svg>
      {tk.map((v) => (
        <div key={v} data-check="text" style={{ position: "absolute", left: rest.x, width: gutter - 16, top: py(v), transform: "translateY(-50%)", textAlign: "right", ...UI, fontSize: MIN.text, color: color.secondary, fontVariantNumeric: "tabular-nums" }}>
          {fmt(v)}
        </div>
      ))}
      {points.map((p, i) =>
        xShown.has(i) ? (
          <div key={i} data-check="text" style={{ position: "absolute", left: px(i), top: plot.y + plot.h + 16, transform: `translateX(${i === 0 ? "0" : i === points.length - 1 ? "-100%" : "-50%"})`, ...UI, fontSize: MIN.text, color: color.secondary, whiteSpace: "nowrap" }}>
            {p.x}
          </div>
        ) : null,
      )}
      {marks.map((m, j) => {
        const p = pop(frame, m.at, fps);
        const right = px(m.i) > plot.x + plot.w * 0.6;
        return (
          p > 0 && (
            <div key={j} data-check="text" style={{ position: "absolute", left: px(m.i) + (right ? -16 : 16), top: plot.y - 4, transform: `translateX(${right ? "-100%" : "0"}) scale(${0.97 + 0.03 * p})`, transformOrigin: right ? "100% 0" : "0 0", ...DISPLAY, fontSize: MIN.label, color: color.text, whiteSpace: "nowrap" }}>
              {m.label}
            </div>
          )
        );
      })}
      {callouts.map((k, j) => {
        const p = pop(frame, k.at, fps);
        const right = px(k.i) > plot.x + plot.w * 0.6;
        // Put the label on the side the line isn't coming from, so it never sits on the stroke.
        const prev = points[k.i - 1] ?? points[k.i + 1];
        const below = prev ? prev.y > points[k.i].y : false;
        return (
          p > 0 && (
            <div key={`k${j}`} data-check="text" style={{ position: "absolute", left: px(k.i) + (right ? -24 : 24), top: py(points[k.i].y) + (below ? 30 : -30), transform: `translate(${right ? "-100%" : "0"}, ${below ? "0" : "-100%"}) scale(${0.97 + 0.03 * p})`, transformOrigin: `${right ? "100%" : "0"} ${below ? "0" : "100%"}`, ...DISPLAY, fontSize: 64, color: color.finding, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
              {k.label}
            </div>
          )
        );
      })}
    </>
  );
};

// Two numbers, old above new, each popping on its word: the old one in `context`, the new one in `finding`.
export const BeforeAfter = ({ before, after, ...c }: Context & { before: { label: string; value: string; at: number }; after: { label: string; value: string; at: number } }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ready = useFaces();
  const { node, rest } = useFrame(c);
  const half = (rest.h - 40) / 2;
  const items = [
    { ...before, ink: color.context, y: rest.y },
    { ...after, ink: color.finding, y: rest.y + half + 40 },
  ];
  const size = Math.min(...items.map((it) => fit(it.value, rest.w, Math.round(half * 0.62), 120, DISPLAY, ready, true).size));
  return (
    <>
      {node}
      {items.map((it, i) => {
        const p = pop(frame, it.at, fps);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: rest.x, top: it.y, width: rest.w, height: half, display: "flex", flexDirection: "column", justifyContent: "center", transform: `scale(${0.97 + 0.03 * p})`, transformOrigin: "0 50%" }}>
            <div data-check="text" style={{ ...DISPLAY, fontSize: MIN.label, color: color.text, whiteSpace: "nowrap", marginBottom: 12 }}>{it.label}</div>
            <div data-check="text" style={{ ...DISPLAY, fontSize: size, lineHeight: 1, color: it.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{it.value}</div>
          </div>
        );
      })}
    </>
  );
};

// Digits roll up and settle right to left, landing ~0.8s after t0. The rolling strips are SVG (framecheck reads only
// real text, and SVG text is skipped); once landed it is plain text.
export const Roll = ({ text, t0, size }: { text: string; t0: number; size: number }) => {
  const frame = useCurrentFrame();
  const digits = [...text].filter((c) => /\d/.test(c)).length;
  if (frame >= t0 + 14 + 2 * digits) return <>{text}</>;
  let j = digits;
  return (
    <>
      {[...text].map((c, i) => {
        if (!/\d/.test(c)) return <span key={i}>{c}</span>;
        j -= 1;
        const k = interpolate(frame, [t0 + j * 2, t0 + 14 + j * 2], [0, 10 + Number(c)], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={i} style={{ position: "relative", display: "inline-block" }}>
            <span style={{ visibility: "hidden" }}>{c}</span>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }} width="100%" height={size}>
              <g transform={`translate(0 ${-k * size})`}>
                {Array.from({ length: 20 }, (_, n) => (
                  <text key={n} x="50%" y={n * size + size * 0.865} textAnchor="middle" fill="currentColor" style={{ font: "inherit", fontVariantNumeric: "tabular-nums" }}>{n % 10}</text>
                ))}
              </g>
            </svg>
          </span>
        );
      })}
    </>
  );
};
