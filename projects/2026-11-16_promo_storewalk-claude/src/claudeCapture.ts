// Real claude.ai captures (2026-11-16, dark theme) at 150% page zoom, saved by the Chrome extension at 2x.
// World units are viewport px of the zoomed page (1440 x 779); every capture holds 2 px per unit.
// Composer shots: region (220,360)-(1220,665) -> 2000x610.
// Conversation shots: region (160,30)-(1280,778) -> 2240x1496.
export const COMPOSER = { x0: 220, y0: 360, k: 2, w: 2000, h: 610 };
export const CONVO = { x0: 160, y0: 30, k: 2, w: 2240, h: 1496 };

export const HERO_PROMPT = "show me empty facings at lowe's from store walk";
// Right edge of each typed character, measured from the live DOM.
export const PROMPT_RIGHTS = [263.5, 276.8, 289.5, 307.8, 313, 332.5, 345.5, 350.6, 363.6, 383.1, 396.5, 405.7, 418.4, 423.6, 431.5, 443.5, 455.9, 461.5, 474.8, 488.7, 500.2, 505.4, 516.9, 526.1, 531.3, 536.9, 549.6, 567.5, 580.5, 585.1, 596.6, 601.7, 610.5, 619.4, 632.6, 652, 657.2, 668.1, 677.1, 690.2, 699.2, 712.2, 717.4, 735.1, 747.1, 752.6, 765.2];
export const PROMPT_LEFT = 252;
export const PROMPT_LINE = { top: 521.6, bottom: 550.1 };
// "store walk" = characters 37..46
export const MENTION = { from: 37, to: 46 };
export const SEND = { x: 1179, y: 624.4, r: 21 };
