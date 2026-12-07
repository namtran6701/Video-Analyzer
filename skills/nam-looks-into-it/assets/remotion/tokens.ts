// Channel skin for Nam Looks Into It. Keep the roles; tune values per the style guide.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// nam-design-principle roles, light mode. Color is for meaning: chart-1 for the finding, status colors for status only.
export const color = {
  bg: "#f5f5f5", // canvas
  surface: "#ffffff",
  text: "#1d1d1d", // label
  secondary: "#6e6e6e", // secondary-label
  separator: "#dedede",
  separatorStrong: "#c7c7c7", // dashed rules, empty slots
  bubble: "#e9e9eb", // message bubbles (the other side of a conversation)
  fill: "#f1f1f1",
  finding: "#2b6cb0", // chart-1: the answer, key bar, new value
  context: "#8a8a8a", // chart-muted: everything compared against the finding
  alert: "#d92d20", // destructive: status only (a failure, a no)
  success: "#16a34a",
  boundary: "#63a4e8", // city outline on satellite imagery (chart-1, dark variant)
  onImage: "#f5f5f5", // text set directly on aerials and photos
  shadow: "0 1px 2px rgba(0,0,0,.06), 0 8px 24px rgba(0,0,0,.08)", // the one card shadow
} as const;

export const radius = { control: 12, card: 24 } as const;

export const font = {
  display: "'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif", // titles, numbers (600)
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
