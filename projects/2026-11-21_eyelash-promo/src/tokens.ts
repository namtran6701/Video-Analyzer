export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL = 370; // 295 film + 75-frame end card (2.5 s to read it)

export const color = {
  ivory: "#F7F2EA",
  champagne: "#C9AE82",
  line: "#FFFFFC",
  path: "#1F7BFF",
  chrome: "#2C2C2C",
  ruler: "#ECECEC",
  paper: "#FBF8F3",
  charcoal: "#2B2724",
};

// Centered 3:4 photo panel in 1080x1920 px (reference: x 36-684, y 207-1069 at 720w).
// Panel art is authored at 972x1296, so 1 unit = 1 px at 1080w.
export const PANEL = { x: 54, y: 312, w: 972, h: 1296 };

// Cuts sit on the song's own beats (140.1 BPM, not stretched), with the track started at 0:38 so it can be
// lined up by hand in Instagram's music picker. The bass drops out on frame 92 and returns on the reveal.
// Act 1: three editor close-ups on p1, then act 2: six photos, one every 2 beats.
export const REVEAL = 143;
export const PHOTOS = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
export const PHOTO_CUTS = [143, 168, 194, 219, 244, 270]; // first frame of each photo
export const END_CARD = 295;

// Copy from Amber's pinned booking post; the handle also rides every frame before the end card.
export const BRAND = {
  lines: ["BOOK YOUR LASHES", "WITH AMBER"],
  handle: "@amberlashes.nc",
  studio: "Magic Lash Studio · Winston-Salem, NC",
};

// Each close-up peels the grid line off its track along the lash tips, from x0 to x1 (panel units)
// over the drag frames.
export const EDITOR = {
  zoom: 1.9,
  shots: [
    { from: 0, to: 53, drag: [0, 47], x0: 70, x1: 330 },
    { from: 53, to: 92, drag: [53, 88], x0: 330, x1: 560 },
    { from: 92, to: 143, drag: [92, 125], x0: 560, x1: 870 },
  ],
  // Final click: the path is committed and the editor overlay fades, leaving the clean line before the drop.
  commit: 129,
};
