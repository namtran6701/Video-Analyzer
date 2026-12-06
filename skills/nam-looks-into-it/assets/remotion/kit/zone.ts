// Where content may go in a 9:16 frame. Every kit layout fits itself inside zone(); framecheck.mjs checks the same numbers.
import { captionBand } from "../lib/captions";
import { layout } from "../tokens";

export type Box = { x: number; y: number; w: number; h: number };

export const LEFT = 0.05; // left margin, fraction of width

// The content zone: inside the platform safe area, and above the caption band when captions play under the shot.
export const zone = (width: number, height: number, captions = true): Box => {
  const x = Math.round(width * LEFT);
  const y = Math.round(height * layout.safeTop);
  const right = Math.round(width * (1 - layout.safeRight));
  const bottom = captions ? Math.round(captionBand(width, height).top) - 24 : Math.round(height * (1 - layout.safeBottom));
  return { x, y, w: right - x, h: bottom - y };
};

// Split a box top to bottom by fractions that sum to 1, with a gap between parts.
export const rows = (b: Box, parts: number[], gap = 32): Box[] => {
  const free = b.h - gap * (parts.length - 1);
  let y = b.y;
  return parts.map((p) => {
    const r = { x: b.x, y, w: b.w, h: Math.round(free * p) };
    y += r.h + gap;
    return r;
  });
};

// Smallest readable sizes at 1080x1920, in px. Source tags and captions follow their own tokens.
export const MIN = { text: 34, label: 46, recordLine: 44 } as const;
