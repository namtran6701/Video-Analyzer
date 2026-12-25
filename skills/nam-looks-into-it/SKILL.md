---
disable-model-invocation: true
name: nam-looks-into-it
description: >-
  Produce, edit or render a Nam Looks Into It vertical video from a consumer-investigations brief or an approved script. Build one connected story around a recognizable consumer or renter cost, the documented government response, and what changed for the viewer. Plan the shotlist, source visuals, time motion to narration, review a storyboard, and deliver a 1080×1920 MP4 with captions. Use consumer-investigations for initial reporting and video-study for reference analysis.
---

# Nam Looks Into It

Turn one investigated consumer or renter story into a roughly one-minute vertical video. Begin with an approved brief or script, or with a brief from the Nam Looks Into It plugin's **consumer-investigations** skill. Use this skill for the look, edit and assets. Load **`motion-studio`** for production and **`genmedia-assets`** for transcription, generated images and music before step 3.

Every episode needs a premise a stranger would text to a friend, one format that carries it from first frame to last, and a first sentence that holds the surprise while the picture performs it (`references/viral_formats.md`). Open on the moment someone sees the price, pays the fee, or hits the trap. Use the actual lease, listing, receipt, or checkout screen when available. Redact personal details and label recreations. Put the decisive line from the rule, order, or other official record on screen when the response lands, then show who got relief and who still pays. Add a location when it changes the answer. End on the opening object or action with one thing the viewer can now check or understand.

Keep the quick cuts and dry humor of a Fireship-style explainer, with Nam's conversational delivery and short pauses for figures and punchlines. Hold records and photos still, cut on stressed words, and give the evidence line time to read on a phone. Show, don't tell: viewers should grasp the problem, the numbers and the stakes from charts, props, icons, maps and the real records, not from on-screen sentences (style guide, **Show, don't tell**). Use one hero visual with a small bottom-left source line. Build it from real photos, footage, maps and actual pages so it never reads as an ad (style guide, **It must not look like an ad**). Type stays Inter with one `finding` accent and restrained motion. Make transitions follow a single question and use footage that shows the transaction, explains the evidence, or lands the joke.

## Files and when to read them

| File | Read when |
|---|---|
| `assets/templates/brief.md` | Step 1, intake |
| `references/viral_formats.md` | Steps 1 to 3 and 9: premise gate, hooks, episode formats, the episode's character, scene writing, length, learning from past posts |
| `references/story_template.md` | Steps 1 and 2: intake checks, beats, story flow, writing, narration rhythm |
| `references/style_guide.md` | Step 2: vertical layout, pace, palette, type, source tags, locked camera, design principles, asset rules |
| `~/.claude/skills/nam-design-principle/SKILL.md` (+ `foundations.md`, `components.md`, `data.md`) | Step 2, step 6 and the step 8 review: the design system the whole look is built on (color roles, type, cards, motion, icons, writing, charts in video) and its AI-slop tells. Manual-only skill: read the files directly |
| `references/motion_library.md` | Step 2 (move IDs C1 to C18) and step 6 (specs) |
| `assets/templates/shotlist.md` | Step 2, the production sheet |
| `references/toolchain.md` | Steps 2 to 9: studio tools and lanes, voiceover, word timing, map and elevation data, evidence capture, layout, render |
| `scripts/city_zoom.mjs` | Step 4 when a city boundary or zoom explains the finding |
| `assets/remotion/tokens.ts` | Step 5, copy into the project |
| `assets/remotion/kit/` | Steps 2, 5 and 6: fixed 9:16 layouts (`Crops`, `Pair`, `Hero`, `Hook`, `Backdrop`, `CARD`, `pop`/`enter`), charts (`Bars`, `Line`, `BeforeAfter`, `Roll` digits), a line-icon base and status marks (`icons.tsx`) and the `CheckProbe` for framecheck. Copy into `src/kit/`; build each episode's props fresh for its own story |
| `assets/remotion/kit/visuals.tsx` | Steps 2, 5 and 6: show-don't-tell visuals (`IconArray`, `UnitGrid`, `Wait`, `Equivalent`, moves C28 to C31) and `Grounded` depth for built props. Copy into `src/kit/` with the rest of the kit |
| `references/visual_board/` | Steps 6b and 8: approved settled stills from past episodes, the taste benchmark for storyboards and reviewers |
| `assets/remotion/kit/film.tsx` | Steps 2, 5 and 6: film beats (`Studio`, `Headline`, `Focus`, `Count`, `Snap`, `Proof`, `Divider`, `HeroObject`, `studioCaptions`). Copy into `src/kit/` with the rest of the kit |
| `assets/remotion/kit/film3d.tsx` | Steps 2, 5 and 6: `HeroObject3D`, the story's physical object in real 3D (React Three Fiber, no Blender) with an optional camera dive for a push-through |
| `scripts/film_mix.mjs` | Step 7: the sound identity. Mixes voice and bed with the music drop, ticks, hit, whoosh and the channel sting; licensed files in `public/sfx/` replace the built-in sounds |
| `scripts/framecheck.mjs` | Steps 6 and 8: layout lint on rendered frames |

## Workflow

Steps 1 and 2 are cheap. From step 3 on it costs real time and tokens, so there are gates.

### 1. Intake
Fill the applicable intake fields in `assets/templates/brief.md` from the brief or approved script and sources. Capture the question, the payment or choice at stake, the government action and its verified result, who is covered, the opening artifact, and the decisive evidence visual. Use the approved scope for a supplied episode. If the story or central evidence still needs reporting, route it through consumer-investigations. Keep the approved story intact and check supporting details for visuals during step 2. Save written planning drafts only when Nam asks. A requested video build can use the production files it needs.

Run the premise gate in `references/viral_formats.md` first: write the "Did you know ___?" line, name the format, name the real photo, place or document it opens on, and name the character if a later beat needs one. Nam does not appear on camera or record narration, so never plan for either. If the premise fails, say so and propose a reframe the evidence supports before going further. An approved script still gets the gate; report the result and let Nam decide.

Run the intake checks in `references/story_template.md`. Map each material claim to a source row and carry over the coverage, period and units that change the meaning. Flag any gap to Nam with the exact line. You may open a listed source to capture it as evidence.

### 2. Production sheet, then stop
Choose one format from `references/viral_formats.md` and write its engine (the one scene, metaphor, journey or running total) at the top of the sheet. Every row either advances that engine or proves it with a record.

Plan the visual story as a miniature documentary. Sketch what a muted viewer could follow from the opening problem through the evidence to the human consequence. Then align it to the spoken lines. For each scene ask **“What will viewers learn, feel or notice that the voice alone can't give them?”** Replace or merge shots that only echo the captions, underline words or decorate a pause. Give every fact a visual form from the style guide's **Show, don't tell** table, and run its three-second muted test on each row. Use the Boston V5 examples in the style guide’s **Visual storytelling** section to plan the handoffs.

Research the most useful missing visual detail. What familiar household expense puts the price in perspective? How long did someone actually wait? Can a report crop, photograph or counted group show the scale without mental math? Start with the brief. For any added fact, inspect the source and log its link, scope, dates, units and calculation in the episode’s source notes. Label mismatched benchmarks and individual examples clearly. Leave unsupported additions out. If a record changes the central claim, flag it before production.
Use `assets/templates/shotlist.md` for the production sheet and save it to `docs/shotlist.md` when the build needs it. Give each spoken line a row with its source, visual, word cue, source tag, relevant labels, asset and license, lane, and time for pauses and settled reading. Name the kit layout or move and explain any custom layout or non-2D lane. Mark each row's shot scale (W, M, C) and fix any run of three at the same scale. Write five hooks per `references/viral_formats.md` (Hooks), put the best three with their first frames at the top of the sheet, and recommend one. Row 1 performs the chosen hook at 0s, with a real photo, footage, map or document, with the first `Hook` line by 2s. Mark the main evidence hold and the callback. Include a C1 zoom only where place helps explain the finding. Mark any planned stock search or generated image as a request.

Before showing it, check the script against the story template's Story flow (one thread question, a bridge between every pair of beats, a callback ending), and the sheet against the style guide's Design principles section: each shot's idea is a chart, prop or icon set rather than a line of text, labels are a word or a number, no middle dots, no filler words, no accent stripes, status colors only for status. Confirm every record, photo and aerial shot is locked (only C1, C14 and C15 snaps move the camera) and that at most one shot uses `Studio`. Run the ad test on the first frame and three other stills (style guide, It must not look like an ad). Mark each C16 gag with what it's reacting to and its origin.

Also put in the sheet two or three ending options (see `references/story_template.md`, Takeaway) and the thumbnail plan, so the ending and cover are chosen before anything is rendered; endings were the most-revised part of past episodes.

Run the draft through the story template's **Writing** section and its edit pass, and show Nam each proposed line change beside the original. Then read the narration aloud for the long–short rhythm in **Narration rhythm**. Follow a longer setup or explanation with a spoken sentence of five words or fewer to land a turn, reaction or reveal, then return to a fuller sentence. Propose any changes to approved wording in the production sheet for Nam's approval before generating the voiceover.

Show Nam the production sheet and asset list, then **stop and wait for approval**.

### 3. Voiceover
Narrate every episode with `Algenib` through genmedia-assets `gemini_audio_tts` (model `gemini-3.8-flash-tts`, `voice_name="Algenib"`), prompted as a brisk, dry, deadpan local news explainer, quick and crisp, a little sarcastic. This is the published voice; Nam does not record. Never clone a real person's voice. Gather and approve the step 4 assets first, then confirm the generation with Nam before spending on it. Then follow `references/toolchain.md`: transcribe with word timestamps through genmedia-assets, align to the script, write `docs/vo_words.json`. Check every number, name and period in the transcript against the script and regenerate a misread line before building. Real durations replace the estimates.

Write pauses into the script and listen back for a conversational delivery that gives important figures and short payoff lines room to land. In a two-character scene, Algenib voices both sides: keep the lines short, change the delivery slightly, and let the cut and the character on screen show who is talking. Carry the visual through a pause or cue a reveal on the stressed word.

### 4. Assets (gate)
- For a story that uses C1, follow `references/motion_library.md` for Earth Studio and use `scripts/city_zoom.mjs` for the boundary and fallback. Nam runs or approves the Earth Studio export in their account.
- Google imagery follows the style guide's Google Earth and Google Maps section: readable attribution, annotations only, never in ads.
- Capture evidence at 2x (`references/toolchain.md`). Keep the original privately, make a production copy with identifying details redacted, and log the source, date, and exact line shown. Download map layers only if the sheet calls for them.
- Public images: follow the asset rules in the style guide. Federal works go in with credit. City, county and state images need a stated license or permission, logged per file.
- Getty: per motion-studio's `references/stock.md` and the `getty-images` notes. Show the grid, Nam picks, license only when Nam confirms in their own words. Say whether each pick is editorial or creative.
- Generated images: last resort, through genmedia-assets, confirmed per motion-studio's generation gate, illustration only (style guide).
- Gather the opening photo, footage or document first (its license and credit in `docs/assets.md`). If the sheet uses a character, draw it and its poses here, before the voiceover, and list them in `docs/assets.md`. Use footage from Nam only when Nam offers it.
- Gag cutaways (C16): list each meme, reaction image or clip with where it came from and the line it punches. Prefer clips with no music (Content ID).

Log everything in `docs/assets.md`. List what you have and what's missing, and **wait for the OK**.

### 5. Scaffold
Set up per `references/toolchain.md`: Inter 400/500/600/700 in `fonts.ts` (700 only for film headlines and big numbers), the 2D lane, and any additional lanes in the production sheet. Check which MCP tools are connected and name the fallback for any that aren't. Check current Remotion APIs with context7 before writing framework code. Copy the channel `tokens.ts` and the 2D files from `assets/remotion/kit/` into the project. Include `film3d.tsx` when the sheet calls for its 3D hero object. Add `"@remotion/layout-utils": "4.0.543"` to the episode's `package.json` (install from the root), and render `<CheckProbe />` once inside `Main`.

### 6. Build, one section at a time
Build the opening artifact and decisive evidence visual first, then the remaining beats in the sheet. Cuts and overlays key to word timings from `docs/vo_words.json`. After each beat, run `node ~/.claude/skills/nam-looks-into-it/scripts/framecheck.mjs --from <beat start> --to <beat end>` and fix every FAIL (safe zones, caption band, overflow, text on text, record lines under 44px, crops cutting through ink, hook claim by 2s). Read each warning and fix it or say why it stays. Inspect stills at each cut for the light channel look, matching bottom-left source tags, locked evidence holds, readable labels, and platform overlay clearance. Check the evidence line lands on its spoken cue and holds long enough to read on a phone.

### 6b. Storyboard, then stop
Preview the transitions and character actions in motion at phone size, muted and with narration. Muted, each shot must pass the three-second test; redesign any that only make sense once its text is read. Include a playable storyboard or short motion previews alongside the sheet when timing or interaction matters. Check the reading time from the settled reveal and inspect contact, release and the final resting position (style guide, **Polish pass**).
Before every render (drafts included), send Nam a storyboard sheet: the cover plus each shot's settled frame (`framecheck.mjs --frames ... --stills`), its time range, the spoken line and a one-line motion note in `finding` blue. Compare it against `references/visual_board/` first and fix any frame that falls short of the board. Wait for the go-ahead; Nam redirects from stills, which is cheaper than a render. Renders also wait on this after any change to the script or the shots.

### 7. Sound
A bed with some pace under the narration, ducked so the voice sits clearly on top, a whoosh on the zoom and snaps, a light tick on labels, and a comedic sting on a gag when it earns it. Once per episode, drop the bed to silence before the punchline number and land it with a hit (style guide, Audio). motion-studio's sound section has the tools; `scripts/film_mix.mjs` does the drop, ticks, hit, a whoosh on each push-through (style guide, Sound identity). Never use chime sounds: no chimes, bells, dings or melodic notes in any sound effect or sting. Mix to `public/mix.wav`.

### 8. Critique loop
Run motion-studio's critique loop (minimum 3 rounds, every score 8+, logged in `docs/review_log.md`). Give each reviewer this style guide, the nam-design-principle files and the stills in `references/visual_board/`, so it doesn't score a locked camera as "static" or a faint tag as "unreadable": both are deliberate. Before each round, run framecheck over the whole cut (`--every 15`) and bring it to 0 FAIL, so reviewers spend their scores on story and look, not on pixels. Add these to its hunt list:
- an evidence shot or public image with no source tag, or a tag that doesn't match the record shown
- a number on screen that differs from the script or the source
- a charge or protection that omits a term, date, jurisdiction or eligibility detail that changes the claim
- a checkout, receipt or lease crop that hides when the fee first appeared, shows a private identifier, or makes an optional charge look required
- a cut that implies an allegation was a finding, a proposal was in force, or a single-company order covered the whole market
- an open claim in the hook or the takeaway
- a first sentence that needs news background or saves the surprise for later, a first shot that doesn't perform the sentence by about 1.5s, a premise not clear by 5s, or an opening on a city-introduction globe or a title card
- a beat that drops the episode's engine for an unrelated gag, more than two C16 gags beyond the running bit, or more than three figures outside record crops
- two neighboring lines joined only by "and then", a joke that only reacts, a sentence with two or more figures that aren't one comparison, or an official term used before it's explained
- a line of exposition nobody asked for, a recap ending, or an invented quote attributed to a real person or organization
- the main reveal landing after 30s, or a cut over 60s with nothing still escalating
- another creator's joke, script, props or graphics copied instead of the structure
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
- a text-heavy frame: sentences in cards, narration retyped on screen, a full record page held after its line should have landed, more than one label set in a shot, or a label where an icon, number, chart or prop would do
- three shots in a row at the same scale, or a built prop floating flat with no contact shadow
- a shot a muted viewer can't understand in three seconds, or a fact shown only as words when the Show, don't tell table gives it a visual form
- a beat that doesn't hand off to the next, an unattributed consumer account, stock footage that adds no information, or an ending that doesn't answer the hook's question
- no on-screen hook claim by 2s, or a hook claim that only repeats the caption
- the takeaway not paying off the hook
- any chime, bell, ding or melodic-note sound effect, including in a licensed `public/sfx/` file or the music bed's hits
- a push-through into or out of a gag, more than two per episode, or an empty frame at its handoff (the next shot's first element must be on screen by then)
- anything that could pass for an ad: a studio void, illustration or generated image in the first 5s, a product cutout, star rating or Buy button as the opening, more than one void shot, a retyped record line, or a logo ending
- the channel grade on a record, screenshot or Google imagery, or own footage left ungraded
- a film beat that wraps type in a card, a big number without its `Proof` line or its place and period, emoji in place of line icons, more than one accent color, or the music drop used more than once

### 9. Render and deliver
Before the final render, run the polish pass (style guide, Polish pass) on the storyboard stills. Then run the word-reference check in `references/toolchain.md` and, if the last cut changed since the critique loop, one more independent review. Render per `references/toolchain.md` and verify with `ffprobe` (1080x1920, 30fps, duration matches the take) and loudness at about -14 LUFS. Also deliver `out/thumb.png`, built as a `Thumb` still that is also frame 0 of `Main` and checked as a 3:4 grid tile (story template, Titles and thumbnail) and `out/description.txt` with every source from `docs/sources.md` and the image credits from `docs/assets.md`. Report what you checked, including final scores, then send the files to Nam. Once Nam approves the final, propose one or two of its best settled stills for `references/visual_board/` and add them only on Nam's OK. Before posting, recheck anything time-sensitive the video states (a proposal's status, a pending vote, a deadline) and say whether it still holds.

Posting goes through Buffer: Nam uploads `final.mp4` into Buffer drafts (Buffer needs a public file URL, so local files can't be attached by API), then Claude can set the caption Nam gives, fix the YouTube draft's title and category (uploads default to the title "draft" and a wrong category; use News & Politics), and publish when Nam asks with `edit_post` mode `shareNow` plus `saveToDraft: false` (shareNow alone leaves a draft unsent). At least 72 hours after posting, compare the episode with the last five as described in `references/viral_formats.md` (Learn from each post) when Nam asks how it did or starts the next one.

Post captions are short and Nam usually writes them: a hook line with a dry aside, then hashtags. Sources and credits live in `out/description.txt` and on screen, not in the caption.

## Rules that make it feel right

1. Every claim on screen comes from a source named in the bottom-left source line. No source, no claim. The line is a footnote: small and faint, never the thing the eye goes to.
2. One familiar transaction, one verified finding, one hero visual. Show the opening price or problem before the policy explanation.
3. Label dates, geography and units wherever they change the meaning of the amount or protection.
4. One consistent, conversational narrator voice. Cut on the stressed word and hold the hero visual while the finding lands.
5. Public records first, licensed stock second, generated illustration last, and never as evidence.
6. Real first. Photos, footage, maps and actual pages carry the episode; the studio void gets one number (style guide, It must not look like an ad). Nam's design system sets the type, color and motion on top.
7. One thread through the script: every beat hands off to the next, and the ending answers the opening.
8. Skeptical by default. Point out the irony, the gap between what the government said and what it did, and what it got wrong, all from the records. Credit anything that actually helped in one line. Punch up at agencies and decisions, never at the people affected.
9. Show, don't tell. Every fact gets a visual: a chart, a counted group, a map, a photo, a prop or the record's own page. A muted viewer should follow the story from the pictures alone.
10. Surprise first, one engine throughout. The first sentence holds the gap, the picture performs it, one format carries the episode, and it stops on the turn.
