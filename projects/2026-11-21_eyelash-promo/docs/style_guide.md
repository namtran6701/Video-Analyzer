# Style guide: "breaking the grid" reveal (reference_vid_1.mp4)

720x1280 (9:16), 30 fps, 9.57 s, AAC stereo. Two acts: a zoomed-in editing screen-recording (the "how"), then a hard cut to a slideshow of finished photos (the "wow").

**The core idea:** a white rule-of-thirds grid sits over each product photo, and one or more grid lines bend to trace the subject's silhouette instead of running straight. The grid "breaks" around the hero. Act 1 shows the bending being done by hand with a pen tool; act 2 shows the result on 6 photos.

## Palette (sampled)

| Role | Hex | Notes |
|---|---|---|
| Border bg | `#FEFEFE` | near-white field behind the pattern |
| Pattern accent | `#F8B284` | peach/apricot asterisk-star repeat |
| Pattern blend | `#EAB592` / `#FBF1E3` | what the pattern reads as at small size |
| Grid + outline | `#FFFFFC` | warm white, ~3-4 px at 720w |
| Photo neutrals | `#D5D0CD`, `#DDD0CA`, `#C9A27B` | marble/travertine sets, warm beige to sand |
| Subject accent | `#8B443F`, `#8E593E` | deep red/brown hero; the only saturated color inside the photo |

Feel: warm neutrals, one rich hero color, one soft pastel pattern accent. Nothing cool, no black except the final 1-frame tail.

## Type

None. Zero on-screen copy. The only text is the editor UI (ruler, title bar) in act 1. The grid carries the brand look, not words. If we need a line for eyelashes, keep it to a single end card and match the restraint (thin sans or light serif, lowercase, small).

## Layout (act 2)

- Photo panel: centered 3:4, x 36-684, y 207-1069 of 720x1280 (90% wide, 67% tall). Pattern shows as a ~36 px frame left/right and ~207 px bands top/bottom. In 1080x1920: 972x1296 at (54, 312).
- Grid: 3 columns x 3 rows over the photo panel, warm white, thin.
- Breaking: the grid line nearest the subject leaves its straight path, wraps the silhouette, and rejoins. Reads like a die-cut sticker outline that is part of the grid.
- Subject sits on or near a thirds intersection, styled flat-lay or on a pedestal, hard directional light with long shadows.

## Shot lengths (frame-diff, exact)

| # | Start-end (s) | Dur | Frames | Content |
|---|---|---|---|---|
| 1 | 0.00-1.73 | 1.73 | 52 | screen-rec, extreme close-up, pen tool bending a grid line along the subject |
| 2 | 1.73-3.17 | 1.43 | 43 | screen-rec, different section of the same image |
| 3 | 3.17-4.57 | 1.40 | 42 | screen-rec, third section (corner detail) |
| 4 | 4.57-5.40 | 0.83 | 25 | result photo 1 (same image as act 1) **= the drop** |
| 5 | 5.40-6.23 | 0.83 | 25 | result photo 2 |
| 6 | 6.23-7.07 | 0.83 | 25 | result photo 3 |
| 7 | 7.07-7.90 | 0.83 | 25 | result photo 4 |
| 8 | 7.90-8.73 | 0.83 | 25 | result photo 5 |
| 9 | 8.73-9.57 | 0.83 | 25 | result photo 6 |

Rhythm: three slow shots (~1.4-1.7 s, getting shorter) then six locked 25-frame shots. Act 2 swaps exactly every 2 beats at ~144 BPM. Average 1.06 s.

## Transitions

All hard cuts, 0 frames. No wipes, no dissolves, no zooms between shots. Act 1 → act 2 is a scale jump: from 150% zoomed crop straight to the full framed photo. That jump is the payoff.

## Camera moves

- Act 1: static framing on the zoomed canvas. The only motion is the cursor dragging Bezier handles, so the line visibly bends over ~1 s per shot (ease-out, handle snaps into place).
- Act 2: fully locked. No push-in, no parallax. Stillness sells "finished."

## Texture

Clean digital. No grain, no vignette, no glow. Act 1 keeps the editor chrome (blue path lines, anchor points, ruler) as authenticity texture. Act 2 has a subtle 1-2 px drop shadow under the white outline only.

## Text in/out

N/A (no text).

## Audio

- Track: trendy beat-driven music, ~144 BPM (or 72 half-time), no voiceover, no added SFX.
- 0.0-3.5 s: bright top end (hats, vocal chops/sparkle), light bass. Plays under the "work" shots.
- 3.55-4.55 s: breakdown. Highs drop out, near silence at 4.05-4.20 (a ~4-frame gap). Tension before the reveal.
- 4.57 s: cut to the result. Full drop lands at 4.65-4.75 (bass + highs peak, loudest moment, 100%). Cut leads the hit by ~3-5 frames, which feels intentional (eye first, ear confirms).
- 4.6-9.5 s: full beat. Each photo swap sits on a kick/snare every 2 beats. Brief dip at 6.5-7.0 s (fill), back in at 7.0.
- Loudness: mean -15.3 dB RMS, peak -1.0 dBFS. Crest ~5.2 (compressed, social-loud).

## Do / don't

1. **Do** make the grid itself the hero device: white thirds grid, one line bending around the subject. Don't add separate outlines, arrows, or callouts.
2. **Do** split it into a slow "process" act (close-up, cursor bending the line) and a fast "result" act. The reveal must land on the music drop.
3. **Do** lock act 2 to 25 frames per photo on the beat, hard cuts, no motion.
4. **Do** keep palette to warm neutrals + one rich hero color + one pastel pattern border. Don't use saturated backgrounds behind the subject.
5. **Don't** add on-screen copy, logos, or transitions mid-video. Restraint is the style.
6. **Don't** reuse the reference's subject, pattern motif, or brand board. Swap the asterisk pattern for our own motif.

## Eyelash translation notes (for the shotlist)

- Subject: lash trays, single lash strips, a close-up eye with lashes, a lash wand/tweezer, packaging. The bent grid line wraps the lash curve or the eye contour. A curling lash line is a great match for a Bezier bend.
- Act 1 close-up: extreme macro of the lash strip with the pen tool tracing the curl.
- Pattern border: our brand motif (e.g. a small lash or sparkle repeat) in a pastel brand tone.
- Photos: see Assets below.

## Assets (from `projects/2026-10-25_promo_amber-lashes/public/`)

Brand: Amber Lashes. Copy the files into this project's `public/` at build time.

**Grid-break photos (act 2). Use the clean crops first, since they have no baked-in text:**

| File | Size | Why |
|---|---|---|
| `crops/bold.jpg` | 1288x1288 | dramatic volume, strong lash curve to wrap |
| `crops/natural.jpg` | 1288x1288 | single-eye macro, cleanest silhouette |
| `crops/wispy.jpg` | 686x686 | wispy spikes, very graphic outline (low-res, keep it small in frame) |
| `crops/hero.jpg` | 1652x1078 | both eyes, symmetric (landscape, crop to 3:4) |
| `crops/natural2.jpg` | 1932x1004 | both eyes, natural set |
| `crops/collageA.jpg` | 1636x980 | deeper skin tone, adds range |
| `crops/detailB.jpg` | 688x680 | blue eye, volume |
| `photos/ab3575d8.jpg` | 1733x2600 | top half is clean, portrait, bold set |
| `photos/cd71f446.jpg` | 1721x2295 | clean, two frames, brown eyes |

**Act 1 close-up source (needs resolution for a 150% zoom):** `photos/06adbc83.jpg` (2600x2600, top half "wet set") or `crops/bold.jpg`. The pen-tool line traces the upper lash line or lash tips.

**Avoid for the grid:** most `photos/*` have baked-in "Before/After", set-name script, and handle overlays. They clash with the no-text rule. Usable only if cropped past the text.

**Clips (`clips/*.mov`, 1080x1920, 5-14 s):** before/after selfie videos. The reference has no live video, so leave them out, or use one as an optional tail after the photo run (it breaks the 25-frame rhythm, so it needs a reason).

**Fonts:** `fonts/` has Cormorant Garamond (400/500, italic) and Jost (400/500), already brand-matched. Only needed for an optional end card.

**Music:** `music_a.wav` / `music_b.wav` (Lyria, from the Oct promo) exist but weren't cut for a pre-drop gap at 4.57 s. Plan on new samples.

**Style mismatch to solve:** the reference has warm marble studio sets. Ours are real salon selfies on a turquoise pillow. Fixes: crop tight to the eye and skin so the pillow mostly disappears, apply a warm grade to all photos so they match, and let the pastel pattern border carry the "designed" feel.

## Open brief (answer before the shotlist)

1. Pick which 6 of the photos above go in act 2 (or let me choose).
2. Duration and ratio (reference: 9.57 s, 9:16).
3. Brand colors, pattern motif for the border, logo/end card or none.
4. Music: 3 contrasting Lyria samples with the pre-drop gap, or a licensed track.
5. Voiceover: default none.

## Reference files (`references/Eyelash/`)

- `reference_vid_1.mp4`: the reference
- `contact.png` (2 fps), `contact4.png` (4 fps): rhythm at a glance
- `trans.png`: per-frame sheet of the act 1 → act 2 cut
- `key3.png`: key frames (act 1 pen tool, act 2 results)
- `frames/`: every frame at 4 fps
