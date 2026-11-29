# Review log

## Pre-review self checks (drafts 1-2)
- Draft 1: white logo SVG carried a black background box → made `storewalk_logo_white_clean.svg`. Composer close-up cropped the prompt → camera 2.2x, recentred. Log moment too far away → camera 1.6x on the tool rows. Orbit thumbs bunched on the left → even arc 125°-415°, bottom arc left free for captions.
- Draft 2: hero caption overlapped the gallery during scroll → phrase 2 caption moved to the top band (clear of the gallery at camera y 380). UI fade after push-through 10f → 5f.

## Audio (draft 3)
audiocheck: no stale files, render audio = mix.wav in sync, all 37 cues sound. Loudness -14.1 LUFS, true peak -1.4 dB.

## Round 1 (draft 3, fresh reviewer)
Hook 5 · phone readability 4 · sound-off 6 · motion 5 · variety 7 · composition 5 · depth 6 · brand 8 · polish 5 · captions 5.
Worst 3 and fixes (draft 4-6):
1. 13.2-13.7s split frame / pill over tool rows → bubble appears on the click, camera pulls straight back by f132, pill clears before rows (rows from f134, 8f stagger).
2. 18.4s hard cut into the photo → photo #8 expands out of its own card over the gallery as smoke fades in (HeroDemo now spans b24-52, no cut). Cursor visits #9, then clicks #8.
3. Dead/empty frames → name-stack chat window 0.66→0.9 scale; end logo push doubled; send close-up reframed to show the prompt end + send button.
Also: card type 68→96, punch 116→150, lead 44→56, tagline 46→64; ladder galleries cropped in (window scale 0.86→1.12).

## Round 2 (draft 6, fresh reviewer)
Hook 4 · phone 6 · sound-off 7 · motion 6 · variety 7 · composition 6 · depth 6 · brand 8 · polish 5 · captions 6.
Worst 3 and fixes (draft 7):
1. 18.8-20.8s dead hold on photo #8 → push to 1.38x on the shelf on b48, lime "EMPTY FACINGS" outline wipes on at b50.
2. Captions on type/UI → shot 3 caption off (repeated the stack); gallery camera 1.2→1.13 at y 340 so the gallery header clears the top band.
3. Blank loading states → ladder galleries start mostly loaded (t0 -0.22s); lime blocks on wave words wipe in behind the letters instead of before them; send-to-reply swing 4f faster.
Also: open fades in in 0.25s with the logo spring at t=0; end logo push 0.06%/f; name-stack window gets a heading.

## Round 3 (draft 8, fresh reviewer)
Hook 4 · phone 6 · sound-off 7 · motion 6 · variety 7 · composition 6 · depth 6 · brand 8 · polish 6 · captions 6.
Worst 3 and fixes (drafts 9-10):
1. Dead end 40.6-44.8s → tagline is eaten sooner (black tail ~0.5s), end logo push 0.09%/f plus drift, "in Claude" pill pulses on b108.
2. Weak hook → 1.2s cold open on photo #8 with the lime "EMPTY FACINGS" outline, hard cut to the logo on b3 (thump SFX).
3. Empty frame at 13.4-13.8s → camera swings via the sent bubble (820,140 @1.7x) before the tool rows; "Searching Store Walk" pill bigger and centred.
Minor: orbit thumbs start at 60% radius, off the digits.

## User notes (after draft 10)
Use Claude's real logo; orbit images flashing; use the real Claude interface; resolution too low; show that mentioning "store walk" in the question invokes the connector.
Fixes (drafts 11-12): real claude.ai captures via the user's Chrome (dark theme) for composer, hero reply and all three rung replies; Claude spark SVG from the page; orbit thumbs flat (3D tilt was dropping layers); full-res drafts; prompt now "...from store walk" with a lime "calls the connector" highlight and a regenerated VO line "Just mention Store Walk in your question." (1 TTS take, user-approved).

## Round 4 (draft 11, fresh reviewer)
Hook 7 · phone 5 · sound-off 7 · motion 6 · variety 8 · composition 6 · depth 6 · brand 8 · polish 6 · captions 7 · sharpness 5.
Fixes (draft 12): send button becomes the search pill in place and travels to the tool row while the reply reveals (no empty frame); camera capped near capture resolution (composer ≤2.0x, gallery ≤1.9x); "calls the connector" tag 12px world; status line fades with the bubble under the top caption; close caption off (repeated the tagline); end card lime underline sweep; "Ultimately" caret no longer shows before the line types.

## User notes (after draft 12)
Don't open on the empty-facings shot; make audio match the flow; encourage uploads (more photos → richer library → insights for presentations); the 1,915 ring wasn't closed.
Fixes (draft 13, 49.6s): cold open removed (logo on frame 0 with a thump); full ellipse ring (ry 270, clear of the caption band); new beat b96-108: card "Every Upload Makes It Richer" + real Store Walk gallery with ADD STORE WALK clicked, three new walk cards landing, count 1,915→1,918; new VO line (user-approved, 1 take) "Keep uploading. Every walk makes the library richer, and every pitch sharper."; music re-conformed to 49.6s (fade from the tagline at 43.2s); SFX retimed (card #2 click 18.33s, upload click 40.67s + 3 pops, tagline ticks 43.6s) and cold-open hits removed. audiocheck passes, -14.1 LUFS.

## User question: heavy file but soft frames (after shipping)
Causes: CRF 16 + film grain made it 60 MB; softness came from Claude captures at ~1.7-1.9x pushed to ~2x with 3D tilt, 400px widget thumbnails, and JPEG-80 intermediate frames.
Redo: PNG intermediate frames; grain off; CRF 20, x264 slow (16.9 MB, 2.7 Mbps); claude.ai recaptured at 150% page zoom, 2x tiles stitched (composer 2000x610, replies 2240x1496 = 2 px per world unit) so pushes stay ≤1.9x; upload cards use full-size originals. Gallery photos remain the widget's own 400px thumbnails (as shown in the real app). Smoke shows faint banding without grain.

## User note: ending too generic (after thumbnail)
Replaced tagline-on-black + logo-on-white (b108-124) with a docking ending on the stage: Store Walk app icon tile and a clay Claude spark tile, lime connector draws, four real shelf photos ride it into Claude (spark pulses), tiles slide together and dock with a lime "+" badge and ring, names under each, soft disc behind, 3% push. "Just mention Store Walk" line dropped per user. SFX: swish 43.5s, 4 pops on arrivals, thump + click on dock 46.0s; tagline ticks removed. Thumbnail on frame 0 and as attached cover art kept.
