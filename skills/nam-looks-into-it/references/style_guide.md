# Style Guide: Nam Looks Into It

Vertical, local, evidence-first. The viewer should finish knowing where this is, what the records say and where that came from. The channel skin (palette, fonts, sign-off) lives in `assets/remotion/tokens.ts`; this file sets the roles and rules.

## Format

- 1080x1920, 30fps, ~60s. One `Composition`. Captions burned in (most vertical viewing is muted).
- Safe zone per motion-studio: keep type, labels, tags and faces out of the top 10%, the bottom 20% and the right 12%. Backgrounds and imagery can bleed.
- Caption band per motion-studio `references/voiceover.md`: bottom band 62–78% of the height. Reserve it before laying out any scene.
- Source tags sit at the true bottom-left of the frame (see Source tags). Place labels and chart annotations use the middle 12–60% of the frame.

## Pace

- Brisk narrator pace, ~175 wpm, from the script and the voice prompt. Don't speed up the audio file.
- Base visual changes every 1.5–2.5s; an overlay, C15 snap or C16 gag lands in between. Dense, never cluttered: one thing to look at per moment.
- The hero visual holds 3–6s while the finding lands. Record screenshots hold just long enough to read the highlighted part.
- Cut on the stressed word (the number, the place, the agency). No frame sits unchanged for more than ~2.5s outside the hero hold.

## Tone

Borrowed from Fireship-style explainers: speed, deadpan delivery and visual punchlines. Not the code editor or dark-theme look.
- **No intro.** The first sentence is the hook. No "hey guys", no channel name.
- **Deadpan asides.** State the fact straight, then let a dry half-sentence or a C16 gag land the irony ("The fix? A second committee.").
- **Skeptical of the response.** Every episode asks what the government actually did about it, and judges that by records: budgets, votes, timelines, outcomes. When it got it wrong, show the receipt plainly. When something actually helped, say so in one line and move on.
- **Every jab rests on a record.** Mockery targets documented decisions, spending and outcomes. No claims of motive, corruption or intent the records don't show. Named officials get criticized for documented actions only.
- **Punch up.** Agencies, councils and decisions are fair game. Residents, victims and people complaining never are.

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

Two faces, never a third: a sturdy display/label face for labels, numbers and cards, and the UI face for captions and source tags. Numbers use tabular figures. Big numbers always carry their unit and period in smaller type beside or under them ("412 crashes, 2023–2025").

## Source tags

Every shot built from a source carries one: records, dashboards, maps, data layers, public photos, Getty images, the satellite imagery. This is the channel's promise that nothing is made up. It is a footnote for viewers who pause to check the data, not something everyone should notice. The evidence, the highlight and the captions carry the story; the tag stays out of the way.

- Position: true bottom-left, 5% from the left, bottom edge 3.5% above the frame bottom (Nam's choice, Dec. 2026, knowing app overlays may cover it while playing). Same spot on every shot.
- Content, one line: "Source: " plus publisher and record, with the page, table or period if it fits ("Source: City of Raleigh, 311 Service Requests, 2023–2025"). Separate parts with commas, not middle dots. For images, the credit line the license asks for ("Photo: NCDOT", "Getty Images / photographer"). Links and full citations go in `docs/sources.md` and the video description, not on screen.
- Style: UI face, regular weight, about 1.15% of frame height (~22px at 1080x1920), `text` at 55–60% opacity, no pill, no box, no icon, a soft 1px shadow only so it survives on light records. This deliberately overrides motion-studio's 36px type floor: the tag is meant to be legible when paused, not read at a glance.
- Appears with the shot, cuts with the shot, never animates, never covers the part of the evidence being read.
- The full link and citation for every tag goes in `docs/sources.md` and the video description.
- A generated image gets "Illustration" in this slot instead of a source.

## Charts and maps

- Build hero charts from `kit/charts.tsx` (`Bars`, `Line`, `BeforeAfter`, or `Hero` for one number). They take place, period and units as required props and throw without them, size type to fit, and land each reveal on its word. Hand-build a chart only when none of them can show the finding, and note why in the shotlist.
- One message per chart. The finding gets `finding`; everything else `context`.
- Title states the takeaway in plain words; axis labels name units; the period and place are on the chart, not just in narration.
- Start bar axes at zero. Label values directly instead of using a legend.
- Map layers: the measured geography is labeled ("Census tracts, Wake County" vs "City limits"). Dots or areas come from the downloaded dataset, filtered exactly as `docs/sources.md` says.
- Satellite imagery is context, not evidence: it shows where, the records show what.

## Transitions and motion

- Hard cut on the word is the default.
- The C1 zoom is continuous: one Earth Studio camera move, or on the fallback a globe-to-flat handoff that is the only cross-fade in the video (6 frames).
- Before-and-after uses a wipe (C5). No other wipes, no whip pans, no glitch.
- C15 snap punch-ins and C16 gag cutaways are hard cuts or 4–6 frame snaps, never fades.
- Overlays pop in with a small overshoot via motion-studio's `snappy` preset; nothing animates out, everything leaves on the next cut.
- **Locked camera.** Screenshots, records, line crops, photos and aerials sit still for their whole shot. No push, no drift, no scroll, no Ken Burns, and no motion-studio `drift()` on holds; this overrides motion-studio's "holds never sit dead still" rule. Every per-frame scale or sub-pixel move on text and fine detail reads as shake on a phone. The frame changes by cutting on the stressed word and by overlays (highlight, box, label, number) landing on top. To show a different part of the same record, hard-cut to a new framing. The only camera moves in an episode are the C1 zoom, the C14 tilt and C15 snaps; none of them move during a hold.
- Keep transforms on whole pixels: round positions, and scale images once to their final size rather than animating `scale` on them.

## Asset rules

In priority order. Log every file in `docs/assets.md` with source URL, owner, license, credit line and the rows that use it.

1. **The records themselves.** Screenshots of the dataset, dashboard, map, meeting packet or report the finding comes from. Captured fresh per `toolchain.md`, never redrawn from memory.
2. **Federal public domain.** Fallback for aerials and maps when Google can't be used (see Google Earth and Google Maps). Works of U.S. federal agencies (NASA, USGS, NOAA, FEMA, USDOT/FHWA, Census, NPS, EPA) are public domain. Use with credit anyway. Library of Congress and National Archives items only when marked "no known restrictions".
3. **City, county and state images.** Not automatically free: copyright in state and local government works varies by state and by page, and many official sites carry contractor or stock photos. Use one only when the page states a license or public-domain dedication, or the city grants permission (city communications office). Record which. If unclear, list it for Nam to decide.
4. **Open-licensed images.** Wikimedia Commons and similar with a public-domain or CC license. CC BY / BY-SA need the exact credit line on screen in the source tag.
5. **Getty.** Through motion-studio's `references/stock.md` and the `getty-images` notes. Editorial images of real local places and events suit news and commentary; creative images suit generic b-roll. Nam decides and confirms each license.
6. **Generated images (genmedia-assets).** Last resort, for abstract or generic illustration only (a generic commute, a concept). Never a real place, person, event, document or satellite view, never presented as evidence, always tagged "Illustration".
7. **Gag cutaways (C16).** Memes, reaction images and short movie or TV clips used as commentary punchlines, never as evidence. Keep each under 1.5s, mute or replace any music in the clip, and log its origin in `docs/assets.md`.

Real photos, records and satellite imagery are never generatively expanded, filled or upscaled; reframe with a blurred backing, a crop or a split (`toolchain.md`, Studio tools).

## Google Earth and Google Maps (first choice for aerials and maps)

Google Earth, Earth Studio and Google Maps are the default for the C1 zoom, aerials and map bases; NASA and USGS imagery (`city_zoom.mjs`) is the fallback. Per Google's Geo Guidelines (about.google/brand-resource-center/products-and-services/geo-guidelines/, read Dec. 2026), editorial and educational online video may use them without permission, even when monetized, on these terms:
- **Attribution on screen.** Render Earth Studio exports with its attribution on (Google Earth logo plus providers burned into the frames) and never crop, cover or dim it more than 25%. The source tag stays the standard small, faint size and reads "Imagery: Google Earth"; the full provider list goes in the description (`credit` field in `sources.json`). Nam rejected an oversized Google tag. Without burned-in attribution (Maps screenshots), the tag names Google and the providers exactly as shown, still standard size.
- **Annotations yes, alterations no.** Outlines, pins, labels, arrows and data layers on top are fine. No recoloring, heavy dimming (keep any dim at or under 25%), compositing in fake features, or generative edits.
- **Satellite counts as Google Earth.** Google Maps satellite view follows the Earth rules; the standard map view is the Maps rules. Street View only as a screen recording of someone using it as-is; never screenshot it.
- **Earth Studio projects are registered** with Google (license form on the Earth Studio site) before export. Nam owns the account; Claude never signs in for Nam.
- **Never in ads.** No Google imagery in paid promotion, boosted posts or sponsor reads. If an episode is boosted or sponsored, swap to the NASA/USGS fallback first.
- **No API-pulled tiles** (Map Tiles API, Static Maps) in the video until the Google Maps Platform terms are checked for that use. Use Earth Studio exports or screen captures of Google Earth or Maps instead.

## Audio

- The narrator voice on top, clean and consistent. Light noise cleanup only if needed.
- A quiet, steady bed (Lyria per genmedia-assets, or a licensed track) ducked well under the voice.
- SFX: a whoosh on the zoom and C15 snaps, a light tick on labels and the finding reveal, and a comedic sting (record scratch, buzzer, sad horn) on a C16 gag when it earns it. One sting every 15s at most.
- Loudness about -14 LUFS per motion-studio.

## Design principles (nam-design-principle)

Nam's design system applies to every frame. Read `~/.claude/skills/nam-design-principle/SKILL.md` and its `foundations.md` (writing, motion, backgrounds) and `components.md` (cards) at step 2; it is manual-only, so read the files directly. Where it conflicts with this guide, this guide wins only on format (9:16, safe zones, captions); on look and copy, the principles win. What it means on screen:

- **No colored accent stripes and no tinted boxes.** C8 labels and number callouts are plain bold type on the frame with a soft dark text shadow for contrast; color the key line with the role color. No pill, no colored wash, no border behind labels: Nam reads tinted boxes as AI-generated. Cards (C12) stay rare.
- **No middle dots** in on-screen text, labels or tags ("11 market days · 2023"). Use commas, a line break, or a smaller second line.
- **Copy:** no "quiet" or "real" as filler, no two-word sentences, no eyebrow label stacked above a card's main line, no made-up stats. Emphasize 1–3 key words in `finding`, never a whole sentence.
- **Not everything in a card.** Evidence sits full frame; cards are for the C7 number and the C12 takeaway.
- **Surfaces:** no glows behind numbers, no cream backgrounds, no dithering, no sparkle icons, no pulsing dots.
- **Motion:** it communicates, never decorates. No fades on overlays (pop or hard cut), no heavy bounce, nothing ambient near what the viewer is reading.
- **No dead space:** a frame with an empty half gets the evidence or the place back in it, not more text.

## Animation variety

- Give each beat its own visual idea. A signature animation (a tow truck, a stamp, a pin drop) appears once, on the line it best supports; repeating it across beats reads as lazy.
- Prefer small built props that act out the claim (a flip clock for a time cutoff, a form being signed for a paperwork rule, a bill printing for a fee) over generic icons.

## Framing and imagery

- Frame the finding at the level the record covers. A citywide rule is told citywide; a single neighborhood, street or business appears only when the finding is about it, or it reads as if the rule applies only there.
- Photos should show the episode's city. An out-of-town stand-in (a generic sign photographed elsewhere) is a last resort, and its tag names where it was taken.

## Do / Don't

**Do**
- Locate the city in the first 3–5 seconds.
- Put a small bottom-left source tag on every sourced shot.
- Show the limit on screen, not just in narration.
- Keep one hero visual and give it time.
- Show what the government did about it, with its source tag.

**Don't**
- Don't let a gag carry a fact, or aim one at residents.
- Don't show a number without place, period and units.
- Don't use generated images for anything real.
- Don't crowd the frame: one label set per shot, and labels go on the thing they name.
