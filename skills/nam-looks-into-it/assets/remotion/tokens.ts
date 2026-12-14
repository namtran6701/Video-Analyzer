// Channel skin for Nam Looks Into It. Keep the roles; tune values per the style guide.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// nam-design-principle roles, light mode. Color is for meaning: chart-1 for the finding, status colors for status only.
export const color = {
  bg: "#f5f5f5", // canvas
  surface: "#ffffff",
  text: "#1d1d1f", // label, and the point of a two-tone line
  setup: "#86868b", // the setup half of a two-tone line, big type only (film.tsx)
  faint: "#d2d2d7", // unlit icons, dividers on the studio void
  secondary: "#6e6e6e", // secondary-label
  separator: "#dedede",
  separatorStrong: "#c7c7c7", // dashed rules, empty slots
  bubble: "#e9e9eb", // message bubbles (the other side of a conversation)
  fill: "#f1f1f1",
  finding: "#0071e3", // chart-1: the answer, key bar, new value. The one accent
  context: "#8a8a8a", // chart-muted: everything compared against the finding
  alert: "#d92d20", // destructive: status only (a failure, a no)
  success: "#16a34a",
  boundary: "#63a4e8", // city outline on satellite imagery (chart-1, dark variant)
  onImage: "#f5f5f5", // text set directly on aerials and photos
  shadow: "0 1px 2px rgba(0,0,0,.06), 0 8px 24px rgba(0,0,0,.08)", // the one card shadow
} as const;

// The studio void behind film beats: soft overhead light falling off to the floor. The only gradient in the look.
export const studio = "radial-gradient(120% 70% at 50% 34%, #ffffff 0%, #fbfbfd 45%, #ececf0 100%)";

// Channel grade for own B-roll and licensed photos so they sit with the studio void: a touch lifted, softer, less saturated.
// CSS filter; for <OffthreadVideo> pass it in style. Never on records, screenshots or Google imagery.
export const grade = "saturate(0.9) contrast(0.95) brightness(1.04)";

export const radius = { control: 12, card: 24 } as const;

export const font = {
  display: "'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif", // titles (600); film headlines and big numbers (700)
  ui: "'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif", // body, captions, source tags
} as const;

// Fractions of frame height unless noted.
export const size = {
  sourceTag: 0.0115, // ~22px at 1920; deliberately under the 36px floor (style guide, Source tags)
  placeLabel: 0.03,
} as const;

export const layout = {
  safeTop: 0.1,
  safeBottom: 0.2,
  safeRight: 0.12,
} as const;

export const motion = {
  boundaryDraw: 12, // C2 frames
  barWipe: 6,
  boxDraw: 4,
} as const;
