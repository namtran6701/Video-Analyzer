// Show-don't-tell visuals (style guide, Show, don't tell): a counted group, a filling grid, a wait, and money
// converted into familiar things. Each sits on the canvas or the studio void, lands its reveal on a frame from
// wordStart(), and requires `note` (place, period and units), so none ships without its context line.
import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { color, radius } from "../tokens";
import { filmType, settle } from "./film";
import { Icon, type IconName } from "./icons";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const need = (what: string, note: string) => {
  if (!note?.trim()) throw new Error(`${what}: note (place, period, units) is required`);
};

const Note = ({ text }: { text: string }) => <div style={{ ...filmType(34, "setup", 500), marginTop: 32 }}>{text}</div>;

// C28 Counted group, for odds and shares ("1 in 15"): the group appears in a quick stagger from `at`, then the lit
// members switch to `finding` and lift slightly on `litAt`. `lit` is a count (first n) or explicit indices.
export const IconArray = ({ total, lit, icon = "person", at, litAt, cols, width = 900, note }: {
  total: number; lit: number | number[]; icon?: IconName; at: number; litAt: number; cols?: number; width?: number; note: string;
}) => {
  need("IconArray", note);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = cols ?? Math.min(total, Math.ceil(Math.sqrt(total * 1.6)));
  const gap = 18;
  const size = Math.floor((width - gap * (c - 1)) / c);
  const isLit = new Set(typeof lit === "number" ? Array.from({ length: lit }, (_, i) => i) : lit);
  const on = settle(frame, litAt, fps, "snappy");
  return (
    <div style={{ width }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${c}, ${size}px)`, gap }}>
        {Array.from({ length: total }, (_, i) => {
          const p = settle(frame, at + Math.round((i / total) * 12), fps, "snappy");
          const hot = isLit.has(i);
          return (
            <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 12 - (hot ? on * size * 0.06 : 0)}px)` }}>
              <Icon name={icon} size={size} color={hot && on > 0.5 ? color.finding : color.context} />
            </div>
          );
        })}
      </div>
      <Note text={note} />
    </div>
  );
};

// C29 Filling grid, for scale ("406 spots"): `total` cells drawn as faint outlines, filled in reading order by
// segments. Each segment finishes filling on its `at` (the fill starts up to `fill` frames earlier). Put a familiar
// object in `beside` to give the grid a size people already know.
export const UnitGrid = ({ total, segments, cols = 20, width = 900, fill = 24, beside, note }: {
  total: number; segments: { count: number; at: number; finding?: boolean }[]; cols?: number; width?: number; fill?: number; beside?: ReactNode; note: string;
}) => {
  need("UnitGrid", note);
  const frame = useCurrentFrame();
  const cell = width / cols;
  const pad = Math.max(1.5, cell * 0.14);
  const rowsN = Math.ceil(total / cols);
  let start = 0;
  const tone: (string | null)[] = new Array(total).fill(null);
  for (const s of segments) {
    const n = Math.round(s.count * interpolate(frame, [s.at - fill, s.at], [0, 1], clamp));
    for (let i = start; i < Math.min(total, start + n); i++) tone[i] = s.finding ? color.finding : color.context;
    start += s.count;
  }
  return (
    <div style={{ width }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 32 }}>
        <svg width={width} height={rowsN * cell} style={{ display: "block", flexShrink: 0 }}>
          {Array.from({ length: total }, (_, i) => (
            <rect
              key={i}
              x={(i % cols) * cell + pad / 2}
              y={Math.floor(i / cols) * cell + pad / 2}
              width={cell - pad}
              height={cell - pad}
              rx={2}
              fill={tone[i] ?? "none"}
              stroke={tone[i] ? "none" : color.faint}
              strokeWidth={1.5}
            />
          ))}
        </svg>
        {beside}
      </div>
      <Note text={note} />
    </div>
  );
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY = 86_400_000;

// C30 Wait, for a documented wait or deadline. Calendar: a calendar page flips from `from` to `to` (ISO dates),
// accelerating then braking, and lands with the day count on `land`. Clock: the hand runs `hours` turns of the
// minute hand and stops on `land`. `label` is the unit line under the count ("days waiting").
export const Wait = ({ mode = "calendar", from, to, hours, at, land, label, note }: {
  mode?: "calendar" | "clock"; from?: string; to?: string; hours?: number; at: number; land: number; label: string; note: string;
}) => {
  need("Wait", note);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = ease(interpolate(frame, [at, land], [0, 1], clamp));
  const done = settle(frame, land, fps, "snappy");
  let prop: ReactNode;
  let total: number;
  if (mode === "calendar") {
    if (!from || !to) throw new Error("Wait: calendar needs from and to");
    const a = Date.parse(from);
    total = Math.round((Date.parse(to) - a) / DAY);
    const d = new Date(a + Math.round(total * p) * DAY);
    prop = (
      <div style={{ width: 360, borderRadius: radius.card, background: color.surface, boxShadow: color.shadow, overflow: "hidden" }}>
        <div style={{ ...filmType(44, "point", 600), color: color.surface, background: color.text, textAlign: "center", padding: "18px 0" }}>
          {MONTHS[d.getUTCMonth()]} {d.getUTCFullYear()}
        </div>
        <div style={{ ...filmType(180), textAlign: "center", padding: "26px 0 34px" }}>{d.getUTCDate()}</div>
      </div>
    );
  } else {
    if (!hours) throw new Error("Wait: clock needs hours");
    total = hours;
    const turns = hours * p;
    const R = 170;
    prop = (
      <svg width={R * 2 + 12} height={R * 2 + 12} viewBox={`${-R - 6} ${-R - 6} ${R * 2 + 12} ${R * 2 + 12}`} style={{ display: "block" }}>
        <circle r={R} fill={color.surface} stroke={color.faint} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} y1={-R + 14} x2={0} y2={-R + 34} stroke={color.context} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={0} x2={0} y2={-R * 0.55} stroke={color.text} strokeWidth={10} strokeLinecap="round" transform={`rotate(${turns * 30})`} />
        <line x1={0} y1={0} x2={0} y2={-R * 0.8} stroke={done > 0.5 ? color.finding : color.text} strokeWidth={6} strokeLinecap="round" transform={`rotate(${turns * 360})`} />
        <circle r={12} fill={color.text} />
      </svg>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {prop}
      <div style={{ ...filmType(120, done > 0.5 ? "finding" : "point"), marginTop: 48, transform: `scale(${1.06 - 0.06 * done})` }}>
        {Math.round(total * p).toLocaleString("en-US")}
      </div>
      <div style={filmType(44, "setup", 500)}>{label}</div>
      <Note text={note} />
    </div>
  );
};

// C31 Money in perspective: an amount turned into a row of familiar things (grocery bags, tanks of gas, rent months).
// Icons land one after another between `at` and `land`; a fractional `count` ends on a partly drawn icon.
// `each` names one unit with its verified price ("1 bag = $85"), so the conversion is checkable on screen.
export const Equivalent = ({ count, icon, at, land, each, cols = 6, width = 900, note }: {
  count: number; icon: IconName; at: number; land: number; each: string; cols?: number; width?: number; note: string;
}) => {
  need("Equivalent", note);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gap = 24;
  const size = Math.floor((width - gap * (cols - 1)) / cols);
  const shown = count * interpolate(frame, [at, land], [0, 1], clamp);
  const done = settle(frame, land, fps, "snappy");
  return (
    <div style={{ width }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap }}>
        {Array.from({ length: Math.ceil(count) }, (_, i) => {
          const part = Math.min(1, Math.max(0, shown - i));
          const whole = Math.min(1, count - i);
          return (
            <div key={i} style={{ position: "relative", width: size, height: size, opacity: part > 0 ? 1 : 0 }}>
              <Icon name={icon} size={size} color={color.faint} style={{ position: "absolute", clipPath: `inset(0 ${(1 - whole) * 100}% 0 0)` }} />
              <Icon name={icon} size={size} color={done > 0.5 ? color.finding : color.text} style={{ position: "absolute", clipPath: `inset(0 ${(1 - Math.min(part, whole)) * 100}% 0 0)`, transform: `translateY(${(1 - Math.min(1, part * 2)) * 10}px)` }} />
            </div>
          );
        })}
      </div>
      <div style={{ ...filmType(44, "setup", 500), marginTop: 36 }}>{each}</div>
      <Note text={note} />
    </div>
  );
};

// Depth for built props (C17): a soft contact shadow on the floor and a drop that settles on `at`, so a switch,
// receipt or phone reads as an object sitting in the space. Props only: type on the canvas stays flat.
export const Grounded = ({ children, at, width, drop = 40 }: { children: ReactNode; at: number; width: number; drop?: number }) => {
  const frame = useCurrentFrame();
  const p = settle(frame, at, useVideoConfig().fps);
  return (
    <div style={{ position: "relative", width }}>
      <div
        style={{
          position: "absolute",
          left: width * (0.12 - 0.04 * p),
          right: width * (0.12 - 0.04 * p),
          bottom: -width * 0.05,
          height: width * 0.08,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,.2), rgba(0,0,0,0))",
          filter: "blur(10px)",
          opacity: 0.4 + 0.6 * p,
        }}
      />
      <div style={{ position: "relative", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -drop}px)`, filter: "drop-shadow(0 18px 24px rgba(0,0,0,.1))" }}>{children}</div>
    </div>
  );
};
