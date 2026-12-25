# Motion Library

Reusable moves, each a Remotion component built once per project. Frame counts at 30fps. Everything keys to a spoken word: `wordStart(i)` from `docs/vo_words.json` (see `toolchain.md`), so a move's frame 0 is the start of its word. Entrances use `pop()` + `enter()` from `kit/layouts.tsx` (ease-out cubic, 0.4s, no overshoot), per nam-design-principle Motion. The camera is locked on every record, photo and aerial (style guide, Locked camera); only C1, C14 and C15 move it, with the `cubic` ease (no overshoot). Film beats (C19–C23, `kit/film.tsx`) are for the episode's one number shot and sit on the studio void with the slow `Studio` push and focus-in entrances (style guide, Film beats). Cards use the one `CARD` style; props come from `kit/props.tsx`, icons from `kit/icons.tsx`. Nothing animates out.

| # | Move | Used in |
|---|---|---|
| C1 | Globe-to-city zoom | Optional, when city geography explains the evidence |
| C2 | City lock (boundary, pin, name) | End of C1; reusable for a neighborhood or street |
| C3 | Map layer reveal | Hero visual: where it happens |
| C4 | Chart reveal | Hero visual: how much, compared to what |
| C5 | Before-and-after wipe | Hero visual: what changed |
| C6 | Record callout | Evidence for every fact |
| C7 | Big number | The key figure |
| C8 | Place label | Streets, neighborhoods, agencies, people |
| C9 | Arrow | Pointing at a place or from cause to effect |
| C10 | Character scene | After the opening, for beats no photo or record can show, and two-character scenes |
| C11 | Source tag | Every sourced shot |
| C12 | Resource card | Takeaway: verified next steps to save |
| C13 | Illustration tag | Every generated image |
| C14 | Terrain tilt | Flooding, drainage, hills, anything where elevation is the point |
| C15 | Snap punch-in | The damning number or line on a record |
| C16 | Gag cutaway | Punchline after an ironic fact or a botched response |
| C17 | Built prop | Acting out a claim: a program switching off, a vote flipping, a deadline circled, a price question |
| C18 | Callback | The ending answers the opening gag on screen |
| C19 | Film headline | Any idea that fits in two short lines |
| C20 | Count-up | A figure the narration builds toward |
| C21 | Punchline snap | The episode's one key number, after the music drop |
| C22 | Column compare | Two cases side by side, over a photo or page unless it is the one void shot |
| C23 | Hero object | Only for a thing that cannot be photographed; never lit like a product |
| C24 | Push-through | Handing one idea to the next through a shared detail |
| C25 | Spoken words | The hook line or a quote, word by word on the voice |
| C26 | Keynote ratio | Two amounts compared at true length, with the multiple |
| C27 | Lockup | Retired; only if Nam asks |
| C28 | Counted group | Odds and shares: "1 in 15" |
| C29 | Filling grid | Scale: "406 spots", "1,200 applicants" |
| C30 | Wait | A documented wait or deadline |
| C31 | Money in perspective | An amount as familiar things: months of groceries, tanks of gas |

## Specs

### C1 Globe-to-city zoom
Use this move when viewers need to see the city to understand the finding. Never the opening shot as a city introduction; the hook comes first (`viral_formats.md`). **First choice for C1: Google Earth Studio plate.** Allow 2.5 to 4s, landing as the city's name is spoken.
1. In Earth Studio (Chrome, Nam's registered account), start from the "Zoom To" quick start on the city, 1080x1920, 30fps. Keyframe a single move from the globe (~10,000 km altitude) to the city, ending **top-down (tilt 0°, heading 0°)** at an altitude that frames the whole city with ~10% margin. Ease in and out; no spin past 90°.
2. Add 3D track points at the city centroid and at two opposite corners of the city's bounding box. Export the image sequence (JPEG, attribution overlay on) to `public/earth/c1/####.jpg` plus the 3D tracking data (JSON) to `public/earth/c1/track.json`. Save the `.esp` project to `docs/` so it re-renders the same.
3. Play the sequence with `<Img>` per frame (or a lossless MP4 via `<OffthreadVideo>`). Hold the last frame still while C2 plays (no push).
4. C2 alignment: project `place.geojson` (Census TIGER, written by `city_zoom.mjs`) into the last frame using the exported track points: fit scale and offset from the two corner points, check the centroid lands within 4px, and check one still before building the rest.
5. C11 tag: the imagery's own credit line, Google-attribution style (style guide), plus "; U.S. Census boundary".

**Fallback (ads or sponsored posts, no Earth Studio access, city outside Google's coverage): NASA/USGS stack.** Data from `scripts/city_zoom.mjs` in `public/map/`: `globe.jpg`, `z00…zNN` (each a 9:16 frame centered on the city, half the width of the one before), `place.geojson`, `manifest.json`. 2.5 to 4s total, usually under the hook line, landing as the city's name is spoken.

1. **Globe (0 to ~40%).** `<ThreeCanvas>` with a sphere textured by `globe.jpg` on `bg`. Three's default `SphereGeometry` UVs put longitude -90° facing the camera, so face the city with `mesh.rotation.set(lat°, -(lon° + 90°), 0)` in radians (default XYZ order applies the Y turn first). Start with the globe at ~70% of frame width, rotated ~25° west of the city, and turn plus dolly in with `cameraAt3d` until the city region fills the frame. Check one still that the city sits at the center.
2. **Handoff.** When the globe's visible width matches `levels[0].widthMeters`, cross-fade 6 frames into the flat stack. Only cross-fade in the video.
3. **Flat zoom (~40 to 100%).** Interpolate the view width `w` in log space from `levels[0].widthMeters` to the last level's width with the `cubic` ease. Each frame, find the coarsest level `k` with `widthMeters ≥ w` (it covers the frame) and draw it scaled by `levels[k].widthMeters / w` around the frame center. Draw level `k+1` on top at its own scale (it covers the center; transparent PNG holes show `k` underneath), its opacity ramping 0 → 1 as `w` falls from `2 × levels[k+1].widthMeters` to `levels[k+1].widthMeters`. All levels share the center, so they line up with no offsets.
4. Hold the final level still while C2 plays (no push). C11 tag: "Source: NASA, USGS imagery; U.S. Census boundary".

Premium option: render the globe phase as a Blender plate (atmosphere glow, cloud layer, night lights) through the Blender MCP per motion-studio `references/blender.md`, framed so its last frame matches `levels[0]`; the flat zoom stays in Remotion.

Coastal cities: USGS ends in blocky steps over open water. Check the coast in stills; if the steps show, tint the ocean area or end the zoom tighter.

### C2 City lock
- Project `place.geojson` into the frame: for Web Mercator `(X, Y)`, `px = (X - cx) / w × W + W/2`, `py = (cy - Y) / w × W + H/2`, with `(cx, cy)` from `manifest.center3857` and `w` the current view width. Convert lon/lat to Mercator with `X = R·lon`, `Y = R·ln(tan(π/4 + lat/2))`, R = 6378137.
- The outline draws as an SVG stroke reveal over 12 frames in `boundary`, 4px, with a soft dark outer stroke so it reads on any imagery. The area outside dims over the same frames: 35% on NASA/USGS, at most 25% on Google imagery (style guide).
- Pin at the centroid pops in with `pop()`; C8 label with the city name and state on the name's word.
- Reuse for a neighborhood, corridor or intersection with its own GeoJSON (from the city's GIS portal, logged in sources).

### C3 Map layer reveal
- Base: the last C1 frame, a top-down Earth Studio still or Google Maps standard view of the area (Google attribution rules apply, dim at most 25%), or on the fallback a USGS level dimmed 40%.
- Data from the downloaded dataset (GeoJSON or CSV with lat/lon), filtered exactly as `docs/sources.md` says. Points draw in time order over 1.5 to 3s (seeded jitter only for overlapping points), with a running count in C7 style ticking to the verified total on its word.
- The finding (a cluster, a corridor, a tract) gets a `finding` ring or fill plus a C8 label on its word; everything else stays `context`.
- Legend only if two layers; otherwise label directly. C11 tag names the dataset and period.

### C4 Chart reveal
- Bars or a line on the `bg` canvas (no card), from `kit/charts.tsx`, built from the verified figures in the brief, never eyeballed from a screenshot.
- Axes and context bars appear first (8 frames), then values grow in order; the finding bar or point lands last, in `finding`, on its spoken word, with its value labeled directly.
- For a change between two values, prefer a stacked reveal: the new bar grows to the old value in `context`, holds, then the difference extends in `finding` over the last ~18 frames before its word while the value label counts up and stops exactly on the verified number; the delta pops after.
- Title states the subject in sentence case; place, units and period in the `secondary` sub line. C11 tag names the source table.
- Holds 4 to 8s; an empty slot for the new value is fine while the narration sets up the measure. nam-design-principle `data.md` (Charts in video) applies where this file is silent.

### C5 Before-and-after wipe
- Two dated images of the same view (two years of imagery, a project photo before and after, two versions of a record). Same framing; align them by eye on a still before building.
- A vertical divider wipes left → right over 18 frames starting on the "now" word; dates sit in C8 labels on each side. Each side keeps its own C11 tag if the sources differ.

### C6 Record callout
- Records are evidence flashes, not the storytelling layer: show the line that proves the claim, then cut to a prop or chart that shows the idea.
- Crop to the quoted lines at whole-word boundaries (`Crops` in `kit/layouts.tsx`; use `pdftotext -bbox` for exact word boxes) so the quote reads at about 2.5% of frame height, on a white `surface` card (radius 16, hairline border, the card shadow). Keep the record recognizable with its heading crop above; never let a figure the narration hasn't reached be legible.
- Each crop rises in with `enter(pop())` on its word. Marks are a 6px `finding` underline wiping in under the phrase; boxes are a 5px rounded (rx 8) `finding` stroke around the exact number. No highlighter washes.
- Center the cluster in the zone; one scale for the header and the line under it. Always with C11.

### C7 Big number
- In a film beat, use C20 or C21 instead. Elsewhere: the figure in `finding`, 600 weight, ~10–14% of frame height, with a short `secondary` label naming what, place and period. It can sit on the canvas or in one `CARD`. It rolls in with `Roll` (charts.tsx) and settles exactly on its spoken word. A small supporting graphic (icons, a bar) is fine if it doesn't imply a ratio the label doesn't state. No glow, no eyebrow.

### C8 Place label
- Plain sentence-case type, 600 weight, ~3% of frame height: `text` on the canvas, `onImage` on aerials. No pill, no tinted wash, no colored rule. Pops with `pop()`/`enter()` on the name's first syllable. Sits next to the thing it names with a short leader line, never covering it, and inside 88% of the frame width.

### C9 Arrow
- Clean curved SVG path in `text`, 5px, arrowhead drawn last. Stroke draws over 7 frames, head over 3, on the word it points to.

### C10 Character scene
- The illustrated character with the object, for beats after the opening that no photo or record can show. For a two-character scene, give each a fixed side, a matching eye line and a distinct silhouette, and hard cut on the reply.

### C11 Source tag
- Spec in the style guide (Source tags): one small, low-opacity line at the true bottom-left, no pill or icon. Present on every shot that shows sourced material; the text comes from the production sheet's tag column and must match `docs/sources.md`. Appears and cuts with its shot.

### C12 Resource card
- Use when the verified next step benefits from a resource on screen. Put the relevant action, eligibility detail, URL or phone number in a short `CARD` alongside the opening receipt, lease, or other visual when it fits. Verify contact details and deadlines against the primary source on the day of the render and hold the card long enough to read.

### C13 Illustration tag
- Same slot and style as C11 with the text "Illustration". Mandatory on every generated image.

### C14 Terrain tilt
- A Blender plate built and rendered through the Blender MCP (motion-studio `references/blender.md`), 2 to 3s, right after C1/C2. A subdivided plane with `public/map/dem.tif` as displacement (Non-Color, meters times the exaggeration) and the matching USGS level as its color, low sun for relief, AgX.
- The first frame matches the last zoom frame top-down, then the camera tilts to ~55° once (cubic ease) and holds still; no drift. Hard cut in: no fade, the framing does the match.
- Sourced layers drape on the terrain: FEMA flood zones, a creek, a project site. A water plane only at a sourced elevation (FEMA base flood elevation, a NOAA gauge record), labeled with its value and source.
- Exaggeration shown on screen in a C8 label ("Elevation ×3"). C11 tag: "Source: USGS 3DEP elevation, USGS imagery", plus any draped layer's source.

### C15 Snap punch-in
- On the stressed word, snap from the current framing to a tighter one on the key number or line over 4–6 frames (`cubic`, no overshoot), then hold still. Or hard-cut to the tighter framing. Scale the image once to the final size and animate a crop window, so text doesn't shimmer.
- At most once per shot. The C11 tag stays put and unscaled.

### C16 Gag cutaway
- A meme, reaction image or movie/TV clip, full frame or a hard-cut insert over the record, 0.5–1.5s, on the beat right after the line it reacts to. Optional comedic sting (style guide, Audio).
- It reacts to a sourced fact already on screen; it never states a fact itself. Aim it at the decision or the agency, never at residents.
- Use a cutaway only when it adds a distinct reaction. A short caption only if the gag needs it. Clip music muted. Origin logged in `docs/assets.md`; no C11 tag on screen.

### C17 Built prop
- A small piece of familiar UI or a simple object, built for this episode on `CARD`, `pop`/`enter`, the icon family and the role colors, that acts out the claim with one state change on its word (on to off, blank to marked, empty to full, here to there). Design it from the claim, not from a past episode. Wrap it in `Grounded` (`kit/visuals.tsx`) so it drops in and sits on a soft contact shadow, like a real object in the space.
- A prop can add a verified comparison or context beyond the narration. Keep the C11 tag for factual details. Label illustrative reconstructions and keep invented dialogue or searches separate from evidence.

### C18 Callback
- Bring back the opening object or action in a changed state that answers the question. Match the decisive change to its spoken cue. For a typed joke, hold the completed line for the reading time in the style guide’s **Pace** section.

### C19 Film headline
- `Headline` in `Studio`: one or two lines at ~84px, setup line in `setup`, the point in `text` (or `finding` if it is the answer). Each line slides up out of its mask on its word, ~10 frames apart. Top third of the frame, left-aligned at 72px; the rest of the frame stays empty or holds one number or object.

### C20 Count-up
- `Count` starts on the word that introduces the value and settles in ~0.6s on the verified number, with a `tick` in the mix where it lands. Always has a label under it (what, per what) and a `Proof` line above it when it is a change.

### C21 Punchline snap
- `Snap` in `finding`, ~170px, on the word that states it. The bed drops out 1–1.5s before (`film_mix.mjs --drop a,b --hit b`). Once per episode. The camera lean is back at center.

### C22 Column compare
- Two `Focus` columns (~450px each) split by a `Divider` that grows when the second case enters. Each column: line icons (lit in its tone on their words), a label, a `Proof` line, the number (C20 or C21), a short unit line. `Studio lean` keys favor the column being described by ~36px and return to 0 before the punchline.

### C23 Hero object
- `HeroObject3D` (real 3D, `film3d.tsx`) or the flat `HeroObject`, with the episode's object face built for its story. Never in the opening 5s, and only when the thing can't be photographed. Present it once and change its state later (a line highlights in `finding`, a value changes) instead of adding new props. Keep it above the caption band.

### C24 Push-through
- `PushThrough at dur origin from to`: the outgoing shot accelerates into `origin` (8x, blurring past 40%) and the next shot resolves out of it from 55% of `dur` (focus-in, settling from 108%). With `HeroObject3D`, set its `dive` to the same `at` and `dur` with `uv` on the detail, and pass `zoom={1}`. 30–34 frames. A `--whoosh` peaking ~2/3 of the way in. One or two per episode.

### C25 Spoken words
- `Words`: each word focus-snaps in on its `wordStart()`; color the key words `finding`. Under ~8 words, in the top third.

### C26 Keynote ratio
- `Ratio`: two pill bars (56px, round ends) at true relative length growing on their words, the larger or newer in `finding`, the other in `faint`; the multiple snaps in above at ~170px; `note` states place, period and units.

### C27 Lockup
- Retired; use only if Nam asks. `Lockup` on the studio void after the resource card, ~36 frames, with `--sting` (a low drop, never a chime) at its first frame. No source tag, no captions.

C28 to C31 live in `kit/visuals.tsx`. Each requires `note` (place, period, units) and throws without it. Use them before reaching for a sentence (style guide, Show, don't tell).

### C28 Counted group
- `IconArray`: the whole group staggers in from `at` in `context`, establishing the denominator; on `litAt` (the word "one") the lit members turn `finding` and lift a few px. Keep the group under ~40 icons so each reads as a person or thing; use C29 above that. Pick the icon that names the group (`person`, `home`).

### C29 Filling grid
- `UnitGrid`: `total` faint outline cells; each segment fills in reading order and finishes on its `at`. Use two segments for "funded vs needed" (the gap stays empty, which is the point). Put a familiar object in `beside` (a school bus, a classroom) only when its size is verified. Pair with a C20 count when the number itself matters.

### C30 Wait
- `Wait mode="calendar"`: a calendar page flips from `from` to `to`, accelerating then braking, and the day count lands in `finding` on `land`. `mode="clock"` runs the hands through `hours` for waits under a few days. One documented case: say whose wait it is in `note`, and keep any uncertainty about typical waits visible.

### C31 Money in perspective
- `Equivalent`: icons land one by one between `at` and `land`, a fractional `count` ending on a partly drawn icon, and `each` shows the conversion ("1 bag = $85, USDA thrifty plan") so viewers can check it. Both prices need sources and matching periods and places.

