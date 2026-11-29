# Toolchain

Remotion is the whole pipeline: motion-studio's 2D lane, plus `@remotion/three` for the globe in C1. Production basics (setup, determinism, sound, critique loop, delivery) follow **`motion-studio`**; transcription, music and any generated image follow **`genmedia-assets`**. This file adds what's specific here: Nam's recording drives the timeline, the map comes from public data, and every asset carries its source.

## Setup

Per motion-studio and the repo CLAUDE.md: a project in `projects/YYYY-MM-DD_news_<city-slug>/`, `npx create-video@latest` (blank), workspace install from the repo root, `npm i -E @remotion/media @remotion/three three @react-three/fiber` pinned to the project's Remotion. Copy motion-studio's `scripts/motion.ts`, `camera.ts`, `camera3d.tsx`, `kit.tsx`, `captions.tsx` and `finish.tsx` → `src/lib/`, and this skill's `tokens.ts` → `src/`. No GSAP or Blender.

## Who does what

| Need | Tool | Why |
|---|---|---|
| Voice | Nam's recording (`public/nam.mp4` or `public/vo.wav`) | The channel's voice. Never TTS, never a clone. |
| Word timings | `gemini_transcribe` with `enable_word_timestamps: true` (genmedia-assets) | Every cut and overlay keys to a word. |
| Globe and zoom imagery, city boundary | `scripts/city_zoom.mjs` | NASA Blue Marble, USGS orthoimagery, Census TIGER: public domain, no key |
| Neighborhood or project shapes, data layers | The city/county GIS or open-data portal, downloaded as GeoJSON/CSV | The same records the finding rests on |
| Evidence | Playwright screenshots at 2x, or files from Nam | Fresh, sharp, readable at phone size |
| Public photos | Agency sites, Wikimedia Commons, per the style guide's asset rules | Licensed per file |
| Stock | Getty via motion-studio `references/stock.md` | Nam picks and confirms each license |
| Illustration | genmedia-assets image generation | Last resort, tagged "Illustration" |
| Bed + SFX | motion-studio sound section, Lyria via genmedia-assets | Quiet bed, few SFX |
| Checks | ffprobe, loudness per motion-studio | 1080x1920, 30fps, -14 LUFS |

## Recording pipeline

1. Write the final script to `docs/script.txt`, one numbered line per production-sheet row, and hand Nam the recording sheet (SKILL.md step 3).
2. Audio from an on-camera take: `ffmpeg -i public/nam.mp4 -vn -ac 1 -ar 48000 public/vo.wav`. Keep `nam.mp4` for the picture.
3. Transcribe `public/vo.wav` with word timestamps. Align to the script in order, forcing timestamps to increase. Where Nam's words differ from the script, keep what Nam said and update `docs/script.txt` to match; if a differing word is a number, name, place or period, stop and flag it. Write `docs/vo_words.json`:

```json
[{ "i": 0, "row": 1, "word": "Raleigh", "start": 0.12, "end": 0.58, "stress": true }]
```

4. Mark `stress: true` on the words the sheet cuts or reveals on. Cuts land on those words' `start`.
5. Re-recording a line means re-transcribing; the edit re-times itself.

## Using word timings

```ts
import words from "../docs/vo_words.json";
import { FPS } from "./tokens";

export const wordStart = (i: number) => Math.round(words[i].start * FPS);
export const rowStart = (row: number) => wordStart(words.findIndex((w) => w.row === row));
```

Shots are `<Sequence from={wordStart(a)} durationInFrames={wordStart(b) - wordStart(a)}>`, where `b` is the next cut's word. Overlays inside a shot use `wordStart(i) - shotStart` as their frame 0.

## Map data

```bash
node ~/.claude/skills/nam-looks-into-it/scripts/city_zoom.mjs "Raleigh" NC public/map 12
```

- Looks the city up in Census TIGER (incorporated places, then census-designated places) by name and state, so use the Census name ("Winston-Salem", not "Winston Salem"). If several match, it warns and takes the first; check `manifest.name`.
- Writes `globe.jpg`, `z00.jpg…` (NASA, 6000 km down to ~200 km) and `…zNN.png` (USGS, transparent where there's no data) down to the end width in km (default 12), plus `place.geojson` and `manifest.json` with level bboxes in Web Mercator and the credit line. About 1 minute and ~55 MB; keep `public/map/` out of version control.
- USGS imagery covers the U.S. only. For a city outside it, stop at the NASA levels and say so.

Data layers: download from the portal's export or API (prefer GeoJSON), save to `data/`, and record the dataset URL, download date, filters and resulting count in `docs/sources.md`. Charts are built from the brief's verified figures, never from numbers read off a screenshot.

## Evidence capture

- Viewport 1280 x 1600 CSS px, `deviceScaleFactor: 2`, so a page fits the 9:16 frame at a readable size. Hide cookie banners and logged-in data.
- For a specific element (a table row, a paragraph, a dashboard tile), screenshot the element with 40px padding so C6 boxes can be placed from its bounding box.
- Dashboards without shareable filtered views: apply the filters from the brief, capture, and write the filters next to the file in `docs/sources.md`.

```ts
const page = await browser.newPage({ viewport: { width: 1280, height: 1600 }, deviceScaleFactor: 2 });
await page.goto(url);
await page.locator(selector).screenshot({ path: "public/evidence/r05-311-table.png" });
```

## Sources and credits

- `docs/sources.md`: one entry per source tag, with publisher, record title, release date, period, exact page/table/layer/filters, full URL and capture date. It becomes the video description.
- `docs/assets.md`: one row per image or clip with file, source URL, owner, license, credit line and rows used.

## Project layout

```
<project>/
  brief.md
  data/                # downloaded datasets, untouched
  docs/  shotlist.md  script.txt  vo_words.json  sources.md  assets.md  review_log.md
  public/
    nam.mp4  vo.wav  bed.wav  mix.wav
    map/               # city_zoom.mjs output
    evidence/          # rNN-<slug>.png, named by production-sheet row
    photos/            # public and licensed images
    stock/             # Getty comps and licensed files
  src/
    tokens.ts  words.ts  lib/
    map/               # Globe, ZoomStack, CityLock, MapLayer
    overlays/          # SourceTag, PlaceLabel, RecordCallout, Arrow, BigNumber, IllustrationTag
    charts/            # BarReveal, LineReveal, BeforeAfter
    cards/             # Takeaway
    sections/          # Hook, WhyItMatters, Records, Takeaway
    Root.tsx           # one 1080x1920 <Composition>, <Audio src={staticFile('mix.wav')} />
  out/
```

## Render and verify

Drafts at `--scale=0.5` during the critique loop. Final:

```bash
npx remotion render Main out/final.mp4 --codec=h264 --crf=18
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration -of default=nw=1 out/final.mp4
```

Expect 1080x1920 at 30fps and a duration matching Nam's take. Copy the final to `deliverables/YYYY-MM-DD_<city-slug>_9x16.mp4` per the repo CLAUDE.md.
