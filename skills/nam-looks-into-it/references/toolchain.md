# Toolchain

Use Remotion's 2D lane for the transaction and evidence, and add other lanes when the production sheet calls for them (see Studio tools). Follow **`motion-studio`** for production and **`genmedia-assets`** for transcription, music and generated images. Nam's recording drives the timeline. Log the source for each screenshot, record, and asset.

## Setup

Per motion-studio and the repo CLAUDE.md, create `projects/YYYY-MM-DD_news_<episode-slug>/` and install from the workspace root, pinning Remotion packages to the project version. Copy motion-studio's `scripts/motion.ts`, `camera.ts`, `kit.tsx`, `captions.tsx` and `finish.tsx` into `src/lib/`, and this skill's `tokens.ts` into `src/`. For a 3D lane, add the libraries the shot uses from `@remotion/three`, `three`, `@react-three/fiber`, and `@react-three/drei`. Copy `camera3d.tsx` or `film3d.tsx` only when the lane uses it. Add `gsap` and `@remotion/gsap` when the lane uses GSAP.

## Who does what

| Need | Tool | Why |
|---|---|---|
| Voice | Nam's own recording for publication (SKILL.md step 3). Default to `Algenib` for scratch tracks with `gemini_audio_tts`. | One consistent narrator across episodes. Never TTS in the final, never a clone of a real person. |
| Word timings | `gemini_transcribe` with `enable_word_timestamps: true` (genmedia-assets) | Every cut and overlay keys to a word. |
| Globe-to-city zoom, aerials, map bases | Google Earth Studio exports, Google Earth or Maps captures (motion_library C1) | Best-looking imagery; allowed in editorial video with on-screen Google attribution (style guide) |
| Fallback zoom imagery or city boundary for a map shot | `scripts/city_zoom.mjs` | NASA Blue Marble, USGS orthoimagery, Census TIGER: public domain, no key |
| Neighborhood or project shapes, data layers | The city/county GIS or open-data portal, downloaded as GeoJSON/CSV | The same records the finding rests on |
| Evidence | Playwright screenshots at 2x, or files from Nam | Fresh, sharp, readable at phone size |
| Public photos | Agency sites, Wikimedia Commons, per the style guide's asset rules | Licensed per file |
| Stock | Getty via motion-studio `references/stock.md` | Nam picks and confirms each license |
| Illustration | genmedia-assets image generation | Last resort, tagged "Illustration" |
| Bed + SFX | motion-studio sound section, Lyria via genmedia-assets | Quiet bed, few SFX |
| Checks | ffprobe, loudness per motion-studio | 1080x1920, 30fps, -14 LUFS |

## Studio tools

Reach for a tool when it makes the shot clearly better, not by default. The lane plan (motion-studio step 4, the Lane column in the production sheet) names every shot outside plain 2D with one line of why. At the start of step 5, check what's connected: Blender (`get_addon_status`), Adobe (`adobe_mandatory_init`, once per conversation; if it asks for sign-in, tell Nam to authorize it via `/mcp`), Getty, genmedia. A tool that isn't connected means the fallback, said out loud, never a stalled build.

| Tool | Lane | Use it here for | Fallback |
|---|---|---|---|
| GSAP via `@remotion/gsap` (`DrawSVGPlugin`, `MotionPathPlugin`, `SplitText`) | 2D | C2 boundary draw, C3 points staggering along a route, tracing a bus line or commute, C4 lines drawing, C9 arrows | stroke-dashoffset with `kit.tsx` |
| `motion.ts` springs | 2D | Label, pin and card pops | none needed |
| React Three Fiber | 3D real-time | C1 globe; C23 hero object and its C24 dive (`film3d.tsx`); a tilted map with data columns rising from the satellite image (counts per tract or intersection) | flat C3; flat `HeroObject` |
| Blender MCP (0 to 3 plates, built and rendered through the MCP per motion-studio `references/blender.md`) | 3D offline | A premium C1 globe (atmosphere glow, clouds, night lights); C14 terrain tilt for flooding, drainage or hills; a water level tied to a sourced flood elevation | R3F globe; C3 on flat imagery |
| Adobe `media_enhance_speech` | audio | Cleaning Nam's take (room echo, phone mic) before transcription; keep the original and compare | ffmpeg high-pass plus loudness |
| Adobe `image_remove_background` | asset | Nam cutout (C10); layering public photos for parallax | split layout |
| Adobe `image_vectorize` | asset | Icons and simple map symbols to animatable SVG. City seals and logos only with the city's permission | hand-drawn SVG |
| Adobe Stock (free only), Getty | asset | B-roll per motion-studio `references/stock.md` | public images, illustration |
| genmedia-assets | audio, asset | `gemini_transcribe` word timings, the Lyria bed, illustrations | a licensed track |

Integrity rules that override motion-studio for this channel:
- No generative expand, generative fill or AI upscaling on real photos, records or satellite imagery; they invent pixels. Reframe a horizontal real photo to 9:16 with a blurred copy of itself behind it, a crop or a split layout.
- Looks (halftone, color, grain) on illustration and b-roll only, never on a record or an evidence photo.
- 3D data (columns, water levels, terrain) comes from the sourced numbers. Show any vertical exaggeration on screen ("Elevation ×3") and tag the source.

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

Run this when the sheet calls for a city boundary or a C1 zoom. The `place.geojson` also supports the C2 outline over Earth Studio frames. Store Earth Studio output in `public/earth/` using the steps in `motion_library.md`, C1.

- Looks the city up in Census TIGER (incorporated places, then census-designated places) by name and state, so use the Census name ("Winston-Salem", not "Winston Salem"). If several match, it warns and takes the first; check `manifest.name`.
- Writes `globe.jpg`, `z00.jpg…` (NASA, 6000 km down to ~200 km) and `…zNN.png` (USGS, transparent where there's no data) down to the end width in km (default 12), plus `place.geojson` and `manifest.json` with level bboxes in Web Mercator and the credit line. About 1 minute and ~55 MB; keep `public/map/` out of version control.
- USGS imagery covers the U.S. only. For a city outside it, stop at the NASA levels and say so.

Elevation for C14 (USGS 3DEP, public domain, U.S. only): export a float GeoTIFF for the last zoom level's bbox from `manifest.json`, at the plate's resolution.

```bash
curl -A "Mozilla/5.0 (compatible; city-zoom)" -o public/map/dem.tif \
  "https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage?bbox=<minx>,<miny>,<maxx>,<maxy>&bboxSR=3857&imageSR=3857&size=1080,1920&format=tiff&pixelType=F32&interpolation=RSP_BilinearInterpolation&f=image"
```

Values are meters. Flood zones come from FEMA's National Flood Hazard Layer, logged in `docs/sources.md` like any dataset.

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
    earth/             # optional Earth Studio sequences and track.json, Google captures
    map/               # optional city_zoom.mjs output, dem.tif
    plates/            # Blender renders, <shot>/####.png
    evidence/          # rNN-<slug>.png, named by production-sheet row
    photos/            # public and licensed images
    stock/             # Getty comps and licensed files
  src/
    tokens.ts  words.ts  lib/
    kit/               # copied from the skill: zone, layouts, charts, icons, check (CheckProbe)
    map/               # optional Globe, ZoomStack, CityLock, MapLayer
    ui.tsx             # SourceTag, PlaceLabel
    Main.tsx           # the cut: shots keyed to vo_words.json; episode-only props live beside it
    Root.tsx           # one 1080x1920 <Composition>, <Audio src={staticFile('mix.wav')} />
  out/
```

## Layout kit and frame check

`src/kit/` holds the layouts. Each fits itself inside `zone()`, which is the platform safe area above the caption band (pass `captions={false}` on rows without captions). Type is sized with `fitText` from `@remotion/layout-utils`, never typed by hand, and wraps at the minimum size before it shrinks further.

| Need | Use |
|---|---|
| Quoted lines from a record | `Crops`: one scale for every crop, as large as the box allows. Set `lines` on multi-line crops |
| Something behind crops or type | `Backdrop`: a full-frame photo or aerial, dimmed (and blurred if busy), locked |
| Two things to compare | `Pair`: two stacked panels, each with a label that pops on its word |
| One number | `Hero` |
| Bar, line or before/after chart | `Bars` (`dir="h"` for long labels), `Line`, `BeforeAfter` |
| Hook claim over the opening artifact | `Hook` (white card at `hookBox`, line 2 in `finding`). Frame the artifact so the relevant price or clause stays clear of the card and captions. |
| A number that counts up to its word | `Roll` in `charts.tsx` (SVG digit strips that settle right to left, plain text once landed) |
| Naming a thing without words, a yes/no status | `Icon`, `Mark` in `icons.tsx`; add the icons an episode needs in the same 48-unit, stroke-3 line style |
| A prop that acts out a claim | Build it per episode on `CARD`, `pop`/`enter` and the role colors (style guide, Built props) |
| The story's object in real 3D, or a camera dive into it | `film3d.tsx`: `HeroObject3D face aspect at span center size turn dive`. Render the face first: a 2D composition sized like the face, `npx remotion still Face public/hero/face.png`. ThreeCanvas only draws on frame changes while rendering; the kit redraws once the texture loads |
| Handing one idea to the next, words on the voice, two amounts at true length, the closing lockup | `film.tsx`: `PushThrough`, `Words`, `Ratio`, `Lockup` |
| A film beat: headline, number, comparison or hero object on the void | `film.tsx`: `Studio` (void plus push, `span` = the shot's frames, optional `lean`), `Headline`, `Focus`, `Count`, `Snap`, `Proof`, `Divider`, `HeroObject`, `filmType()`, `studioCaptions` |
| The sound identity: music drop, ticks, hit, whoosh, sting | `node ~/.claude/skills/nam-looks-into-it/scripts/film_mix.mjs --vo public/vo.wav --music public/music.wav --out public/mix.wav --drop a,b --hit b --tick t1,t2 --whoosh t --sting t` (seconds; `b` is the punchline word's start; `--vo none` for a section without narration). Files in `public/sfx/` (tick, hit, whoosh, sting) replace the built-in synths |

`scripts/framecheck.mjs` renders frames with `inputProps { framecheck: true }`. `<CheckProbe />` then measures what the browser laid out, and the script reports problems by time range. It takes ~30s for 70 frames, and it skips frame 0 (the thumbnail) unless asked.

```bash
node ~/.claude/skills/nam-looks-into-it/scripts/framecheck.mjs --every 15
```

FAIL: text or crops in the right 12%, top 10% or bottom 20%, or under the caption; text overflowing its box or on other text; record lines under 44px; a crop edge cutting through ink (it names the crop rect: widen or move that edge); no `Hook` line by 2s. warn: type under 34px, and a half of the zone less than 12% covered (empty halves). The full measurements are written to `out/review/framecheck.json`; `--stills <dir>` also saves the PNGs.

## Known gotchas

- **Word references:** `at(row, word)` matches the transcript token, punctuation included ("seven," not "7"). Before any render, run a quick script that resolves every `at()` call in `src/` against `vo_words.json`; a missing word otherwise crashes the render minutes in.
- **genmedia paths** (TTS `output_directory`, transcribe input, Lyria `local_path`) must be relative to the folder Claude Code was launched in; `..` and absolute paths are rejected.
- **Lyria:** `lyria.py` needs `GEMINI_API_KEY` in the environment or the project `.env`; without it you fall back to the MCP's `lyria-3-pro-preview`. To lengthen a take, splice two parts with a 3s crossfade so it keeps its natural ending.
- **Voice library quota.** Pass the prebuilt voice name `Algenib` directly. No Extended Voice Library lookup is needed.
- **`interpolate` ranges** must be strictly increasing: a zero-length animation (e.g. a zoom with `end={0}`) throws. Use at least 1 frame.
- **Shot boundaries:** when one row is split into sub-shots, set `fromF`/`toF` so they meet exactly, or a black frame shows between them. Check stills at every cut.
- **Scaled-down props:** an SVG scene drawn for a full panel clips in a small one; scale its contents instead of cropping.
- **Scratch renders:** a test folder needs its own `package.json` and `remotion.config.ts`, or Remotion treats the repo root as the project, skips the system-Chrome config and downloads its headless shell (140 MB).
- **Module-level JSX** (like the icon path table in `icons.tsx`) needs the project's own tsconfig/package root to compile; it fails with "React is not defined" in a folder without one.
- **Framecheck and SVG:** text inside SVG and elements with `visibility: hidden` are skipped, so animate rolling digits and other transient text in SVG and switch to plain text once settled.

## Render and verify

Drafts at `--scale=0.5` during the critique loop. Final:

```bash
npx remotion render Main out/final.mp4 --codec=h264 --crf=16 --color-space=bt709
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration -of default=nw=1 out/final.mp4
```

Expect 1080x1920 at 30fps and a duration matching the narration. Copy the final to `deliverables/YYYY-MM-DD_<episode-slug>_9x16.mp4` per the repo CLAUDE.md.
