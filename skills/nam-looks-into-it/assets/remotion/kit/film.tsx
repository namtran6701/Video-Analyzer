// Film beats: the Apple-film look for type, numbers and one hero object on a white studio void.
// Topic-free building blocks. Records, photos and aerials keep the locked camera and pop()/enter() (layouts.tsx);
// these are for the beats that carry an idea in type or a number. Every `at` is a frame from wordStart().
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { spring, track } from "../lib/motion";
import { color, font, studio } from "../tokens";

export type Tone = "setup" | "point" | "finding";
const tones: Record<Tone, string> = { setup: color.setup, point: color.text, finding: color.finding };

// 0 before `at`, then a critically damped settle to 1 (~0.6s). No overshoot.
export const settle = (frame: number, at: number, fps: number, cfg: "heavy" | "snappy" = "heavy") =>
  frame < at ? 0 : Math.min(1, spring((frame - at) / fps, cfg));

// Film type: 700 for big sizes, tracking tightens as size grows, tabular figures.
export const filmType = (size: number, tone: Tone = "point", weight = size >= 80 ? 700 : 600): CSSProperties => ({
  fontFamily: font.display,
  fontSize: size,
  fontWeight: weight,
  color: tones[tone],
  letterSpacing: size >= 80 ? "-0.045em" : size >= 50 ? "-0.025em" : "-0.01em",
  lineHeight: size >= 80 ? 1 : 1.12,
  fontVariantNumeric: "tabular-nums",
});

// Captions over film beats: plain ink, no box. Spread into <Captions {...studioCaptions} />.
export const studioCaptions = { color: color.text, backing: "transparent" } as const;

// The void plus the slow camera: a constant push (default 3% across `span`, the shot's [first, last] frame;
// defaults to the whole sequence) and optional sideways lean keys [frame, px] to favor whichever side is talking.
// Lean must return to 0 before a reveal.
export const Studio = ({ children, push = 0.03, span, lean }: { children: ReactNode; push?: number; span?: [number, number]; lean?: [number, number][] }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [a, b] = span ?? [0, durationInFrames];
  const x = lean ? track(frame / fps, lean.map(([f, v]) => [f / fps, v] as [number, number]), "heavy") : 0;
  return (
    <AbsoluteFill style={{ background: studio }}>
      <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${1 + push * Math.min(1, Math.max(0, (frame - a) / (b - a)))})`, transformOrigin: "50% 40%" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Entrance: rises a little, comes into focus, settles from slightly large.
export const Focus = ({ at, children, style, rise = 28 }: { at: number; children: ReactNode; style?: CSSProperties; rise?: number }) => {
  const frame = useCurrentFrame();
  const p = settle(frame, at, useVideoConfig().fps);
  return (
    <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * rise}px) scale(${1.04 - 0.04 * p})`, filter: `blur(${(1 - p) * 14}px)` }}>
      {children}
    </div>
  );
};

// Two-tone headline: each line slides up out of a mask on its word. Setup lines in `setup`, the point in `point`.
export const Headline = ({ lines, size = 84, style }: { lines: { text: ReactNode; at: number; tone?: Tone }[]; size?: number; style?: CSSProperties }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={style}>
      {lines.map(({ text, at, tone = "point" }, i) => {
        const p = settle(frame, at, fps);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: size * 0.1 }}>
            <div style={{ ...filmType(size, tone), transform: `translateY(${(1 - p) * 105}%)`, filter: `blur(${(1 - p) * 8}px)` }}>{text}</div>
          </div>
        );
      })}
    </div>
  );
};

const format = (v: number, decimals: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// A number that builds: counts from `from` to `to` starting on its word, landing on the verified value.
export const Count = ({ to, at, from = 0, prefix = "", suffix = "", decimals = 0, size = 172, tone = "point" }: {
  to: number; at: number; from?: number; prefix?: string; suffix?: string; decimals?: number; size?: number; tone?: Tone;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = settle(frame, at, fps);
  return (
    <div style={{ ...filmType(size, tone), filter: `blur(${(1 - p) * 10}px)` }}>
      {prefix}{format(p >= 1 ? to : from + (to - from) * p, decimals)}{suffix}
    </div>
  );
};

// The punchline number: no count, a clean snap into focus. Pair with a music drop (scripts/film_mix.mjs).
export const Snap = ({ text, at, size = 172, tone = "finding" }: { text: ReactNode; at: number; size?: number; tone?: Tone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const p = settle(frame, at, fps, "snappy");
  return (
    <div style={{ ...filmType(size, tone), transform: `scale(${1.12 - 0.12 * p})`, filter: `blur(${(1 - p) * 18}px)`, opacity: Math.min(1, p * 1.6) }}>
      {text}
    </div>
  );
};

// The receipt under a big number: "before → after", each half on its own word. Keep it whenever a number summarizes a change.
export const Proof = ({ from, to, at, size = 38 }: { from: ReactNode; to: ReactNode; at: [number, number]; size?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ ...filmType(size, "setup", 500), minHeight: size * 1.3 }}>
      <span style={{ opacity: settle(frame, at[0], fps) }}>{from}</span>
      <span style={{ opacity: settle(frame, at[1], fps) }}>
        {" → "}
        <span style={{ color: color.text }}>{to}</span>
      </span>
    </div>
  );
};

// A hairline that grows from the middle on its word, to split two columns on the void.
export const Divider = ({ at, height = 520 }: { at: number; height?: number }) => {
  const frame = useCurrentFrame();
  const p = settle(frame, at, useVideoConfig().fps);
  return <div style={{ width: 2, height, alignSelf: "center", transform: `scaleY(${p})`, background: `linear-gradient(#0000, ${color.faint}, #0000)` }} />;
};

// One physical object lit like a product shot: a 3D tilt, a soft top highlight and a contact shadow on the floor.
// Children are the object's face (a document, a device, a sign), built per episode.
export const HeroObject = ({ children, width, height, tilt = [14, -16, 3] }: { children: ReactNode; width: number; height: number; tilt?: [number, number, number] }) => (
  <div style={{ position: "relative", width, height }}>
    <div style={{ position: "absolute", left: width * 0.07, right: width * 0.07, bottom: -height * 0.09, height: height * 0.12, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,.22), rgba(0,0,0,0))", filter: "blur(10px)" }} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 18,
        overflow: "hidden",
        background: "linear-gradient(160deg, #ffffff 0%, #f6f6f8 100%)",
        transform: `perspective(1800px) rotateX(${tilt[0]}deg) rotateY(${tilt[1]}deg) rotateZ(${tilt[2]}deg)`,
        boxShadow: "0 2px 3px rgba(0,0,0,.06), 0 30px 60px -20px rgba(0,0,0,.25), inset 0 1px 0 #fff",
      }}
    >
      {children}
    </div>
  </div>
);

// Push-through: the camera dives into a detail of the outgoing shot and the next shot comes into focus out of it.
// `origin` is the detail's position as a fraction of the frame. Outgoing scenes that move their own camera
// (HeroObject3D `dive`) pass zoom={1} so only the hand-off happens here. One or two per episode, between ideas, never into a gag.
export const PushThrough = ({ at, from, to, dur = 18, origin = [0.5, 0.5], zoom = 8 }: {
  at: number; from: ReactNode; to: ReactNode; dur?: number; origin?: [number, number]; zoom?: number;
}) => {
  const frame = useCurrentFrame();
  const e = Math.min(1, Math.max(0, (frame - at) / dur));
  const ease = e * e * e; // accelerate into the detail
  const handoff = 0.55; // the next shot starts resolving at 55% of the dive
  const inP = Math.min(1, Math.max(0, (e - handoff) / (1 - handoff)));
  const inE = 1 - Math.pow(1 - inP, 3);
  return (
    <AbsoluteFill>
      {e < 1 && (
        <AbsoluteFill style={{ transform: `scale(${Math.pow(zoom, ease)})`, transformOrigin: `${origin[0] * 100}% ${origin[1] * 100}%`, filter: `blur(${Math.max(0, ease - 0.4) * 14}px)` }}>
          {from}
        </AbsoluteFill>
      )}
      {e >= handoff && (
        <AbsoluteFill style={{ opacity: inE, transform: `scale(${1.08 - 0.08 * inE})`, filter: `blur(${(1 - inE) * 12}px)` }}>{to}</AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// Words that appear the instant they're said (hook line, a quote): each on its own wordStart() frame.
export const Words = ({ words, size = 84, style }: { words: { text: string; at: number; tone?: Tone }[]; size?: number; style?: CSSProperties }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ ...style, display: "flex", flexWrap: "wrap", columnGap: size * 0.26 }}>
      {words.map(({ text, at, tone = "point" }, i) => {
        const p = settle(frame, at, fps, "snappy");
        return (
          <span key={i} style={{ ...filmType(size, tone), display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 14}px)`, filter: `blur(${(1 - p) * 6}px)` }}>
            {text}
          </span>
        );
      })}
    </div>
  );
};

// Keynote comparison: pill bars at true relative length, the newer or bigger case in `finding`, and an optional
// multiple ("2.4x") set huge above them. `note` carries place, period and units and is required.
export const Ratio = ({ bars, multiple, note, width = 900 }: {
  bars: { label: string; value: number; display: string; at: number; finding?: boolean }[];
  multiple?: { text: string; at: number };
  note: string;
  width?: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <div style={{ width }}>
      {multiple && <div style={{ height: 190 }}><Snap text={multiple.text} at={multiple.at} size={170} /></div>}
      {bars.map((b, i) => {
        const p = settle(frame, b.at, fps);
        return (
          <div key={i} style={{ marginTop: i ? 44 : 20, opacity: Math.min(1, p * 3) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={filmType(40, "setup")}>{b.label}</span>
              <span style={filmType(56, b.finding ? "finding" : "point")}>{b.display}</span>
            </div>
            <div style={{ height: 56, marginTop: 14, borderRadius: 28, width: Math.max(56, (b.value / max) * width * p), background: b.finding ? color.finding : color.faint }} />
          </div>
        );
      })}
      <div style={{ ...filmType(32, "setup", 500), marginTop: 36 }}>{note}</div>
    </div>
  );
};

// Channel lockup: the last ~1.2s of every episode, after the resource card. Pair with the sting (film_mix --sting).
export const Lockup = ({ at, size = 112 }: { at: number; size?: number }) => (
  <AbsoluteFill style={{ background: studio, alignItems: "center", justifyContent: "center" }}>
    <Focus at={at} rise={0}>
      <div style={{ ...filmType(size), textAlign: "center" }}>
        Nam <span style={{ color: color.setup }}>looks into it.</span>
      </div>
    </Focus>
  </AbsoluteFill>
);
