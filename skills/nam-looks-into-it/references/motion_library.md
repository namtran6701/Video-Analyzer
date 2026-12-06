# Motion Library

Reusable moves, each a Remotion component built once per project. Frame counts at 30fps. Everything keys to a spoken word: `wordStart(i)` from `docs/vo_words.json` (see `toolchain.md`), so a move's frame 0 is the start of its word. Overlay pops use motion-studio's `motion.ts` `snappy` preset. The camera is locked on every shot (style guide, Locked camera); only C1, C14 and C15 move it, with the `cubic` ease (no overshoot). Labels and cards come from motion-studio's `kit.tsx` primitives where they fit. Nothing animates out.

| # | Move | Used in |
|---|---|---|
| C1 | Globe-to-city zoom | Hook, every episode |
| C2 | City lock (boundary, pin, name) | End of C1; reusable for a neighborhood or street |
| C3 | Map layer reveal | Hero visual: where it happens |
| C4 | Chart reveal | Hero visual: how much, compared to what |
| C5 | Before-and-after wipe | Hero visual: what changed |
| C6 | Record callout | Evidence for every fact |
| C7 | Big number | The key figure |
| C8 | Place label | Streets, neighborhoods, agencies, people |
| C9 | Arrow | Pointing at a place or from cause to effect |
| C10 | Nam layouts | On-camera episodes |
| C11 | Source tag | Every sourced shot |
| C12 | Takeaway card | Takeaway |
| C13 | Illustration tag | Every generated image |
| C14 | Terrain tilt | Flooding, drainage, hills, anything where elevation is the point |
| C15 | Snap punch-in | The damning number or line on a record |
| C16 | Gag cutaway | Punchline after an ironic fact or a botched response |

## Specs

### C1 Globe-to-city zoom
**Default: Google Earth Studio plate.** 2.5 to 4s under the hook line, landing as the city's name is spoken.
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
- Pin at the centroid pops in with `snappy`; C8 label with the city name and state on the name's word.
- Reuse for a neighborhood, corridor or intersection with its own GeoJSON (from the city's GIS portal, logged in sources).

### C3 Map layer reveal
- Base: the last C1 frame, a top-down Earth Studio still or Google Maps standard view of the area (Google attribution rules apply, dim at most 25%), or on the fallback a USGS level dimmed 40%.
- Data from the downloaded dataset (GeoJSON or CSV with lat/lon), filtered exactly as `docs/sources.md` says. Points draw in time order over 1.5 to 3s (seeded jitter only for overlapping points), with a running count in C7 style ticking to the verified total on its word.
- The finding (a cluster, a corridor, a tract) gets a `finding` ring or fill plus a C8 label on its word; everything else stays `context`.
- Legend only if two layers; otherwise label directly. C11 tag names the dataset and period.

### C4 Chart reveal
- Bars or a line on `bg`, built in SVG from the verified figures in the brief, never eyeballed from a screenshot.
- Axes and context bars appear first (8 frames), then values grow in order; the finding bar or point lands last, in `finding`, on its spoken word, with its value labeled directly.
- Title is the takeaway in plain words; units on the axis; place and period in the subtitle. C11 tag names the source table.
- Holds 4 to 8s. The `dataviz` skill's rules for spacing and color apply where this file is silent.

### C5 Before-and-after wipe
- Two dated images of the same view (two years of imagery, a project photo before and after, two versions of a record). Same framing; align them by eye on a still before building.
- A vertical divider wipes left → right over 18 frames starting on the "now" word; dates sit in C8 labels on each side. Each side keeps its own C11 tag if the sources differ.

### C6 Record callout
- Screenshot of the record, framed once so the part being read sits in the middle 12–60% of the frame at readable size, then held still (no push, no scroll). Fit to width with a `bg` letterbox when the page text is large enough; otherwise crop to the paragraph. To move to another part of the page, hard-cut to a new framing on the next stressed word.
- Dense pages (PDF body text): crop to the quoted lines at whole-word boundaries (use `pdftotext -bbox` for exact word boxes) so the quote reads at about 2.5% of frame height. Keep the record recognizable: show its heading or the page around the crop, and never let a figure the narration hasn't reached yet be legible anywhere in the frame.
- Highlight bars in `finding` at 45% opacity behind the quoted phrase, wiping left → right over 6 frames per line on its word. A 4px `alert` or `finding` box draws around the exact number over 4 frames.
- Always with C11.

### C7 Big number
- The figure in the display face, ~14% of frame height, with unit, place and period in smaller type under it ("412 crashes", "2023–2025"). No glow behind it, no eyebrow label stacked above it; the spoken line and the subline carry the context. Counts up over 12 frames to the verified value, landing on its spoken word; changes use old value struck through, C9 arrow, new value in `finding`.

### C8 Place label
- Display face caps on a solid `bg` pill (or a pill tinted with a soft wash of `finding` or `boundary` plus a hairline border in the same hue), ~3% of frame height, no colored left rule. Pops on with `snappy` (~5 frames, scale 0.8 → 1, no fade) on the name's first syllable. Sits next to the thing it names with a short leader line, never covering it, and inside 88% of the frame width.

### C9 Arrow
- Clean curved SVG path in `text`, 5px, arrowhead drawn last. Stroke draws over 7 frames, head over 3, on the word it points to.

### C10 Nam layouts
- Full frame, split (visual top 58% / Nam bottom 42%, hard edge, no gutter) or cutout (lower-left, ~45% of frame height) per the style guide's layout table. Cut between layouts on sentence boundaries. Nam's footage plays in sync with `public/nam.mp4` audio; the mix's voice track comes from the same file.

### C11 Source tag
- Spec in the style guide (Source tags): one small, low-opacity line bottom-left at ~79.5% height, no pill or icon. Present on every shot that shows sourced material; the text comes from the production sheet's tag column and must match `docs/sources.md`. Appears and cuts with its shot.

### C12 Takeaway card
- `bg` fill, one sentence in the display face, ~6% of frame height, max 3 lines, the key phrase in `finding`. Optional question for viewers underneath in the UI face. Hard cut in, held to the end.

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
- Different gag every time, two or three per episode. A short caption only if the gag needs it. Clip music muted. Origin logged in `docs/assets.md`; no C11 tag on screen.
