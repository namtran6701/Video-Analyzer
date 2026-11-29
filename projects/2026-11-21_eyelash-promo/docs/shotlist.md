# Shotlist: Amber Lashes grid-break reel

1080x1920 (9:16), 30 fps, 12.333 s = 370 frames (295 film + 75-frame end card). No VO. Only copy: a small `@amberlashes.nc` watermark inside the photo area until the end card, and the end card itself. Style rules: `style_guide.md`.

**Device:** a white 3x3 grid (`#FFFFFC`, 4 px at 1080w) over each photo. The lower-third grid line peels off its track, arcs over the lash tips from corner to corner, and rejoins. Lashes sit over the grid, so the straight lines read as behind them.

**Frame (act 2):** centered 3:4 photo panel, 972x1296 at x 54, y 312 (same proportions as the reference). Border: ivory `#F7F2EA` with a champagne `#C9AE82` lash-fan motif tiled 60 px apart. A 2 px soft shadow sits under the bent line only.

**Grade:** matched set (`scripts/prep_photos.py`): turquoise pillow neutralized, then each photo's skin midtones pulled 80% toward one warm Lab target (hue 58°, chroma 25) and lightness 60% toward L 65, then one shared S-curve with lifted blacks. Result: hue 59-62°, chroma 24-29 across all six.

## Photos (source: `amber-lashes/public/photos/`, crops exclude baked-in text)

| P | File | Crop x,y,w,h (src px) | Look |
|---|---|---|---|
| 1 | `ab3575d8.jpg` | 0, 0, 1080, 1440 | bold volume, brown eyes (also act 1 source) |
| 2 | `06adbc83.jpg` | 1350, 0, 1000, 1333 | wet set, blue eyes |
| 3 | `a89ae0d6.jpg` | 975, 1300, 957, 1276 | natural set, deep skin tone |
| 4 | `2bbb27a9.jpg` | 1200, 1295, 750, 1000 | wispy natural, blue eyes |
| 5 | `e6e89012.jpg` | 610, 0, 980, 1307 | wet set, blue eyes |
| 6 | `cd71f446.jpg` | 100, 1150, 859, 1145 | classic, brown eyes |

Lash-tip anchors are hand-placed per photo (`scripts/trace_lashes.py`) and joined with a G1 cubic spline that leaves and rejoins the track flat.

## Shots

| # | Time (s) | Dur | Frames | Visual | Text | Camera | Trans in | Audio |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000-1.767 | 1.767 | 53 | P1 zoomed, outer corner. A straight white grid line crosses the eye. The cursor grabs it and peels it off its track up onto the lash tips (blue path, anchors, handles visible). | none | locked | cold open | song groove |
| 2 | 1.767-3.067 | 1.300 | 39 | Same canvas, middle of the lash line, with editor title bar + ruler. The peel continues along the longest lashes. | none | locked | hard cut (beat) | groove continues |
| 3 | 3.067-4.767 | 1.700 | 51 | Inner corner: the peel runs down past the inner corner and rejoins the straight track. Click at frame 129 (beat) commits the path; the editor overlay fades, leaving the clean curve. In act 1 the moving line passes behind the eye (lid-to-lid matte), never across the iris. | none | locked | hard cut (bar) | bass drops out for the bar |
| 4 | 4.767-5.600 | 0.833 | 25 | **Reveal:** P1 full, framed on the pattern border, bent grid line hugging the lashes | none | locked | hard cut (150% → full frame jump) | **bass returns** on the cut |
| 5 | 5.600-6.467 | 0.867 | 26 | P2 framed, line traces the wet-set spikes | none | locked | hard cut | on beat (every 2 beats) |
| 6 | 6.467-7.300 | 0.833 | 25 | P3 framed | none | locked | hard cut | on beat |
| 7 | 7.300-8.133 | 0.833 | 25 | P4 framed, line traces the wispy spikes | none | locked | hard cut | on beat |
| 8 | 8.133-9.000 | 0.867 | 26 | P5 framed | none | locked | hard cut | on beat |
| 9 | 9.000-9.833 | 0.833 | 25 | P6 framed | none | locked | hard cut | on beat |
| 10 | 9.833-12.333 | 2.500 | 75 | End card in the look of Amber's booking post: paper panel, faint champagne grid, lower line arched over the type | BOOK YOUR LASHES / WITH AMBER, @amberlashes.nc, Magic Lash Studio · Winston-Salem, NC | locked | hard cut | on the bar line; 1 s fade |

Total: 53 + 39 + 51 + 25 + 26 + 25 + 25 + 26 + 25 + 75 = 370 frames = 12.333 s. Final file carries artist/copyright metadata.

## Audio plan

- Song: `references/Eyelash/YTSave.to_YouTube_Media_JJx_WQXOeK0_...mp4` from 0:38.000, native 140.1 BPM (not stretched). Cuts are placed on its measured beats: every 2 beats in act 2, the bass dropout bar (src 41.06) on shot 3, the bass return (src 42.75) on the reveal.
- The 0:38 start is a whole second so the client can line the song up in Instagram's music picker on the no-sound version.
- Cut with ffmpeg (1 s tail fade), mixed with `mix.mjs` to -14 LUFS. No SFX.
- Earlier Lyria take A cut (`scripts/conform_music.py`) kept as `deliverables/..._9x16_lyria.mp4`; it predates this retime.

## Build

Remotion project in this folder (pinned `remotion@4.0.538`, workspace install from the repo root). Act 1 and act 2 are SVG-over-image in React. Render to `out/`, final copy to `deliverables/2026-11-22_eyelash-promo_9x16.mp4`. Then `ffmpeg -c copy` adds title/artist/copyright tags. Also delivered: `_nosound.mp4` (the version for Instagram, song added in-app) (same picture, no audio track) and `_thumbnail.png` (`Cover` composition: p1 reveal with a "LASHES BY AMBER" label, safe in the 3:4 profile-grid crop).
