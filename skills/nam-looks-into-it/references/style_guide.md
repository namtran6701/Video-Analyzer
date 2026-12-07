# Style Guide: Nam Looks Into It

Vertical, local, evidence-first, and built on Nam's design system. The viewer should finish knowing where this is, what the records say and where that came from. The look is **nam-design-principle in light mode**: an Apple-style canvas, one card style, Inter, color only for meaning, icons and motion instead of sentences. The channel skin (role colors, radii, fonts) lives in `assets/remotion/tokens.ts`; this file sets the roles and rules. Every episode builds its own visuals for its own story; nothing here is a template to copy from a past episode.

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

Light mode only, values from nam-design-principle `foundations.md` and `data.md`. Color is for meaning; everything else is black, white and neutral grays.

| Role (`tokens.ts`) | Value | Use |
|---|---|---|
| `bg` | #f5f5f5 canvas | Frame background behind cards, charts and props |
| `surface` | #ffffff | Cards, record crops, props. One card style: `CARD` in `kit/layouts.tsx` (radius 24, hairline `separator` border, `shadow`) |
| `text` | #1d1d1d label | Titles, numbers, labels |
| `secondary` | #6e6e6e | Sub lines (units, place, period), axis labels, de-emphasized states |
| `separator`, `separatorStrong` | #dedede, #c7c7c7 | Hairlines, baselines, dashed thresholds, empty slots, "off" switches, non-finding seats |
| `fill`, `bubble` | #f1f1f1, #e9e9eb | Icon squares, placeholder lines, chat bubbles from the other side |
| `finding` | #2b6cb0 (chart-1) | The answer: key bar, new value, rolled number, underline mark. Used sparingly |
| `context` | #8a8a8a (chart-muted) | Everything compared against the finding |
| `alert` | #d92d20 destructive | Status only: a failure, a no, a strike-through. Never for emphasis |
| `success` | #16a34a | Status only: a yes, something that is on or passed |
| `boundary` | #63a4e8 | City outline on satellite imagery (reads on green and grey) |
| `onImage` | #f5f5f5 | Text set directly on aerials and photos (hook card aside) |

Status colors always pair with an icon or a word (`Mark`, "Failed"). Source screenshots and public photos keep their own colors.

## Type

One family: Inter, weights 400, 500 and 600 only (`fonts.ts`), sentence case everywhere, no uppercase labels. Titles and numbers at 600 with -0.02em tracking; sub lines at 400–500 in `secondary`. Numbers use tabular figures. Big numbers carry place, period and units in a short sub line. Size floors per `kit/zone.ts` (`MIN`) and data.md's video sizes: titles 56px+, values 36px+, axis text 28px+ (34px framecheck floor).

## Source tags

Every shot built from a source carries one: records, dashboards, maps, data layers, public photos, Getty images, the satellite imagery. This is the channel's promise that nothing is made up. It is a footnote for viewers who pause to check the data, not something everyone should notice. The evidence, the highlight and the captions carry the story; the tag stays out of the way.

- Position: true bottom-left, 5% from the left, bottom edge 3.5% above the frame bottom (Nam's choice, Dec. 2026, knowing app overlays may cover it while playing). Same spot on every shot.
- Content, one line: "Source: " plus publisher and record, with the page, table or period if it fits ("Source: City of Raleigh, 311 Service Requests, 2023–2025"). Separate parts with commas, not middle dots. For images, the credit line the license asks for ("Photo: NCDOT", "Getty Images / photographer"). Links and full citations go in `docs/sources.md` and the video description, not on screen.
- Style: UI face, regular weight, about 1.15% of frame height (~22px at 1080x1920), no pill, no box, no icon. On the canvas: `text` at 60% opacity, no shadow. On aerials and photos (`<SourceTag onImage />`): `onImage` at 70% with a small dark halo. Keep opacity under 0.75 so framecheck reads it as a tag. This deliberately overrides motion-studio's 36px type floor: the tag is meant to be legible when paused, not read at a glance.
- Appears with the shot, cuts with the shot, never animates, never covers the part of the evidence being read.
- The full link and citation for every tag goes in `docs/sources.md` and the video description.
- A generated image gets "Illustration" in this slot instead of a source.

## Charts and maps

- Build hero charts from `kit/charts.tsx` (`Bars`, `Line`, `BeforeAfter`). They take place, period and units, size type to fit, and land each reveal on its word. Hand-build a chart only when none of them can show the finding, and note why in the shotlist.
- To show a change between two values, make the change itself the animation: the new value first reaches the old one in `context`, then only the difference extends in `finding` while its label counts up and stops on the verified number on its word.
- Bars have 2px corners, a `separator` baseline, no gridlines unless a line chart needs them. The chart sits on the canvas, not in a card.
- One message per chart. The finding gets `finding`; everything else `context`.
- Title states the takeaway in plain words; axis labels name units; the period and place are on the chart, not just in narration.
- Start bar axes at zero. Label values directly instead of using a legend.
- Map layers: the measured geography is labeled ("Census tracts, Wake County" vs "City limits"). Dots or areas come from the downloaded dataset, filtered exactly as `docs/sources.md` says.
- Satellite imagery is context, not evidence: it shows where, the records show what.

## Transitions and motion

Motion communicates state; it never decorates (foundations.md, Motion). Every move keys to a spoken word.

- Hard cut on the word is the default between shots.
- The C1 zoom is continuous: one Earth Studio camera move, or on the fallback a globe-to-flat handoff that is the only cross-fade in the video (6 frames).
- Entrances: `pop()` in `kit/layouts.tsx` is an ease-out cubic over 0.4s with no overshoot; apply it with `enter(p)` (rise 18px, scale 0.97 → 1). No bounce, no spring overshoot, no fades on overlays. Nothing animates out; everything leaves on the next cut.
- State changes act out the claim on its word: something switches off, flips, fills, extends, prints, gets struck through or moves from one place to another. Short and eased (8–14 frames), landing on the word. One idea per beat; don't reuse a signature move across beats.
- Before-and-after uses a wipe (C5). No other wipes, no whip pans, no glitch.
- C15 snap punch-ins and C16 gag cutaways are hard cuts or 4–6 frame snaps, never fades.
- **Locked camera.** Screenshots, records, line crops, photos and aerials sit still for their whole shot. No push, no drift, no scroll, no Ken Burns, and no motion-studio `drift()` on holds; this overrides motion-studio's "holds never sit dead still" rule. Every per-frame scale or sub-pixel move on text and fine detail reads as shake on a phone. The frame changes by cutting on the stressed word and by overlays and props acting on top. The only camera moves in an episode are the C1 zoom, the C14 tilt and C15 snaps; none of them move during a hold.
- Keep transforms on whole pixels: round positions, and scale images once to their final size rather than animating `scale` on them.
- Give viewers time: hold each settled frame at least ~1.5s, and the hero at least 2s after its finding lands (data.md, Charts in video). If a beat can't breathe, add a pause to the voiceover at the row gap or merge shots, not faster cuts.

## Asset rules

In priority order. Log every file in `docs/assets.md` with source URL, owner, license, credit line and the rows that use it.

1. **The records themselves.** Screenshots of the dataset, dashboard, map, meeting packet or report the finding comes from. Captured fresh per `toolchain.md`, never redrawn from memory.
2. **Federal public domain.** Fallback for aerials and maps when Google can't be used (see Google Earth and Google Maps). Works of U.S. federal agencies (NASA, USGS, NOAA, FEMA, USDOT/FHWA, Census, NPS, EPA) are public domain. Use with credit anyway. Library of Congress and National Archives items only when marked "no known restrictions".
3. **City, county and state images.** Not automatically free: copyright in state and local government works varies by state and by page, and many official sites carry contractor or stock photos. Use one only when the page states a license or public-domain dedication, or the city grants permission (city communications office). Record which. If unclear, list it for Nam to decide.
4. **Open-licensed images.** Wikimedia Commons and similar with a public-domain or CC license. CC BY / BY-SA need the exact credit line on screen in the source tag. Official portraits of federal officials (for example U.S. Senate or House photographers) are federal works: download after Nam's OK, credit the photographer office in the tag, and use a real face instead of an initials or name card when a named official acts in the story.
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

The design system is the look, not a checklist bolted on at the end. Read `~/.claude/skills/nam-design-principle/SKILL.md`, `foundations.md` (color, type, layout, motion, icons, writing), `components.md` (cards) and `data.md` (Charts in video) at step 2; it is manual-only, so read the files directly. Where it conflicts with this guide, this guide wins only on format (9:16, safe zones, captions, the faint source tag); on look, copy, data and motion, the principles win.

- **Light canvas, one card style.** `bg` canvas, `surface` cards from `CARD`. Not everything goes in a card: charts, quotes and photos sit on the canvas; cards hold a single number, a control-like prop, a list.
- **Icons and motion over sentences.** Nam reads text-heavy frames as lazy. Labels are a word or a number; a line of on-screen copy is a short pull quote or a resource row, never narration retyped. Name things with universally readable icons in one line family (`kit/icons.tsx` is the base; draw what the episode needs in the same 48-unit, stroke-3 style), and status with `Mark`. Introduce an icon next to its word once, then let the icon alone name that thing in later shots. Real people appear as themselves (a licensed photo or official portrait), not an initials avatar.
- **No colored accent stripes and no tinted label boxes.** Labels are plain type. Emphasis on a record is a 6px `finding` underline or a 5px rounded `finding` box, not a highlighter wash.
- **No middle dots** in on-screen text, labels or tags. Use commas, a line break, or a smaller second line.
- **Copy:** sentence case, no "quiet" or "real" filler, no two-word sentence strings, no eyebrow stacked above a title (fold it into the sub line), no made-up stats. Emphasize 1–3 key words (600 weight plus underline), never a whole sentence.
- **Props behave like real UI.** Borrow interface conventions people already know (switches, chat bubbles, calendars, checklists, receipts, progress) so a prop reads instantly. Destruction gags (paper tearing and falling) read as cheap; Nam rejected one.
- **Surfaces:** no glows, no text shadows on the canvas, no cream backgrounds, no dithering, no sparkle icons, no pulsing dots, no gradients.
- **No dead space:** fill an empty half with the evidence, a prop or the place; rebalance side-by-side boxes. Framecheck warns on halves under 12% covered.
- **Captions** sit on `rgba(29,29,29,.82)` with radius 12 (`<Captions backing=... />`); they are the one dark element on the canvas.

## Animation variety

- Give each beat its own visual idea. A signature animation appears once, on the line it best supports; repeating it across beats reads as lazy. Showing the same prop twice is fine when the second shot changes its state and that change is the new fact.
- Design props fresh for each story. Ask what the claim would look like as a small piece of familiar UI or a physical object, and animate the one state change the narration states. Don't reuse a past episode's props unless the claim is genuinely the same kind.

## Framing and imagery

- Frame the finding at the level the record covers. A citywide rule is told citywide; a single neighborhood, street or business appears only when the finding is about it, or it reads as if the rule applies only there.
- Photos should show the episode's city. An out-of-town stand-in (a generic sign photographed elsewhere) is a last resort, and its tag names where it was taken.

## Do / Don't

**Do**
- Locate the city in the first 3–5 seconds.
- Name things with icons and numbers; let captions carry the words.
- Put a small bottom-left source tag on every sourced shot.
- Show the limit on screen, not just in narration.
- Keep one hero visual and give it time.
- Show what the government did about it, with its source tag.

**Don't**
- Don't let a gag carry a fact, or aim one at residents.
- Don't show a number without place, period and units.
- Don't use generated images for anything real.
- Don't crowd the frame: one label set per shot, and labels go on the thing they name.
- Don't retype the narration on screen, or stack sentences in cards.
