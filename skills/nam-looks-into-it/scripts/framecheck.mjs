#!/usr/bin/env node
// Layout lint for an episode. Run from the episode folder, with <CheckProbe /> rendered once in Main:
//   node ~/.claude/skills/nam-looks-into-it/scripts/framecheck.mjs [--every 15] [--frames 0,45,90] [--from 0] [--to N] [--stills out/review/check]
// Frame 0 is the thumbnail (its own rules), so sampling skips it unless --frames or --from says otherwise.
// Renders the chosen frames with inputProps { framecheck: true }, reads what the browser laid out, and reports
// safe-zone and caption-band intrusions, overflowing or overlapping text, small type, unreadable or clipped record crops,
// empty halves of the frame, text-heavy frames, and a missing hook claim in the first 2s. Exits 1 if anything fails.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]?.startsWith("--") ? true : all[i + 1] ?? true]] : acc), []),
);
const req = createRequire(path.join(process.cwd(), "package.json"));
const load = async (m) => import(req.resolve(m));
const { bundle } = await load("@remotion/bundler");
const { openBrowser, selectComposition, renderStill } = await load("@remotion/renderer");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; // see remotion.config.ts
const id = args.comp ?? "Main";
const inputProps = { framecheck: true };

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable: CHROME, chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id, inputProps, puppeteerInstance: browser, browserExecutable: CHROME });
const { width: W, height: H, fps, durationInFrames: N } = composition;

// Mirrors tokens.layout, captionBand() and kit/zone.ts.
const SAFE = { top: H * 0.1, right: W * 0.88, bottom: H * 0.8 };
const ZONE = { x: W * 0.05, y: H * 0.1, w: W * 0.83, h: H * 0.62 - 24 - H * 0.1 };
const MIN = { text: 34, hook: 56, recordLine: 44 };

const frames = args.frames
  ? String(args.frames).split(",").map(Number)
  : Array.from({ length: N }, (_, i) => i).filter((i) => i >= +(args.from ?? 1) && i <= +(args.to ?? N - 1) && i % +(args.every ?? 15) === 0);
if (args.stills) mkdirSync(args.stills, { recursive: true });

const results = [];
for (const frame of frames) {
  let got = null;
  await renderStill({
    composition,
    serveUrl,
    frame,
    inputProps,
    puppeteerInstance: browser,
    output: args.stills ? path.join(args.stills, `f${String(frame).padStart(5, "0")}.png`) : null,
    onBrowserLog: (log) => {
      if (log.text.startsWith("FRAMECHECK")) got = JSON.parse(log.text.slice(10));
    },
  });
  if (!got) throw new Error(`frame ${frame}: no FRAMECHECK log. Is <CheckProbe /> rendered in ${id}?`);
  results.push(got);
  process.stdout.write(`\rchecked ${results.length}/${frames.length}`);
}
await browser.close({ silent: true });
process.stdout.write("\n");

const area = ([, , w, h]) => w * h;
const inter = (a, b) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
const contains = (a, b) => b[0] >= a[0] - 1 && b[1] >= a[1] - 1 && b[0] + b[2] <= a[0] + a[2] + 1 && b[1] + b[3] <= a[1] + a[3] + 1;

const issues = []; // { frame, level, rule, what }
const add = (frame, level, rule, what) => issues.push({ frame, level, rule, what });

for (const { frame, items } of results) {
  const placed = items.filter((it) => ["text", "hook", "crop"].includes(it.kind));
  const name = (it) => (it.kind === "crop" ? `crop ${it.text}` : `"${it.text}"`);
  for (const it of placed) {
    const [x, y, w, h] = it.r;
    if (x + w > SAFE.right + 2) add(frame, "fail", "right 12% zone", name(it));
    if (y < SAFE.top - 2) add(frame, "fail", "top 10% zone", name(it));
    if (y + h > SAFE.bottom + 2) add(frame, "fail", "bottom 20% zone", name(it));
    if (x < -1 || y < -1 || x + w > W + 1 || y + h > H + 1) add(frame, "fail", "off frame", name(it));
    if (it.overflow) add(frame, "fail", "text overflows its box", name(it));
    if (it.kind === "text" && it.fs < MIN.text) add(frame, "warn", `type under ${MIN.text}px`, `${name(it)} at ${it.fs}px`);
    if (it.kind === "hook" && it.fs < MIN.hook) add(frame, "warn", `hook under ${MIN.hook}px`, `${name(it)} at ${it.fs}px`);
    if (it.kind === "crop" && it.line < MIN.recordLine) add(frame, "fail", `record lines under ${MIN.recordLine}px`, `${name(it)} at ${it.line}px`);
    if (it.kind === "crop" && it.clip.length) add(frame, "fail", "crop cuts through ink", `${name(it)} (${it.clip.join(", ")} edge)`);
  }
  for (const cap of items.filter((it) => it.kind === "caption")) {
    const band = [cap.r[0] - 8, cap.r[1] - 8, cap.r[2] + 16, cap.r[3] + 16];
    for (const it of placed) if (inter(band, it.r) > 0) add(frame, "fail", "under the caption", name(it));
  }
  const texts = items.filter((it) => ["text", "hook", "tag"].includes(it.kind));
  for (let i = 0; i < texts.length; i++)
    for (let j = i + 1; j < texts.length; j++) {
      const [a, b] = [texts[i], texts[j]];
      if (contains(a.r, b.r) || contains(b.r, a.r)) continue;
      // Line boxes run past the glyphs above and below; trim 12% each side so stacked label and number don't count.
      const glyphs = ([x, y, w, h]) => [x, y + h * 0.12, w, h * 0.76];
      if (inter(glyphs(a.r), glyphs(b.r)) > 0.15 * Math.min(area(a.r), area(b.r))) add(frame, "fail", "text on text", `${name(a)} and ${name(b)}`);
    }
  // Coverage of each half of the content zone, on a 20px grid.
  const content = items.filter((it) => ["text", "hook", "crop", "content", "fill"].includes(it.kind));
  if (!content.some((it) => it.kind === "fill")) {
    const half = (y0, y1) => {
      let hit = 0, all = 0;
      for (let y = y0; y < y1; y += 20)
        for (let x = ZONE.x; x < ZONE.x + ZONE.w; x += 20) {
          all++;
          if (content.some(({ r }) => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3])) hit++;
        }
      return hit / all;
    };
    const mid = ZONE.y + ZONE.h / 2;
    const [top, bottom] = [half(ZONE.y, mid), half(mid, ZONE.y + ZONE.h)];
    if (top < 0.12) add(frame, "warn", "empty top half", `${Math.round(top * 100)}% covered`);
    if (bottom < 0.12) add(frame, "warn", "empty bottom half", `${Math.round(bottom * 100)}% covered`);
  }
  // Text-heavy frame (style guide, Show, don't tell), outside the hook, captions and source tags. Big numbers and
  // headlines (72px+) are the visual, and record crops are images, so neither counts toward the area.
  const words = items.filter((it) => it.kind === "text");
  const inked = words.filter((it) => it.fs < 72).reduce((s, it) => s + area(it.r), 0) / (ZONE.w * ZONE.h);
  const count = words.reduce((s, it) => s + (it.words ?? 0), 0);
  if (inked > 0.15) add(frame, "warn", "text-heavy frame", `small type covers ${Math.round(inked * 100)}% of the zone; show it as a visual`);
  if (count > 20) add(frame, "warn", "too many words", `${count} words on screen; one label set per shot`);
  for (const it of words) if ((it.words ?? 0) >= 10) add(frame, "warn", "sentence on screen", `${name(it)}: let the caption carry it, or make it a prop`);
}
const early = results.filter((r) => r.frame <= 2 * fps);
if (early.length && !early.some((r) => r.items.some((it) => it.kind === "hook"))) add(early[0].frame, "fail", "no hook claim by 2s", "add <Hook> lines on the hook's words");

// Fold the same issue on consecutive checked frames into one time range.
const step = frames.length > 1 ? frames[1] - frames[0] : 1;
const runs = [];
for (const is of issues.sort((a, b) => a.rule.localeCompare(b.rule) || a.what.localeCompare(b.what) || a.frame - b.frame)) {
  const last = runs[runs.length - 1];
  if (last && last.rule === is.rule && last.what === is.what && is.frame - last.to <= step) last.to = is.frame;
  else runs.push({ ...is, from: is.frame, to: is.frame });
}
runs.sort((a, b) => a.from - b.from);
const t = (f) => (f / fps).toFixed(1);
for (const r of runs) console.log(`${r.level === "fail" ? "FAIL" : "warn"}  ${t(r.from)}-${t(r.to)}s  ${r.rule}: ${r.what}`);
const fails = runs.filter((r) => r.level === "fail").length;
console.log(`\n${frames.length} frames, ${fails} failing, ${runs.length - fails} warnings`);
mkdirSync("out/review", { recursive: true });
writeFileSync("out/review/framecheck.json", JSON.stringify({ frames, runs, results }, null, 1));
process.exit(fails ? 1 : 0);
