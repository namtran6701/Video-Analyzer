// Fixed 9:16 layouts. Each fits itself inside zone() so nothing lands in the platform overlays or the caption band,
// sizes type with fitText instead of hand-typed font sizes, and marks its parts with data-check for framecheck.mjs.
// Camera stays locked: nothing here moves after it lands, only pops on its word.
import { fitText, measureText } from "@remotion/layout-utils";
import { useEffect, useState, type ReactNode } from "react";
import { continueRender, delayRender, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Easing } from "remotion";
import { color, font, grade as gradeFilter, motion, radius } from "../tokens";
import { SourceTag } from "../ui";
import { MIN, zone, type Box } from "./zone";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0 before t0, then an ease-out to 1 over ~400ms, no overshoot. Use with enter(p) and gate visibility on p > 0.
export const pop = (frame: number, t0: number, fps: number) =>
  frame < t0 ? 0 : interpolate(frame - t0, [0, Math.round(fps * 0.4)], [0.001, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
// Entrance transform: a short rise and settle. The element is there from its first frame; nothing fades.
export const enter = (p: number) => `translateY(${Math.round((1 - p) * 18)}px) scale(${0.97 + 0.03 * p})`;
// The one card style: white surface, hairline border, 24px corners, one soft shadow.
export const CARD = { background: color.surface, border: `1px solid ${color.separator}`, borderRadius: radius.card, boxShadow: color.shadow, boxSizing: "border-box" } as const;

// fitText measures with whatever font is loaded, and caches it. Hold the render until fonts.ts has added the face.
const hasFace = (family: string, weight: string) => [...document.fonts].some((f) => f.family.replace(/"/g, "") === family && f.weight === weight && f.status === "loaded");
export const useFaces = () => {
  const ready = () => hasFace("Inter", "600") && hasFace("Inter", "500");
  const [ok, setOk] = useState(ready);
  useEffect(() => {
    if (ok) return;
    const h = delayRender("kit: waiting for fonts");
    const id = setInterval(() => {
      if (!ready()) return;
      clearInterval(id);
      setOk(true);
      continueRender(h);
    }, 20);
    return () => clearInterval(id);
  }, [ok]);
  return ok;
};

const DISPLAY = { fontFamily: font.display, fontWeight: 600 } as const;
const UI = { fontFamily: font.ui, fontWeight: 500 } as const;

// Largest size up to `max` that fits `text` on one line in `w`. Below `min` it wraps at `min` instead of shrinking further.
// Pass num for figures set in tabular-nums, which are wider than proportional digits.
export const fit = (text: string, w: number, max: number, min: number, face: { fontFamily: string; fontWeight: number }, ready: boolean, num = false) => {
  if (!ready) return { size: max, lines: 1 };
  const style = { ...face, ...(num ? { fontVariantNumeric: "tabular-nums" } : {}) };
  const one = Math.floor(fitText({ text, withinWidth: w, ...style }).fontSize);
  if (one >= min) return { size: Math.min(max, one), lines: 1 };
  const width = measureText({ text, fontSize: min, ...style }).width;
  return { size: min, lines: Math.ceil(width / w) };
};

// Full-frame photo or aerial behind a layout, cover-fit, dimmed so type and crops read on it. Locked: it never moves.
// `grade` applies the channel grade (tokens.ts) to own footage and licensed photos; never to records or Google imagery.
export const Backdrop = ({ src, w, h, dim = 0.45, blur = 0, cx = 0.5, cy = 0.5, grade = false }: { src: string; w: number; h: number; dim?: number; blur?: number; cx?: number; cy?: number; grade?: boolean }) => {
  const { width, height } = useVideoConfig();
  const k = Math.max(width / w, height / h);
  const pw = Math.round(w * k);
  const ph = Math.round(h * k);
  const left = Math.round(Math.min(0, Math.max(width - pw, width / 2 - pw * cx)));
  const top = Math.round(Math.min(0, Math.max(height - ph, height / 2 - ph * cy)));
  return (
    <div data-check="fill" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ position: "absolute", left, top, width: pw, height: ph, filter: [blur ? `blur(${blur}px)` : "", grade ? gradeFilter : ""].join(" ").trim() || undefined, transform: blur ? "scale(1.04)" : undefined }} />
      <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${dim})` }} />
    </div>
  );
};

// Title plus a sub line at the top of a box. Returns the box left below it, for the chart or crops.
export const headerHeight = (title: { size: number; lines: number }, sub?: { size: number; lines: number }) =>
  Math.round(title.size * 1.08 * title.lines + (sub ? 14 + sub.size * 1.2 * sub.lines : 0) + 36);

export const useHeader = (box: Box, title: string, sub?: string, maxTitle = 64) => {
  const ready = useFaces();
  const t = fit(title, box.w, maxTitle, MIN.label, DISPLAY, ready);
  const s = sub ? fit(sub, box.w, 34, MIN.text, UI, ready) : undefined;
  const h = headerHeight(t, s);
  const node = (
    <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, color: color.text }}>
      <div data-check="text" style={{ ...DISPLAY, fontSize: t.size, lineHeight: 1.08, whiteSpace: t.lines === 1 ? "nowrap" : "normal" }}>{title}</div>
      {sub && s && <div data-check="text" style={{ ...UI, fontSize: s.size, lineHeight: 1.2, color: color.secondary, marginTop: 14, whiteSpace: s.lines === 1 ? "nowrap" : "normal" }}>{sub}</div>}
    </div>
  );
  return { node, rest: { x: box.x, y: box.y + h, w: box.w, h: box.h - h } as Box };
};

export type Rect = [number, number, number, number]; // source px: x, y, w, h
export type Crop = { rect: Rect; lines?: number; marks?: { rect: Rect; f: number }[]; boxes?: { rect: Rect; f: number }[] };

const PAD = 6;
const GAP = 22;

// C6 crop stack, auto-fit: one scale for every crop (so the quote's type is uniform), as large as the box allows.
// `lines` is how many text lines a crop holds; framecheck turns it into the rendered line height.
export const Crops = ({ src, crops, box, maxK = 3, credit, bg = "#fff", boxColor = color.finding, valign = "center" }: { src: string; crops: Crop[]; box?: Box; maxK?: number; credit?: string; bg?: string; boxColor?: string; valign?: "center" | "top" }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const b = box ?? zone(width, height);
  const creditH = credit ? 34 : 0;
  const widest = Math.max(...crops.map((c) => c.rect[2] + 2 * PAD));
  const sumH = crops.reduce((a, c) => a + c.rect[3] + 2 * PAD, 0);
  const k = Math.min(maxK, b.w / widest, (b.h - GAP * (crops.length - 1) - creditH) / sumH);
  const total = sumH * k + GAP * (crops.length - 1);
  let cy = Math.round(valign === "top" ? b.y : b.y + (b.h - total - creditH) / 2);
  const firstTop = cy;
  const cx = b.x + b.w / 2;
  return (
    <>
      {crops.map((c, i) => {
        const [x, y0, w, h] = c.rect;
        const cw = Math.round((w + 2 * PAD) * k);
        const ch = Math.round((h + 2 * PAD) * k);
        const top = cy;
        cy += ch + GAP;
        const local = (r: Rect) => ({ left: (r[0] - x + PAD) * k, top: (r[1] - y0 + PAD) * k, width: r[2] * k, height: r[3] * k });
        return (
          <div
            key={i}
            data-check="crop"
            data-src={src}
            data-rect={[x - PAD, y0 - PAD, w + 2 * PAD, h + 2 * PAD].join(",")}
            data-lines={c.lines ?? 1}
            data-k={k}
            style={{ position: "absolute", left: Math.round(cx - cw / 2), top, width: cw, height: ch, overflow: "hidden", background: bg, borderRadius: 16, border: `1px solid ${color.separator}`, boxShadow: color.shadow }}
          >
            <div style={{ position: "absolute", left: -(x - PAD) * k, top: -(y0 - PAD) * k, transformOrigin: "0 0", transform: `scale(${k})` }}>
              <Img src={staticFile(src)} style={{ display: "block" }} />
            </div>
            {(c.marks ?? []).map((m, j) => {
              const p = interpolate(frame, [m.f, m.f + motion.barWipe], [0, 1], clamp);
              if (p <= 0) return null;
              const r = local(m.rect);
              return <div key={j} style={{ position: "absolute", left: r.left, top: r.top + r.height + 2, width: r.width * p, height: 6, borderRadius: 3, background: color.finding }} />;
            })}
            {(c.boxes ?? []).map((bx, j) => {
              const p = interpolate(frame, [bx.f, bx.f + motion.boxDraw], [0, 1], clamp);
              if (p <= 0) return null;
              const r = local(bx.rect);
              return (
                <svg key={`b${j}`} style={{ position: "absolute", left: r.left - 5, top: r.top - 5, overflow: "visible" }} width={r.width + 10} height={r.height + 10}>
                  <rect x={5} y={5} width={r.width} height={r.height} rx={8} fill="none" stroke={boxColor} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                </svg>
              );
            })}
          </div>
        );
      })}
      {credit && <SourceTag text={credit} at={{ x: Math.round(cx - (widest * k) / 2), y: Math.round(firstTop + total + 10) }} />}
    </>
  );
};

// Two panels stacked in the zone (before/after, record vs photo, this city vs that one), each with a label that pops on its word.
export const Pair = ({ top, bottom, labels, at, split = 0.5, captions = true }: { top: (b: Box) => ReactNode; bottom: (b: Box) => ReactNode; labels?: [string, string]; at?: [number, number]; split?: number; captions?: boolean }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ready = useFaces();
  const z = zone(width, height, captions);
  const gap = 40;
  const panels: Box[] = [
    { x: z.x, y: z.y, w: z.w, h: Math.round((z.h - gap) * split) },
    { x: z.x, y: z.y + Math.round((z.h - gap) * split) + gap, w: z.w, h: z.h - gap - Math.round((z.h - gap) * split) },
  ];
  return (
    <>
      {panels.map((p, i) => {
        const label = labels?.[i];
        const f = label ? fit(label, p.w, 56, MIN.label, DISPLAY, ready) : undefined;
        const lh = f ? Math.round(f.size * 1.1 * f.lines) + 16 : 0;
        const lp = label ? pop(frame, at?.[i] ?? 0, fps) : 0;
        const inner = { x: p.x, y: p.y + lh, w: p.w, h: p.h - lh };
        return (
          <div key={i}>
            {label && f && lp > 0 && (
              <div data-check="text" style={{ position: "absolute", left: p.x, top: p.y, width: p.w, ...DISPLAY, fontSize: f.size, lineHeight: 1.1, color: color.text, transform: enter(lp), transformOrigin: "0 50%", whiteSpace: f.lines === 1 ? "nowrap" : "normal" }}>
                {label}
              </div>
            )}
            {(i ? bottom : top)(inner)}
          </div>
        );
      })}
    </>
  );
};

// One big number centered in the zone, popping on its word, with the place and period line under it (both required).
export const Hero = ({ value, what, place, period, at, tint = color.finding, captions = true }: { value: string; what: string; place: string; period: string; at: number; tint?: string; captions?: boolean }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ready = useFaces();
  if (!place.trim() || !period.trim()) throw new Error(`Hero "${value}": place and period are required`);
  const z = zone(width, height, captions);
  const p = pop(frame, at, fps);
  if (p <= 0) return null;
  const big = fit(value, z.w, Math.round(height * 0.14), 120, DISPLAY, ready, true);
  const line = `${what}, ${place}, ${period}`;
  const sub = fit(line, z.w, 46, MIN.text, UI, ready);
  return (
    <div style={{ position: "absolute", left: z.x, top: z.y, width: z.w, height: z.h, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", transform: enter(p) }}>
      <div data-check="text" style={{ ...DISPLAY, fontSize: big.size, lineHeight: 1, color: tint, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{value}</div>
      <div data-check="text" style={{ ...UI, fontWeight: 600, fontSize: sub.size, lineHeight: 1.2, color: color.secondary, marginTop: 24, textWrap: "balance" }}>{line}</div>
    </div>
  );
};

// Hook claim lines over the C1 zoom, on a white card so they read on any imagery. Each line appears on its word;
// the first must land by 2s (framecheck). hookBox() lets the next shot take over the same spot.
export const hookBox = (width: number, height: number): Box => {
  const z = zone(width, height);
  return { x: z.x, y: Math.round(height * 0.14), w: z.w, h: 420 };
};
export const Hook = ({ lines }: { lines: [string, number][] }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ready = useFaces();
  const b = hookBox(width, height);
  const pad = 48;
  const size = Math.min(...lines.map(([t]) => fit(t, b.w - 2 * pad, 80, 56, DISPLAY, ready).size));
  const cp = pop(frame, lines[0][1], fps);
  if (cp <= 0) return null;
  return (
    <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, ...CARD, padding: pad, display: "flex", flexDirection: "column", justifyContent: "center", transform: enter(cp) }}>
      {lines.map(([t, f0], i) => {
        const p = pop(frame, f0, fps);
        return (
          <div key={i} data-check="hook" style={{ ...DISPLAY, fontSize: size, lineHeight: 1.14, letterSpacing: "-0.02em", color: i === 1 ? color.finding : color.text, transform: enter(p), visibility: p > 0 ? "visible" : "hidden" }}>
            {t}
          </div>
        );
      })}
    </div>
  );
};
