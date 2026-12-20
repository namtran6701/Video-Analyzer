---
disable-model-invocation: true
name: nam-looks-into-it
description: >-
  Produce, edit or render a Nam Looks Into It vertical video from a finished city-investigations brief or an approved script. Build a connected visual story around one city and one verified finding. Plan the shotlist, source records and visual comparisons, time the motion to the narration, review a storyboard and deliver a 1080×1920 MP4 with captions. Use for Nam Looks Into It episode production. Use city-investigations for initial reporting and video-study for reference analysis.
---

# Nam Looks Into It

Turn one investigated city story into a 60s vertical video that shows the viewer something they didn't know about a problem they already care about. This skill starts where **city-investigations** ends: the research, ranking, verification and spoken draft are done there. This skill owns the **look, edit and assets**; **`motion-studio`** owns production (determinism, toolbox, sound, critique loop, delivery) and **`genmedia-assets`** owns transcription, generated images and music. Load both before step 3 and follow them wherever this file doesn't say otherwise.

The style in one paragraph: fast, dry and skeptical, borrowing its tempo and humor from Fireship-style explainers, with every jab backed by a record. No intro: the first sentence is the hook. It flies from the globe down to the city, which outlines itself and gets a name label, so the viewer knows where they are within 3 seconds. One consistent narrator voice carries it at a brisk ~175 wpm with deadpan asides. The script points out the irony in the data and judges the government's response by what the records show it did: what went wrong gets shown plainly, anything that actually helped gets one line. The base layer is evidence: the city's own records, maps, dashboards, meeting packets and public photos. Each one carries a small, faint source line in the bottom-left corner, there for anyone who pauses to check, without competing with the story. Records, photos and aerials are locked: they hold still and the edit moves by cutting on the stressed word. The beats that carry an idea in type or a number are film beats, shot like an Apple product film: a white studio void, huge two-tone type, entrances that come into focus, a slow camera push, and the punchline number snapping in after the music drops out. Cut when the viewer needs a new idea. Let an action, comparison or visual joke finish before moving on. One hero visual (a map layer, a chart or a before-and-after) holds the finding and reveals it on the word that states it. The look is Nam's design system in light mode (nam-design-principle) shot as film (style guide, Film beats): the studio void, Inter with 700 for big type, one accent (`finding` #0071e3) for the answer and status colors only for status, icons and small props built per episode that act out each claim instead of sentences on screen. The script runs on one thread question with bridge lines between beats and a callback ending that answers it. Hard cuts, plain captions, a bed with some energy.

## Files and when to read them

| File | Read when |
|---|---|
| `assets/templates/brief.md` | Step 1, intake |
| `references/story_template.md` | Steps 1 and 2: intake checks, 60s beats, word budgets |
| `references/style_guide.md` | Step 2: vertical layout, pace, palette, type, source tags, locked camera, design principles, asset rules |
| `~/.claude/skills/nam-design-principle/SKILL.md` (+ `foundations.md`, `components.md`, `data.md`) | Step 2, step 6 and the step 8 review: the design system the whole look is built on (color roles, type, cards, motion, icons, writing, charts in video) and its AI-slop tells. Manual-only skill: read the files directly |
| `references/motion_library.md` | Step 2 (move IDs C1 to C18) and step 6 (specs) |
| `assets/templates/shotlist.md` | Step 2, the production sheet |
| `references/toolchain.md` | Steps 2 to 9: studio tools and lanes, recording, word timing, map and elevation data, evidence capture, layout, render |
| `scripts/city_zoom.mjs` | Step 4, globe-to-city zoom data |
| `assets/remotion/tokens.ts` | Step 5, copy into the project |
| `assets/remotion/kit/` | Steps 2, 5 and 6: fixed 9:16 layouts (`Crops`, `Pair`, `Hero`, `Hook`, `Backdrop`, `CARD`, `pop`/`enter`), charts (`Bars`, `Line`, `BeforeAfter`, `Roll` digits), a line-icon base and status marks (`icons.tsx`) and the `CheckProbe` for framecheck. Copy into `src/kit/`; build each episode's props fresh for its own story |
| `assets/remotion/kit/film.tsx` | Steps 2, 5 and 6: film beats (`Studio`, `Headline`, `Focus`, `Count`, `Snap`, `Proof`, `Divider`, `HeroObject`, `studioCaptions`). Copy into `src/kit/` with the rest of the kit |
| `assets/remotion/kit/film3d.tsx` | Steps 2, 5 and 6: `HeroObject3D`, the story's physical object in real 3D (React Three Fiber, no Blender) with an optional camera dive for a push-through |
| `scripts/film_mix.mjs` | Step 7: the sound identity. Mixes voice and bed with the music drop, ticks, hit, whoosh and the channel sting; licensed files in `public/sfx/` replace the built-in sounds |
| `scripts/framecheck.mjs` | Steps 6 and 8: layout lint on rendered frames |

## Workflow

Steps 1 and 2 are cheap. From step 3 on it costs real time and tokens, so there are gates.

### 1. Intake
Copy `assets/templates/brief.md` into the project as `brief.md` and fill it from the city-investigations output: city and state, the question, the finding, the main limit, the visual spec, the sources list and the spoken draft. If there's no brief, ask Nam to run city-investigations first or paste its output. Keep the approved story intact. Check supporting details for visuals during step 2.

Run the intake checks in `references/story_template.md`. In short: every number and named fact in the script maps to a row in the sources list, open claims stay out of the hook and the takeaway, and the visual's place, period and units are stated. Report any gap to Nam with the exact line. Never fix a gap by adding a fact of your own. You may open a listed source to capture it as evidence.

### 2. Production sheet, then stop
Plan the visual story as a miniature documentary. Sketch what a muted viewer could follow from the opening problem through the evidence to the human consequence. Then align it to the spoken lines. For each scene ask **“What will viewers learn, feel or notice that the voice alone can't give them?”** Replace or merge shots that only echo the captions, underline words or decorate a pause. Use the Boston V5 examples in the style guide’s **Visual storytelling** section to plan the handoffs.

Research the most useful missing visual detail. What familiar household expense puts the price in perspective? How long did someone actually wait? Can a report crop, photograph or counted group show the scale without mental math? Start with the brief. For any added fact, inspect the source and log its link, scope, dates, units and calculation in the episode’s source notes. Label mismatched benchmarks and individual examples clearly. Leave unsupported additions out. If a record changes the central claim, flag it before production.
Fill `assets/templates/shotlist.md` into `docs/shotlist.md`: one row per spoken line with the exact line, the source it rests on, base visual and overlays (move IDs), the source tag text, labels (place, period, units), the asset and its license, the lane (2D, R3F or Blender, with one line of why for anything not 2D, per the Studio tools table in `references/toolchain.md`), and estimated seconds including pauses and settled reading time. Name each shot's kit layout or chart (`Crops`, `Pair`, `Hero`, `Bars`, `Line`, `BeforeAfter`, or a film beat from `film.tsx`), and mark which shots are film beats, which one carries the punchline snap, the one or two push-throughs (C24) between ideas, the hero object if the story has one (C23, with its face as a still), and the closing lockup (C27); a custom layout gets one line of why the kit doesn't fit. The hook row lists its on-screen claim lines (`Hook`), the first landing by 2s. The C1 zoom goes in the first 3 to 5 seconds. List every asset with its source and license per the style guide's asset rules, and list any Getty search or generated image as a request, not a done deal.

Before showing it, check the script against the story template's Story flow (one thread question, a bridge between every pair of beats, a callback ending), and the sheet against the style guide's Design principles section: each shot's idea is a chart, prop or icon set rather than a line of text, labels are a word or a number, no middle dots, no filler words, no accent stripes, status colors only for status. Confirm every record, photo and aerial shot is locked (only C1, C14 and C15 snaps move the camera) and that film beats use the `Studio` push only. Mark each C16 gag with what it's reacting to and its origin.

Also put in the sheet two or three ending options (see `references/story_template.md`, Takeaway) and the thumbnail plan, so the ending and cover are chosen before anything is rendered; endings were the most-revised part of past episodes.

Read the narration aloud for the long–short rhythm in the story template's **Narration rhythm** section. Follow a longer setup or explanation with a spoken sentence of five words or fewer to land a turn, reaction or reveal, then return to a fuller sentence. Propose any changes to approved wording in the production sheet for Nam's approval before recording.

Show Nam the production sheet and asset list, then **stop and wait for approval**.

### 3. Recording
Nam records every episode in their own voice (`public/nam.mp4` or `public/vo.wav`); never use TTS for the final narration and never clone a real person's voice. Give Nam a recording sheet first (numbered lines, ~175 wpm, 9:16 framing with eyes a third down if on camera) and clean echo or hiss with Adobe `media_enhance_speech`, keeping the original. For a timing draft before the take, a scratch track from genmedia-assets `gemini_audio_tts` (model `gemini-3.8-flash-tts`, voice `Iapetus`) is fine; it never ships. Then follow `references/toolchain.md`: extract audio, transcribe with word timestamps through genmedia-assets, align to the script, write `docs/vo_words.json`. If Nam changed a factual word while recording (a number, a name, a period), flag it before building. Real durations replace the estimates.

Mark brief pauses on the recording sheet. Listen back for a conversational delivery that gives important figures and short payoff lines room to land. Use the recorded timing to carry the visual through a pause or cue a reveal on the stressed word.

### 4. Assets (gate)
- C1 zoom: Google Earth Studio first (`references/motion_library.md`, C1). Nam registers the project and runs or approves the export in their own account; Claude can set up the keyframes in Nam's Chrome when Nam is signed in. Still run `scripts/city_zoom.mjs` (public domain, no key) for the boundary and the fallback.
- Google imagery follows the style guide's Google Earth and Google Maps section: readable attribution, annotations only, never in ads.
- Capture every evidence screenshot at 2x (`references/toolchain.md`) and download data layers from the source portals.
- Public images: follow the asset rules in the style guide. Federal works go in with credit. City, county and state images need a stated license or permission, logged per file.
- Getty: per motion-studio's `references/stock.md` and the `getty-images` notes. Show the grid, Nam picks, license only when Nam confirms in their own words. Say whether each pick is editorial or creative.
- Generated images: last resort, through genmedia-assets, confirmed per motion-studio's generation gate, illustration only (style guide).
- B-roll Nam shoots (style guide, Shooting B-roll): list each shot needed (place, subject, time of day) so Nam can film it; it beats any satellite still for a hook.
- Gag cutaways (C16): list each meme, reaction image or clip with where it came from and the line it punches. Prefer clips with no music (Content ID).

Log everything in `docs/assets.md`. List what you have and what's missing, and **wait for the OK**.

### 5. Scaffold
Set up per `references/toolchain.md`: Inter 400/500/600/700 in `fonts.ts` (700 only for film headlines and big numbers), the 2D lane, `@remotion/three` for the globe, and only the other lanes the lane plan uses (GSAP, Blender plates). Check which MCP tools are connected and name the fallback for any that aren't. Check current Remotion APIs with context7 before writing framework code. Copy this skill's `tokens.ts` and set the channel skin. Copy `assets/remotion/kit/` into `src/kit/`, add `"@remotion/layout-utils": "4.0.543"` (and `@react-three/drei` when `film3d.tsx` is used) to the episode's `package.json` (install from the root), and render `<CheckProbe />` once inside `Main`.

### 6. Build, one section at a time
Build the C1 zoom first, then the moves the sheet uses, then each beat (hook, why it matters, what the records show, takeaway). Cuts and overlays key to word timings from `docs/vo_words.json`, never to hand-typed frames. After each beat, run `node ~/.claude/skills/nam-looks-into-it/scripts/framecheck.mjs --from <beat start> --to <beat end>` and fix every FAIL (safe zones, caption band, overflow, text on text, record lines under 44px, crops cutting through ink, hook claim by 2s); read each warning and fix it or say why it stays. Then render stills at every cut and check the look against nam-design-principle (light canvas, one card style, no text-heavy frames, no empty halves) and: the source tag is present bottom-left, small and faint, and matches the record on every evidence shot; no record, photo or aerial moves during its hold (compare the first and last frame of each shot: only overlays should differ); labels sit inside the 9:16 safe zone and clear of the caption band; the finding reveals on its word; and nothing important sits under a platform overlay.

### 6b. Storyboard, then stop
Preview the transitions and character actions in motion at phone size, muted and with narration. Include a playable storyboard or short motion previews alongside the sheet when timing or interaction matters. Check the reading time from the settled reveal and inspect contact, release and the final resting position (style guide, **Polish pass**).
Before every render (drafts included), send Nam a storyboard sheet: the cover plus each shot's settled frame (`framecheck.mjs --frames ... --stills`), its time range, the spoken line and a one-line motion note in `finding` blue. Wait for the go-ahead; Nam redirects from stills, which is cheaper than a render. Renders also wait on this after any change to the script or the shots.

### 7. Sound
A bed with some pace under the narration, ducked so the voice sits clearly on top, a whoosh on the zoom and snaps, a light tick on labels, and a comedic sting on a gag when it earns it. Once per episode, drop the bed to silence before the punchline number and land it with a hit (style guide, Audio). motion-studio's sound section has the tools; `scripts/film_mix.mjs` does the drop, ticks, hit, a whoosh on each push-through and the channel sting on the lockup (style guide, Sound identity). Never use chime sounds: no chimes, bells, dings or melodic notes in any sound effect or sting. Mix to `public/mix.wav`.

### 8. Critique loop
Run motion-studio's critique loop (minimum 3 rounds, every score 8+, logged in `docs/review_log.md`). Give each reviewer this style guide and the nam-design-principle files, so it doesn't score a locked camera as "static" or a faint tag as "unreadable": both are deliberate. Before each round, run framecheck over the whole cut (`--every 15`) and bring it to 0 FAIL, so reviewers spend their scores on story and look, not on pixels. Add these to its hunt list:
- an evidence shot or public image with no source tag, or a tag that doesn't match the record shown
- a number on screen that differs from the script or the source
- a chart or map missing its place, period or units
- an open claim in the hook or the takeaway
- a generated image without its "Illustration" tag, or one depicting a real place, person, event or record
- the zoom landing on the wrong spot, the boundary misaligned with the imagery, or seams between zoom levels (check coastal cities closely)
- Google imagery without its readable attribution, with the attribution cropped or covered, recolored or dimmed past 25%, or used in anything promotional
- the finding revealed before or after its spoken word by more than 3 frames
- labels or captions inside the platform overlay zones, or a source tag that is large, boxed, top-of-frame or competing with the evidence
- any camera movement on a record, photo, crop or aerial outside C1, C14 and C15; a film-beat push over 3% or a lean that hasn't settled when the number lands; text shimmering from per-frame scaling
- a jab at the government with no record behind it, a claim about motive the records don't show, or humor aimed at residents or victims
- a C16 reaction insert over 1.5s, a visual joke that repeats the voice or a typed punchline that disappears before viewers can read it
- a rushed reveal, a cut made only to keep the timer moving, or a hold that outlasts the action, reading time and emotional beat
- a stretch of similarly long spoken sentences, a short line that sounds like filler, or a pause or cut that swallows a quick turn or payoff
- a transition that briefly stacks two labels, or an action where hands, feet, props, gaze or expressions break continuity
- anything on the nam-design-principle don't-list or its AI-slop tells: colored accent stripes, tinted label boxes, middle dots, "quiet"/"real" filler, glows or text shadows on the canvas, any gradient other than the studio void, overlays that bounce (film-beat focus-ins are the only fades), uppercase labels, status colors used for emphasis, empty halves of the frame
- a text-heavy frame: sentences in cards, narration retyped on screen, or a label where an icon, number or prop would do
- a beat that doesn't hand off to the next, a resident post with no stated role, or an ending that doesn't answer the hook's question
- no on-screen hook claim by 2s, or a hook claim that only repeats the caption
- the takeaway not paying off the hook
- any chime, bell, ding or melodic-note sound effect, including in a licensed `public/sfx/` file or the music bed's hits
- a push-through into or out of a gag, more than two per episode, or an empty frame at its handoff (the next shot's first element must be on screen by then)
- no closing lockup and sting, the channel grade on a record, screenshot or Google imagery, or own footage left ungraded
- a film beat that wraps type in a card, a big number without its `Proof` line or its place and period, emoji in place of line icons, more than one accent color, or the music drop used more than once

### 9. Render and deliver
Before the final render, run the polish pass (style guide, Polish pass) on the storyboard stills. Then run the word-reference check in `references/toolchain.md` and, if the last cut changed since the critique loop, one more independent review. Render per `references/toolchain.md` and verify with `ffprobe` (1080x1920, 30fps, duration matches the take) and loudness at about -14 LUFS. Also deliver `out/thumb.png`, built as a `Thumb` still that is also frame 0 of `Main` (story template, Titles and thumbnail) and `out/description.txt` with every source from `docs/sources.md` and the image credits from `docs/assets.md`. Report what you checked, including final scores, then send the files to Nam. Before posting, recheck anything time-sensitive the video states (a proposal's status, a pending vote, a deadline) and say whether it still holds.

Posting goes through Buffer: Nam uploads `final.mp4` into Buffer drafts (Buffer needs a public file URL, so local files can't be attached by API), then Claude can set the caption Nam gives, fix the YouTube draft's title and category (uploads default to the title "draft" and a wrong category; use News & Politics), and publish when Nam asks with `edit_post` mode `shareNow` plus `saveToDraft: false` (shareNow alone leaves a draft unsent). Post captions are short and Nam usually writes them: a hook line with a dry aside, then hashtags. Sources and credits live in `out/description.txt` and on screen, not in the caption.

## Rules that make it feel right

1. Every claim on screen comes from a source named in the bottom-left source line. No source, no claim. The line is a footnote: small and faint, never the thing the eye goes to.
2. One city, one finding, one hero visual. The zoom says where; the hero visual says what changed.
3. Place, period and units on every number, chart and map.
4. One consistent narrator voice at ~175 wpm. Cut on the stressed word; hold the hero visual while the finding lands.
5. Public records first, licensed stock second, generated illustration last, and never as evidence.
6. Nam's design system is the look, shot as film: studio void, two-tone type, focus-in entrances, one accent, icons and props over text (style guide, Film beats and Design principles).
7. One thread through the script: every beat hands off to the next, and the ending answers the opening.
8. Skeptical by default. Point out the irony, the gap between what the government said and what it did, and what it got wrong, all from the records. Credit anything that actually helped in one line. Punch up at agencies and decisions, never at the people affected.
