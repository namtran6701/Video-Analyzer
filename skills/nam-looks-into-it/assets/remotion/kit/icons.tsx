// One line-icon family on a 48-unit grid, drawn in currentColor, stroke 3, round caps. Add the icons an episode needs
// in this same style (nam-design-principle, Icons): no filled/outlined mixing, no sparkles, no invented metaphors.
import type { CSSProperties, ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  person: (
    <>
      <circle cx="24" cy="15" r="7" />
      <path d="M10 42c0-8 6.3-13 14-13s14 5 14 13" />
    </>
  ),
  people: (
    <>
      <circle cx="18" cy="16" r="6" />
      <path d="M6 40c0-7 5.4-11 12-11s12 4 12 11" />
      <circle cx="33" cy="14" r="5" />
      <path d="M30 26c1-.3 2-.4 3-.4 5.5 0 10 3.6 10 10" />
    </>
  ),
  building: (
    <>
      <path d="M6 18 24 7l18 11" />
      <path d="M10 18v20M18 18v20M30 18v20M38 18v20" />
      <path d="M5 42h38" />
    </>
  ),
  document: (
    <>
      <path d="M12 5h17l9 9v29H12z" />
      <path d="M29 5v9h9M18 24h14M18 31h14" />
    </>
  ),
  calendar: (
    <>
      <rect x="7" y="10" width="34" height="31" rx="5" />
      <path d="M7 19h34M16 6v8M32 6v8" />
    </>
  ),
  home: (
    <>
      <path d="M6 22 24 8l18 14" />
      <path d="M11 18v23h26V18" />
      <path d="M20 41V29h8v12" />
    </>
  ),
  bag: (
    <>
      <path d="M9 16h30l-3 26H12z" />
      <path d="M17 20v-6a7 7 0 0 1 14 0v6" />
    </>
  ),
  fuel: (
    <>
      <rect x="8" y="6" width="22" height="36" rx="3" />
      <path d="M8 20h22M30 16l6 5v15a3 3 0 0 0 6 0V18l-5-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 13v11l7 5" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export const Icon = ({ name, size, color, stroke = 3, style }: { name: IconName; size: number; color: string; stroke?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0, overflow: "visible", ...style }}>
    {paths[name]}
  </svg>
);

// Status marks: a filled circle with a white check or cross. Pair with the status colors only (success, alert).
export const Mark = ({ yes, size, color }: { yes: boolean; size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block" }}>
    <circle cx="24" cy="24" r="22" fill={color} />
    <path d={yes ? "M14 25l7 7 13-15" : "M16 16l16 16M32 16 16 32"} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
