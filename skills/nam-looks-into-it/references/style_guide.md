# Style Guide: Nam Looks Into It

Vertical, local, evidence-first. The viewer should finish knowing where this is, what the records say and where that came from. The channel skin (palette, fonts, sign-off) lives in `assets/remotion/tokens.ts`; this file sets the roles and rules.

## Format

- 1080x1920, 30fps, ~60s. One `Composition`. Captions burned in (most vertical viewing is muted).
- Safe zone per motion-studio: keep type, labels, tags and faces out of the top 10%, the bottom 20% and the right 12%. Backgrounds and imagery can bleed.
- Caption band per motion-studio `references/voiceover.md`: bottom band 62–78% of the height. Reserve it before laying out any scene.
- Source tags sit top-left, just under the 10% line (see Source tags). Place labels and chart annotations use the middle 12–60% of the frame.

## Pace

- Nam's natural pace, ~130 wpm. Don't speed up the audio.
- Base visual changes every 3–5s; an overlay (label, box, arrow, number) lands every 2–3s on top. Slower than a meme edit, never static.
- The hero visual holds 4–8s while the finding lands. Record screenshots hold as long as the viewer needs to read the highlighted part.
- Cut on the stressed word (the number, the place, the agency). No frame sits unchanged for more than ~4s unless the viewer is reading.

## Layouts

| Layout | When |
|---|---|
| Full-frame visual | Zoom, hero visual, evidence. Default for voice-only episodes. |
| Nam full frame | Hook or takeaway when Nam recorded on camera. Captions still on. |
| Split: visual top 58%, Nam bottom 42% | Explaining a record while Nam talks to camera. The visual keeps its source tag. |
| Nam cutout over visual | Short asides. Cutout via `image_remove_background` on a still or a keyed clip, lower-left, never covering the evidence's key part. |

## Palette roles

| Role | Use |
|---|---|
| `bg` | Cards, chart backgrounds, letterbox around screenshots. Deep ink, not pure black. |
| `text` | Labels, cards, captions. |
| `finding` | The one color that means "this is the answer": the key bar, the hotspot, the new value, the highlighted phrase. Used sparingly. |
| `context` | Everything compared against the finding: other bars, other years, background data points. Muted. |
| `alert` | The problem itself where a warning reads right (crash points, flooded blocks, a red box on a record). |
| `boundary` | City outline and pin on satellite imagery. Must read on both green and grey imagery. |

Source screenshots and public photos keep their own colors. Brand colors touch only overlays, cards and charts.

## Type

Two faces, never a third: a sturdy display/label face for labels, numbers and cards, and the UI face for captions and source tags. Numbers use tabular figures. Big numbers always carry their unit and period in smaller type beside or under them ("412 crashes · 2023–2025").

## Source tags

Every shot built from a source carries one: records, dashboards, maps, data layers, public photos, Getty images, the satellite imagery. This is the channel's promise that nothing is made up.

- Position: top-left, inside the safe zone, about 5% from the left and just under the top 10%. Move to bottom-left above the caption band only if the evidence's key part sits top-left.
- Content, two lines max: publisher and record ("City of Raleigh · 311 Service Requests"), then period and short link ("2023–2025 · data.raleighnc.gov"). For images, the credit line the license asks for ("Photo: NCDOT", "Getty Images / photographer").
- Style: UI face, ~2.2% of frame height, `text` at 90% on a `bg` pill at ~70% opacity, small source-type icon (document, chart, map, camera) before it.
- Appears with the shot, cuts with the shot, never animates. Must be readable at phone size.
- The full link and citation for every tag goes in `docs/sources.md` and the video description.
- A generated image gets "Illustration" in this slot instead of a source.

## Charts and maps

- One message per chart. The finding gets `finding`; everything else `context`.
- Title states the takeaway in plain words; axis labels name units; the period and place are on the chart, not just in narration.
- Start bar axes at zero. Label values directly instead of using a legend.
- Map layers: the measured geography is labeled ("Census tracts, Wake County" vs "City limits"). Dots or areas come from the downloaded dataset, filtered exactly as `docs/sources.md` says.
- Satellite imagery is context, not evidence: it shows where, the records show what.

## Transitions and motion

- Hard cut on the word is the default.
- The C1 zoom is continuous. Its globe-to-flat handoff is the only cross-fade in the video (6 frames).
- Before-and-after uses a wipe (C5). No other wipes, no whip pans, no glitch.
- Overlays pop in with a small overshoot via motion-studio's `snappy` preset; nothing animates out, everything leaves on the next cut.
- Slow linear push (2–4%) on still photos and screenshots.

## Asset rules

In priority order. Log every file in `docs/assets.md` with source URL, owner, license, credit line and the rows that use it.

1. **The records themselves.** Screenshots of the dataset, dashboard, map, meeting packet or report the finding comes from. Captured fresh per `toolchain.md`, never redrawn from memory.
2. **Federal public domain.** Works of U.S. federal agencies (NASA, USGS, NOAA, FEMA, USDOT/FHWA, Census, NPS, EPA) are public domain. Use with credit anyway. Library of Congress and National Archives items only when marked "no known restrictions".
3. **City, county and state images.** Not automatically free: copyright in state and local government works varies by state and by page, and many official sites carry contractor or stock photos. Use one only when the page states a license or public-domain dedication, or the city grants permission (city communications office). Record which. If unclear, list it for Nam to decide.
4. **Open-licensed images.** Wikimedia Commons and similar with a public-domain or CC license. CC BY / BY-SA need the exact credit line on screen in the source tag.
5. **Getty.** Through motion-studio's `references/stock.md` and the `getty-images` notes. Editorial images of real local places and events suit news and commentary; creative images suit generic b-roll. Nam decides and confirms each license.
6. **Generated images (genmedia-assets).** Last resort, for abstract or generic illustration only (a generic commute, a concept). Never a real place, person, event, document or satellite view, never presented as evidence, always tagged "Illustration".

Real photos, records and satellite imagery are never generatively expanded, filled or upscaled; reframe with a blurred backing, a crop or a split (`toolchain.md`, Studio tools).

Never use Google Maps or Google Earth imagery: the Map Tiles API only allows short promotional videos about your own app.

## Audio

- Nam's voice on top, clean and consistent. Light noise cleanup only if needed.
- A quiet, steady bed (Lyria per genmedia-assets, or a licensed track) ducked well under the voice.
- SFX sparingly: a soft whoosh on the zoom, a light tick on labels and the finding reveal. Nothing comedic.
- Loudness about -14 LUFS per motion-studio.

## Do / Don't

**Do**
- Locate the city in the first 3–5 seconds.
- Put a source tag on every sourced shot.
- Show the limit on screen, not just in narration.
- Keep one hero visual and give it time.

**Don't**
- Don't use memes, reaction images or comedic stings.
- Don't show a number without place, period and units.
- Don't use generated images for anything real.
- Don't crowd the frame: one label set per shot, and labels go on the thing they name.
