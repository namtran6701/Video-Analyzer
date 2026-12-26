---
disable-model-invocation: true
name: nam-looks-into-it
description: >-
  Turn a topic Nam gives into an entertaining Nam Looks Into It vertical short: pitch angles that stay on the topic, write a funny script with one thing worth knowing, then plan, build, review and render a 1080×1920 MP4 with captions. Also use for editing or rendering an episode from an approved script. Use video-study for reference analysis.
---

# Nam Looks Into It

Turn a topic into a short people watch because it's fun. They came to be entertained; they leave with one thing they'd tell a friend. It is not a documentary, a news report or an investigation, and nothing in it should sound like one.

**Four rules outrank everything else here:**

1. **Stay on Nam's topic.** The topic is the video, not a place to look for a better-documented story. If the best-sourced finding is about something else, leave it out.
2. **Make it about them.** Most viewers should recognize themselves in nearly every line of the first half. Tell the everyday version, not the rare dramatic one, and never make the viewer the fool.
3. **Entertain and pay off.** A viewer can say what the video is about within about 5 seconds, and leaves with one real insight, plus something they can use when the topic allows. Up to three supporting facts. The rest is scene, jokes and escalation, with a reason to keep watching from the first line to the last.
4. **Whatever is stated as fact is true.** Checking happens in the background and shows up as a small corner source tag, not in how the script talks.

Use this skill from topic to final file; it does its own light research. Load **`motion-studio`** for production and **`genmedia-assets`** for transcription, voice and music before step 3. Generated images come from OpenAI through Codex (genmedia-assets, Images). Story rules live in `references/story_template.md`, hooks and formats in `references/viral_formats.md`, the look in `references/style_guide.md`.

Keep Fireship-style pace and dry humor. Type stays Inter with one `finding` accent and restrained motion. Build it from real photos, footage and screens so it never reads as an ad (style guide, **It must not look like an ad**), and let pictures carry the point (style guide, **Show, don't tell**).

## Files and when to read them

| File | Read when |
|---|---|
| `assets/templates/brief.md` | Step 2, private fact log behind the script |
| `references/viral_formats.md` | Steps 1, 2 and 9: premise gate, hooks, episode formats, the episode's character, scene writing, length, learning from past posts |
| `references/story_template.md` | Steps 1 and 2, read first: staying on topic, pitching, shape, fact budget, voice, script checks, titles and thumbnail |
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

If Nam arrives with an approved script, skip to the production sheet in step 2. Check its facts and flag problems, but don't rewrite it.

### 1. Pitch, then stop
Check how past posts did (`references/viral_formats.md`, Learn from each post). Then follow **Stay on the topic**, **Make it relatable**, **Give it a point** and **Pitch before digging** in the story template. List what people picture when they hear the topic, find the question they'd ask, do a light search to answer it, and run each angle through the premise gate in `references/viral_formats.md`.

Give Nam three short angles in chat, recommend one, and **stop until Nam picks**. If Nam's message already names the angle, go straight to the script. Never narrow the topic to one company, case, fine or agency without Nam asking for it.

Nam does not appear on camera or record narration, so never plan for either.

### 2. Script, then stop. Production sheet, then stop
**Script first, in chat.** Write it with the story template: shape, fact budget, voice. Run its checks before Nam sees it and redo the draft if it fails the topic, skip or report test. Verify every factual line against a source you opened and log it with `assets/templates/brief.md` (keep the log to yourself unless Nam asks). Show Nam:
- the script
- the best three hooks, with one recommended
- two endings
- one line on the weakest spot, and any fact that is shakier than it sounds

No source tables, shotlists or limits sections with it. **Wait for approval.** Notes from Nam are about the script as a whole: if a line gets a note, check whether the lines around it have the same problem. When Nam says an earlier version was better, go back to it.

**Then the production sheet**, using `assets/templates/shotlist.md`, saved to `docs/shotlist.md` when the build needs it. Pick one format and write its engine at the top. Give each spoken line a row. For each shot ask **"What does the viewer get here that the voice alone doesn't give them: a laugh, a reaction, proof?"** Replace or merge shots that only echo the words. Many of the jokes should be visual.

Before showing it, check:
- Row 1 performs the hook with something real from the viewer's life, never a government page, with the first `Hook` line by 2s.
- One or two document shots at most (style guide, Records are receipts).
- Something new on screen or in the story every 8 to 10 seconds, and no run of three shots at the same scale.
- Each shot passes the three-second muted test. Labels are a word or a number. No middle dots, accent stripes or filler words; status colors only for status.
- Every record, photo and aerial shot is locked (only C1, C14 and C15 move the camera), and at most one shot uses `Studio`. Run the ad test on the first frame and three other stills.
- Each C16 gag lists its origin and the line it reacts to. The thumbnail plan is included.
- Any planned stock search or generated image is marked as a request.

Show Nam the sheet and asset list, then **stop and wait for approval**. Propose any change to approved wording beside the original.

### 3. Voiceover
Narrate every episode with Google's `Leda` voice through genmedia-assets `gemini_audio_tts` (model `gemini-3.8-flash-tts`, `voice_name="Leda"`), prompted as a brisk, dry, deadpan local news explainer, quick and crisp, a little sarcastic. This is the channel voice; Nam does not record. Never clone a real person's voice. Gather and approve the step 4 assets first, then confirm the generation with Nam before spending on it. Then follow `references/toolchain.md`: transcribe with word timestamps through genmedia-assets, align to the script, write `docs/vo_words.json`. Check every number, name and period in the transcript against the script and regenerate a misread line before building. Real durations replace the estimates.

Write pauses into the script and listen back: does it sound like someone telling a story, and do the jokes land? Regenerate a flat read before building on it. In a two-character scene, Leda voices both sides: keep the lines short, change the delivery slightly, and let the cut and the character on screen show who is talking. Carry the visual through a pause or cue a reveal on the stressed word.

### 4. Assets (gate)
- For a story that uses C1, follow `references/motion_library.md` for Earth Studio and use `scripts/city_zoom.mjs` for the boundary and fallback. Nam runs or approves the Earth Studio export in their account.
- Google imagery follows the style guide's Google Earth and Google Maps section: readable attribution, annotations only, never in ads.
- Capture evidence at 2x (`references/toolchain.md`). Keep the original privately, make a production copy with identifying details redacted, and log the source, date, and exact line shown. Download map layers only if the sheet calls for them.
- Public images: follow the asset rules in the style guide. Federal works go in with credit. City, county and state images need a stated license or permission, logged per file.
- Getty: per motion-studio's `references/stock.md` and the `getty-images` notes. Show the grid, Nam picks, license only when Nam confirms in their own words. Say whether each pick is editorial or creative.
- Generated images: last resort, illustration only (style guide), through Codex (genmedia-assets, Images), never Google's image tools. Tell Nam what and how many, and wait for the OK; regenerations count too. If Codex is signed out or hits a limit, stop and tell Nam instead of switching providers.
- Gather the opening photo, footage or document first (its license and credit in `docs/assets.md`). If the sheet uses a character, draw it and its poses here, before the voiceover, and list them in `docs/assets.md`. Use footage from Nam only when Nam offers it.
- Gag cutaways (C16): list each meme, reaction image or clip with where it came from and the line it punches. Prefer clips with no music (Content ID).

Log everything in `docs/assets.md`. List what you have and what's missing, and **wait for the OK**.

### 5. Scaffold
Set up per `references/toolchain.md`: Inter 400/500/600/700 in `fonts.ts` (700 only for film headlines and big numbers), the 2D lane, and any additional lanes in the production sheet. Check which MCP tools are connected and name the fallback for any that aren't. Check current Remotion APIs with context7 before writing framework code. Copy the channel `tokens.ts` and the 2D files from `assets/remotion/kit/` into the project. Include `film3d.tsx` when the sheet calls for its 3D hero object. Add `"@remotion/layout-utils": "4.0.543"` to the episode's `package.json` (install from the root), and render `<CheckProbe />` once inside `Main`.

### 6. Build, one section at a time
Build the hook and the biggest joke or twist first, then the remaining beats in the sheet. Cuts and overlays key to word timings from `docs/vo_words.json`. After each beat, run `node ~/.claude/skills/nam-looks-into-it/scripts/framecheck.mjs --from <beat start> --to <beat end>` and fix every FAIL (safe zones, caption band, overflow, text on text, record lines under 44px, crops cutting through ink, hook claim by 2s). Read each warning and fix it or say why it stays. Inspect stills at each cut for the light channel look, matching bottom-left source tags, locked evidence holds, readable labels, and platform overlay clearance. Check the evidence line lands on its spoken cue and holds long enough to read on a phone.

### 6b. Storyboard, then stop
Preview the transitions and character actions in motion at phone size, muted and with narration. Muted, each shot must pass the three-second test; redesign any that only make sense once its text is read. Include a playable storyboard or short motion previews alongside the sheet when timing or interaction matters. Check the reading time from the settled reveal and inspect contact, release and the final resting position (style guide, **Polish pass**).
Before every render (drafts included), send Nam a storyboard sheet: the cover plus each shot's settled frame (`framecheck.mjs --frames ... --stills`), its time range, the spoken line and a one-line motion note in `finding` blue. Compare it against `references/visual_board/` first and fix any frame that falls short of the board. Wait for the go-ahead; Nam redirects from stills, which is cheaper than a render. Renders also wait on this after any change to the script or the shots.

### 7. Sound
A bed with some pace under the narration, ducked so the voice sits clearly on top, a whoosh on the zoom and snaps, a light tick on labels, and a comedic sting on a gag when it earns it. Once per episode, drop the bed to silence before the punchline number and land it with a hit (style guide, Audio). motion-studio's sound section has the tools; `scripts/film_mix.mjs` does the drop, ticks, hit, a whoosh on each push-through (style guide, Sound identity). Never use chime sounds: no chimes, bells, dings or melodic notes in any sound effect or sting. Mix to `public/mix.wav`.

### 8. Critique loop
Run motion-studio's critique loop (minimum 3 rounds, every score 8+, logged in `docs/review_log.md`). Give each reviewer this style guide, the nam-design-principle files and the stills in `references/visual_board/`, so it doesn't score a locked camera as "static" or a faint tag as "unreadable": both are deliberate. Before each round, run framecheck over the whole cut (`--every 15`) and bring it to 0 FAIL, so reviewers spend their scores on story and look, not on pixels. Have one reviewer watch only as a bored viewer on a phone: where they'd swipe, what made them laugh, what they'd repeat to a friend, and whether it felt like a video about Nam's topic. Fix what they say before the list below.

Add these to the hunt list:
- a point that isn't clear by about 5s, no real insight, or a tip too vague to act on
- a line in the first half most viewers wouldn't recognize from their own life, or one that makes them the fool
- a beat that isn't about the topic Nam gave, or a story that shrank to one company, case, fine or agency nobody asked for
- 10 seconds with no turn, joke, escalation or new scene
- a line a news anchor could read unchanged, or an agency, report or date as the subject of a spoken sentence
- more than one thing to learn, more than three supporting facts, or a run of document shots
- an evidence shot or public image with no source tag, or a tag that doesn't match the record shown
- a number on screen that differs from the script or the source
- a missing detail that makes a claim misleading, or a private identifier left on screen
- a cut that implies an allegation was a finding, a proposal was in force, or a single-company order covered the whole market
- an open claim in the hook or the takeaway
- a first line that needs news background, a first shot that doesn't perform it by about 1.5s, a situation not clear by 5s, or an opening on a government page, a city-introduction globe or a title card
- a beat that drops the episode's engine for an unrelated gag, more than two C16 gags beyond the running bit, or more than three figures outside record crops
- two neighboring lines joined only by "and then", a joke that only reacts, a sentence with two or more figures that aren't one comparison, or an official term used before it's explained
- a line of exposition nobody asked for, a recap ending, or an invented quote attributed to a real person or organization
- the hook's question fully answered early with nothing left to wait for, or a stretch past 60s that stops escalating
- another creator's joke, script, props or graphics copied instead of the structure
- a generated image without its "Illustration" tag, or one depicting a real place, person, event or record
- the zoom landing on the wrong spot, the boundary misaligned with the imagery, or seams between zoom levels (check coastal cities closely)
- Google imagery without its readable attribution, with the attribution cropped or covered, recolored or dimmed past 25%, or used in anything promotional
- the finding revealed before or after its spoken word by more than 3 frames
- labels or captions inside the platform overlay zones, or a source tag that is large, boxed, top-of-frame or competing with the evidence
- any camera movement on a record, photo, crop or aerial outside C1, C14 and C15; a film-beat push over 3% or a lean that hasn't settled when the number lands; text shimmering from per-frame scaling
- a jab at the government with no record behind it, a claim about motive the records don't show, or humor aimed at residents or victims
- a C16 reaction insert over 1.5s, a visual joke that repeats the voice or a typed punchline that disappears before viewers can read it
- a rushed reveal or joke, or a hold that outlasts it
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
- anything that could pass for an ad: a studio void, illustration or generated image in the first 5s, a product cutout, star rating or Buy button as the opening, more than one void shot, or a logo ending
- the channel grade on a record, screenshot or Google imagery, or own footage left ungraded
- a film beat that wraps type in a card, a big number without its `Proof` line or its place and period, emoji in place of line icons, more than one accent color, or the music drop used more than once

### 9. Render and deliver
Before the final render, run the polish pass (style guide, Polish pass) on the storyboard stills. Then run the word-reference check in `references/toolchain.md` and, if the last cut changed since the critique loop, one more independent review. Render per `references/toolchain.md` and verify with `ffprobe` (1080x1920, 30fps, duration matches the take) and loudness at about -14 LUFS. Also deliver `out/thumb.png`, built as a `Thumb` still that is also frame 0 of `Main` and checked as a 3:4 grid tile (story template, Titles and thumbnail) and `out/description.txt` with every source from `docs/sources.md` and the image credits from `docs/assets.md`. Report what you checked, including final scores, then send the files to Nam. Once Nam approves the final, propose one or two of its best settled stills for `references/visual_board/` and add them only on Nam's OK. Before posting, recheck anything time-sensitive the video states (a proposal's status, a pending vote, a deadline) and say whether it still holds.

Posting goes through Buffer: Nam uploads `final.mp4` into Buffer drafts (Buffer needs a public file URL, so local files can't be attached by API), then Claude can set the caption Nam gives, fix the YouTube draft's title and category (uploads default to the title "draft" and a wrong category; use News & Politics), and publish when Nam asks with `edit_post` mode `shareNow` plus `saveToDraft: false` (shareNow alone leaves a draft unsent). At least 72 hours after posting, compare the episode with the last five as described in `references/viral_formats.md` (Learn from each post) when Nam asks how it did or starts the next one.

Post captions are short and Nam usually writes them: a hook line with a dry aside, then hashtags. Sources and credits live in `out/description.txt` and on screen, not in the caption.

## Rules that make it feel right

1. The topic Nam gave is the topic of the video, start to finish.
2. Entertain first. If it could air on the news, rewrite it.
3. The viewer is the main character, doing what most people really do.
4. A clear point early, one insight worth having, three supporting facts at most. Fun without a point fails the same as facts without fun.
5. There's always a reason to watch the next 10 seconds, and the best detail comes late.
6. One running bit and one engine. The ending lands because of the opening.
7. Jokes exaggerate the situation, never the fact. Aim at whoever is pulling the trick, never at the people it happens to.
8. Everything stated as fact has a source, shown as a small, faint tag at the bottom left.
9. Real photos, footage and screens first, licensed stock second, generated illustration last and never as evidence.
10. Show, don't tell. The picture gets some of the punchlines.
