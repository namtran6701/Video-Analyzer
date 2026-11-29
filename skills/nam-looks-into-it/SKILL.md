---
disable-model-invocation: true
name: nam-looks-into-it
description: Produce a ~60-second vertical (1080x1920) Nam Looks Into It episode from a finished city-investigations brief and Nam's own recording. One city, one verified finding, built around a globe-to-city satellite zoom, one hero map, chart or before-and-after, and public records on screen, each with a small bottom-left source line naming the publisher and record. Ships a 60s beat template, a vertical style guide, a 14-move motion library, a public-domain map fetcher (NASA Blue Marble, USGS imagery, Census TIGER boundaries), brief and production-sheet templates and Remotion tokens. Times the edit to Nam's take, builds on the motion-studio pipeline and renders an MP4. Use when Nam has a city story script and wants the video made, or asks to produce, edit or render a Nam Looks Into It episode. Not for finding or researching the story (city-investigations does that), product launch films (product-demo-video) or studying a reference video (video-study).
---

# Nam Looks Into It

Turn one investigated city story into a 60s vertical video that shows the viewer something they didn't know about a problem they already care about. This skill starts where **city-investigations** ends: the research, ranking, verification and spoken draft are done there. This skill owns the **look, edit and assets**; **`motion-studio`** owns production (determinism, toolbox, sound, critique loop, delivery) and **`genmedia-assets`** owns transcription, generated images and music. Load both before step 3 and follow them wherever this file doesn't say otherwise.

The style in one paragraph: calm, credible and fast enough for a feed. It opens by flying from the globe down to the city, which outlines itself and gets a name label, so the viewer knows where they are within 3 seconds. Nam's voice carries it at a conversational ~130 wpm. The base layer is evidence: the city's own records, maps, dashboards, meeting packets and public photos. Each one carries a small, faint source line in the bottom-left corner, there for anyone who pauses to check, without competing with the story. The camera is locked: records and photos hold still and the edit moves by cutting on the stressed word. One hero visual (a map layer, a chart or a before-and-after) holds the finding and reveals it on the word that states it. Hard cuts, plain captions, a soft bed, no memes, and nothing from Nam's design-principle don't-list.

## Files and when to read them

| File | Read when |
|---|---|
| `assets/templates/brief.md` | Step 1, intake |
| `references/story_template.md` | Steps 1 and 2: intake checks, 60s beats, word budgets |
| `references/style_guide.md` | Step 2: vertical layout, pace, palette, type, source tags, locked camera, design principles, asset rules |
| `~/.claude/skills/nam-design-principle/SKILL.md` (+ `foundations.md`, `components.md`) | Step 2 and the step 8 review: Nam's don't-list (accent stripes, middle dots, filler words, glows, fades). Manual-only skill: read the files directly |
| `references/motion_library.md` | Step 2 (move IDs C1 to C14) and step 6 (specs) |
| `assets/templates/shotlist.md` | Step 2, the production sheet |
| `references/toolchain.md` | Steps 2 to 9: studio tools and lanes, recording, word timing, map and elevation data, evidence capture, layout, render |
| `scripts/city_zoom.mjs` | Step 4, globe-to-city zoom data |
| `assets/remotion/tokens.ts` | Step 5, copy into the project |

## Workflow

Steps 1 and 2 are cheap. From step 3 on it costs real time and tokens, so there are gates.

### 1. Intake
Copy `assets/templates/brief.md` into the project as `brief.md` and fill it from the city-investigations output: city and state, the question, the finding, the main limit, the visual spec, the sources list and the spoken draft. If there's no brief, ask Nam to run city-investigations first or paste its output. Don't redo the research here.

Run the intake checks in `references/story_template.md`. In short: every number and named fact in the script maps to a row in the sources list, open claims stay out of the hook and the takeaway, and the visual's place, period and units are stated. Report any gap to Nam with the exact line. Never fix a gap by adding a fact of your own. You may open a listed source to capture it as evidence.

### 2. Production sheet, then stop
Fill `assets/templates/shotlist.md` into `docs/shotlist.md`: one row per spoken line with the exact line, the source it rests on, base visual and overlays (move IDs), the source tag text, labels (place, period, units), the asset and its license, the lane (2D, R3F or Blender, with one line of why for anything not 2D, per the Studio tools table in `references/toolchain.md`), and estimated seconds (words ÷ 2.2). The C1 zoom goes in the first 3 to 5 seconds. List every asset with its source and license per the style guide's asset rules, and list any Getty search or generated image as a request, not a done deal.

Before showing it, check the sheet against the style guide's Design principles section (labels, tag text and card copy with no middle dots, no filler words, no accent stripes) and confirm every shot's camera is locked except C1 and C14.

Show Nam the production sheet and asset list, then **stop and wait for approval**.

### 3. Recording
Nam records the final script; never use TTS or a voice clone for this channel. Give Nam a recording sheet: the numbered lines, the target pace (~130 wpm, about 60s), and, if on camera, 9:16 framing with eyes about a third down the frame. Wait for the file (`public/nam.mp4` for on-camera, `public/vo.wav` for voice only). If the take has room echo or phone-mic hiss, clean it with Adobe `media_enhance_speech` and keep the original for comparison. Then follow `references/toolchain.md`: extract audio, transcribe with word timestamps through genmedia-assets, align to the script, write `docs/vo_words.json`. If Nam changed a factual word while recording (a number, a name, a period), flag it before building. Real durations replace the estimates.

### 4. Assets (gate)
- Run `scripts/city_zoom.mjs` for the city (public domain, no key, no gate needed).
- Capture every evidence screenshot at 2x (`references/toolchain.md`) and download data layers from the source portals.
- Public images: follow the asset rules in the style guide. Federal works go in with credit. City, county and state images need a stated license or permission, logged per file.
- Getty: per motion-studio's `references/stock.md` and the `getty-images` notes. Show the grid, Nam picks, license only when Nam confirms in their own words. Say whether each pick is editorial or creative.
- Generated images: last resort, through genmedia-assets, confirmed per motion-studio's generation gate, illustration only (style guide).

Log everything in `docs/assets.md`. List what you have and what's missing, and **wait for the OK**.

### 5. Scaffold
Set up per `references/toolchain.md`: the 2D lane, `@remotion/three` for the globe, and only the other lanes the lane plan uses (GSAP, Blender plates). Check which MCP tools are connected and name the fallback for any that aren't. Check current Remotion APIs with context7 before writing framework code. Copy this skill's `tokens.ts` and set the channel skin.

### 6. Build, one section at a time
Build the C1 zoom first, then the moves the sheet uses, then each beat (hook, why it matters, what the records show, takeaway). Cuts and overlays key to word timings from `docs/vo_words.json`, never to hand-typed frames. After each beat, render stills at every cut and check: the source tag is present bottom-left, small and faint, and matches the record on every evidence shot; no record, photo or aerial moves during its hold (compare the first and last frame of each shot: only overlays should differ); labels sit inside the 9:16 safe zone and clear of the caption band; the finding reveals on its word; and nothing important sits under a platform overlay.

### 7. Sound
A quiet bed under Nam's voice, ducked so the voice sits clearly on top, a soft whoosh on the zoom, a light tick on labels. motion-studio's sound section has the tools. Mix to `public/mix.wav`.

### 8. Critique loop
Run motion-studio's critique loop (minimum 3 rounds, every score 8+, logged in `docs/review_log.md`). Give each reviewer this style guide and the nam-design-principle files, so it doesn't score a locked camera as "static" or a faint tag as "unreadable": both are deliberate. Add these to its hunt list:
- an evidence shot or public image with no source tag, or a tag that doesn't match the record shown
- a number on screen that differs from the script or the source
- a chart or map missing its place, period or units
- an open claim in the hook or the takeaway
- a generated image without its "Illustration" tag, or one depicting a real place, person, event or record
- the zoom landing on the wrong spot, the boundary misaligned with the imagery, or seams between zoom levels (check coastal cities closely)
- the finding revealed before or after its spoken word by more than 3 frames
- labels or captions inside the platform overlay zones, or a source tag that is large, boxed, top-of-frame or competing with the evidence
- any camera movement outside C1 and C14: a push, drift, scroll or pan on a record, photo, crop or aerial, or text shimmering from per-frame scaling
- anything on the nam-design-principle don't-list: colored accent stripes on labels or cards, middle dots in on-screen text, "quiet"/"real" filler, glows, overlays that fade instead of pop, empty halves of the frame
- the takeaway not paying off the hook

### 9. Render and deliver
Render per `references/toolchain.md` and verify with `ffprobe` (1080x1920, 30fps, duration matches the take) and loudness at about -14 LUFS. Also deliver `out/thumb.png` (the city plus the finding in one frame) and `out/description.txt` with every source from `docs/sources.md` and the image credits from `docs/assets.md`. Report what you checked, including final scores, then send the files to Nam.

## Rules that make it feel right

1. Every claim on screen comes from a source named in the bottom-left source line. No source, no claim. The line is a footnote: small and faint, never the thing the eye goes to.
2. One city, one finding, one hero visual. The zoom says where; the hero visual says what changed.
3. Place, period and units on every number, chart and map.
4. Nam's voice, Nam's pace. Cut on the stressed word; hold the hero visual while the finding lands.
5. Public records first, licensed stock second, generated illustration last, and never as evidence.
6. Calm, not hype. Light humor is fine in wording, never at the expense of the people affected.
