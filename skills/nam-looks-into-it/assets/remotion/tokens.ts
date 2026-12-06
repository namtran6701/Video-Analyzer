// Channel skin for Nam Looks Into It. Keep the roles; tune values per the style guide.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const WPM = 175;
export const wordsToSeconds = (words: number) => (words * 60) / WPM;

export const color = {
  bg: "#0d1117",
  text: "#f5f5f0",
  finding: "#ffb627", // the answer: key bar, hotspot, new value, highlight
  context: "#6b7480", // everything compared against the finding
  alert: "#ff5a4e", // the problem itself, red boxes on records
  boundary: "#7ce0ff", // city outline and pin on satellite imagery
  tagText: "rgba(245,245,240,.58)", // C11: a footnote, not a headline
  tagShadow: "0 1px 2px rgba(0,0,0,.6)",
  shadow: "rgba(0,0,0,.55)",
} as const;

export const font = {
  display: "'Archivo', 'Inter Tight', system-ui, sans-serif", // labels, numbers, cards (weight 800)
  ui: "'Inter', system-ui, sans-serif", // captions, source tags
} as const;

// Fractions of frame height unless noted.
export const size = {
  sourceTag: 0.0115, // ~22px at 1920; deliberately under the 36px floor (style guide, Source tags)
  placeLabel: 0.03,
  bigNumber: 0.14,
  takeaway: 0.06,
  boundaryStroke: 4, // px
} as const;

export const layout = {
  safeTop: 0.1,
  safeBottom: 0.2,
  safeRight: 0.12,
  tagX: 0.05, // source tag, from left
  tagBaseline: 0.795, // source tag baseline, from top: below the caption band, above the platform overlay
  splitVisual: 0.58, // C10 split: visual share of height
} as const;

export const motion = {
  zoomMin: 75, // C1 frames
  zoomMax: 120,
  handoffFade: 6,
  boundaryDraw: 12,
  outsideDim: 0.35,
  labelPop: 5,
  barWipe: 6,
  boxDraw: 4,
  arrowDraw: 7,
  arrowHead: 3,
  numberCount: 12,
  wipe: 18, // C5
  pushMax: 1, // locked camera: no push on records, photos or aerials
} as const;

export const channel = {
  name: "Nam Looks Into It",
  signOff: "",
} as const;
