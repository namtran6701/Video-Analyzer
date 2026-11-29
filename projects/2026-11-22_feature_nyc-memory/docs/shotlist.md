# NYC memory film: shotlist (draft for approval)

- Style: [korean_school_style.md](../../../references/newyork_trip/korean_school_style.md). One compositing trick per shot, hard cuts on bar lines, bright and clean, B&W to color = memory coming back.
- Format: 1080x1920 (9:16), 30 fps. 20 of 22 clips and nearly every photo are vertical.
- Grid: 100 BPM, beat = 18 frames exactly, bar = 2.4s (72 f). 34 bars = **81.6s**.
- Story: arrive 2019 → the years living here → coming back Nov 2026 → the city from the plane window. No voiceover. The only text is small place callouts (no dates) with a leader line (36px min so it reads on a phone), plus the end card.
- Lane: all 2D (React + CSS masks, CSS 3D transform for the isometric shot). No R3F, no Blender.

| # | Bars | Time | Len | Assets | The trick (what's on screen, per beat) | Callout | Energy |
|---|---|---|---|---|---|---|---|
| 1 | 1-2 | 0.0-4.8 | 4.8 | `IMG_9186` ID card (cutout), `F5ED84B5` tiny cutout | Black void. Card slides in from the right (b1-2), a tiny 2019 photo cutout trails it (b3), card turns like a key (b5), keyhole iris opens onto shot 2 (b7-8) | none | 1 |
| 2 | 3-6 | 4.8-14.4 | 9.6 | `D3A062FA` Times Sq clip (base), `IMG_5324` (2021), `IMG_9682` (2023) | Same place, different years: rectangles from 2021 and 2023 paste in and swap on beats (bars 3-4). Bar 5: whole frame drops to B&W, people stay in color. Bar 6: color returns in sliding rectangles | Times Square | 2 |
| 3 | 7-8 | 14.4-19.2 | 4.8 | `F4A0D3BC`, `35AE70D1` | Two postage stamps on paper bg. Left stamp is a window to the backdrop; right stamp swaps between the 2019 Halloween shots in vertical slices, one per beat | First Halloween | 2 |
| 4 | 9-10 | 19.2-24.0 | 4.8 | `IMG_4014`, `IMG_7170`, `IMG_7145` | Same stamps, new backdrop. B&W photo inside the stamp, color backdrop; slices fill with color | none | 2 |
| 5 | 11-12 | 24.0-28.8 | 4.8 | `IMG_7721` subway clip | One-point perspective down the car. Clip plays; leader line draws from the doors, then a slow push | The train home | 2 |
| 6 | 13-14 | 28.8-33.6 | 4.8 | `71ABA2E6` street from above (red bus lane) | Isometric diorama on black: a cutout of the bus and people (freeze frame) grows strip by strip into a street, then the real clip fills in around it | — | 3 |
| 7 | 15-16 | 33.6-38.4 | 4.8 | `8237FF5B` Hudson, `39AA275E` sunset, `IMG_6460` fog, `IMG_7995` night sun, `IMG_7892` rocks | Shard collage: diagonal slices of the quiet moments slide in one per beat until the frame is full | The Hudson | 3 |
| 8 | 17-18 | 38.4-43.2 | 4.8 | `IMG_8248` cat clip, `61BEB56C` (cutout) | Home. Clip plays; a sticker cutout of the person on the floor pops in on the downbeat of bar 18. Energy drops | Home | 1 |
| 9 | 19-20 | 43.2-48.0 | 4.8 | `IMG_7670` car window at dusk, Nov 19 2026 | Back in the city. Clip runs; no text | none | 2 |
| 10 | 21-24 | 48.0-57.6 | 9.6 | `IMG_7685` Midtown upshot (day) + generated dusk version | The clock-tower beat: locked off, sky shifts day to dusk, windows light up in clusters on the beats, a bird crosses at bar 23 | Midtown | 3 |
| 11 | 25-26 | 57.6-62.4 | 4.8 | `IMG_7691` Radio City, `IMG_7702` (cutout) | Tilted sign: the neon letters reveal one per beat, then a sticker cutout of your friend pops on top | Radio City | 3 |
| 12 | 27-28 | 62.4-67.2 | 4.8 | `IMG_7711`, `IMG_7713`, `IMG_7714` dinner | B&W to color, then a warm wash; plates swap in rectangles on beats | Dinner | 2 |
| 13 | 29-30 | 67.2-72.0 | 4.8 | `IMG_3619` plane over Manhattan | B&W aerial, color spreads outward from the center | — | 2 |
| 14 | 31-34 | 72.0-81.6 | 9.6 | same, full color | Slow push; end card fades in at bar 32 and holds: **New York** | — | 1 |

Bars sum: 2+4+2+2+2+2+2+2+2+4+2+2+2+4 = 34 bars = 81.6s.

Not used: `IMG_7687` (clothing store), `DF9766D1`, `AF39BD7A`, `BC5D887A`, `BD6D839C`, `913A962A`, `IMG_2361`, `IMG_3255`, `IMG_7139`, `IMG_7837`, most of the Nov 20 set. Swap any in.

## Asset prep (needs your OK)

| Tool | Count | What for |
|---|---|---|
| Adobe remove background | 5 | Cutouts: ID card (1), 2019 photo (1), friend on floor (6), bus + people freeze (6), friend at Radio City (11) |
| Adobe generative expand | 0 to 3 | Only if a 4:3 photo needs more top/bottom to fill 9:16 without cropping faces |
| Image model (newest Gemini image) | 1 | Dusk version of `IMG_7685` with windows lit, for shot 10 |
| Lyria | 2 takes | Only if you don't supply the song (see below) |
