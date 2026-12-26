# Style Guide: Nam Looks Into It

Entertaining vertical shorts built on Nam's design system. The viewer should have a good time and leave with one thing they'd repeat to a friend. Use **nam-design-principle in light mode** for the canvas, cards, Inter, role colors and motion. The channel skin lives in `assets/remotion/tokens.ts`. Build visuals around the moment the story happens in. Records back it up.

## Format

- 1080x1920, 30fps, usually 60 to 90s. One `Composition`. Captions burned in (most vertical viewing is muted).
- Safe zone per motion-studio: keep type, labels, tags and faces out of the top 10%, the bottom 20% and the right 12%. Backgrounds and imagery can bleed.
- Caption band per motion-studio `references/voiceover.md`: bottom band 62–78% of the height. Reserve it before laying out any scene.
- Source tags sit at the true bottom-left of the frame (see Source tags). Place labels and chart annotations use the middle 12–60% of the frame.

## It must not look like an ad

Viewers swipe past anything that looks like it's selling something. A clean white void, a floating product, big two-tone type and a blue button are the language of ads, so the channel is built from real places and real paper instead. This section wins over anything below it.

- **Open on something real.** The first shot is something from the viewer's own life: a real photo, own footage, the actual screen, bill or message, or a map of the actual place, filling the frame. A government page, court filing or report is never the opening shot. No studio void, illustration or generated image in the first 5 seconds.
- **No sales furniture.** Never open on a product cutout, star rating, price card, shopping page or Buy button. If the story is about shopping, show the store, the shelf, the package or the complaint first. Later, use a screenshot of the actual page.
- **Real pages.** Show a record as the page it is: its letterhead, stamps, page edge and typeface, large enough to believe, then cut close to the line. Never retype a record line onto a blank canvas.
- **Mark it like a person would.** One hand-drawn pen circle or underline per record, clearly ours. Never add creases, stamps, stains or signatures the record doesn't have.
- **The void is for one number.** At most one studio-void shot per episode, for the punchline figure. Everything else sits on a photo, footage, a map, a page or a desk surface.
- **Illustration is support.** The character can act out what no photo or record can show, after the opening, inside a drawn setting and never as a cutout on white.
- **No brand ending.** Stop on the turn or the resource card. No lockup, logo or tagline.
- **Ad test.** Show the first frame and three random stills to someone for one second each. If any could be a store, bank or app ad, redesign it.

## Visual storytelling

The Boston examples below show how shots connect, not how to tell a story. Choose images and actions specific to the new episode.

- **Open on the hook happening.** The first frame performs the first sentence, with a real photo, footage, map or document (It must not look like an ad). Show the line a viewer would actually see on a listing, checkout, lease, or bill. Redact private details and label recreated screens. Keep the starting price and final required amount together when the comparison carries the answer.
- **Records are receipts.** Show one when seeing it is the punchline or nobody would believe the line otherwise. One or two document shots per episode is plenty; a run of pages is a slideshow. Everywhere else, the corner source tag does the job. Return to the opening moment at the end.
- **Show the stakes.** Pair an abstract cost with a familiar bill and calculate the gap. Label both periods and areas. A household anecdote and two public medians answer different questions. For a wait, an hourglass can count through one documented applicant’s experience. Attribute the case and keep any uncertainty about typical waits visible.
- **Let one object carry the idea forward.** In Boston an educator helped a toddler stack blocks. One block became a grid of 406 funded spots. The same grid filled to the reported enrollment threshold. Empty cribs would have suggested vacancies. Check what the image implies even with all words hidden.
- **Make the main number unmistakable.** Establish the denominator first. On “one,” light up a single child in a group of fifteen and let the eye find it. Keep the period and projection visible. A comparison of funding and a past waitlist cannot establish anyone’s odds.
- **Give consequences a human action.** Let recognition lead to curiosity, frustration, a response that offers hope, then a check on who it reached. Choose an ending the evidence supports. A child clutching a toy as the family packs can illustrate a reported plan to move. Label the illustration and keep the plan distinct from a confirmed move.
- **Let the picture deliver the joke.** When humor fits, let the voice stay straight. Boston’s daycare search came back as a rental search for “Anywhere my baby doesn’t need a job.” The changed search makes the callback work. Skip a repeat of the opening parent shot or a second explanation. Aim at the absurd situation and protect the resident’s dignity.

## Show, don't tell

Viewers should understand the problem from the picture before they read a word. Every fact gets a visual form; text is the last resort, not the default.

- **Three-second muted test.** Hide captions and narration. If a new viewer can't say what the shot means in three seconds, redesign it. If the shot only works once the label is read, the label is doing the visual's job.
- **Translate the information, don't transcribe it.**

| Information | Show it as |
|---|---|
| A price, fee or total | The receipt, checkout or bill line itself, then the number growing or splitting into its parts |
| A comparison | Two objects, bars or stacks side by side at true scale, the gap lit in `finding` |
| A share or odds ("1 in 15") | A counted group of icons or people with the one lit (C28 `IconArray`) |
| A wait or a deadline | A calendar flipping or a clock running (C30 `Wait`), a progress bar stalling |
| Scale ("406 spots") | A grid of units filling, set against a familiar object (C29 `UnitGrid`) |
| A rule or protection | The decisive line cropped from the record, underlined, with a `Mark` for what it does or doesn't cover |
| Who's covered and who isn't | A map or a group split in two, lit and unlit |
| A process or loophole | The real UI flow (form, toggle, checkbox) acted out step by step |
| Cause and effect | One object transforming into the next shot, not a "because" sentence |
| Money in perspective | The amount converted into a familiar thing (months of groceries, tanks of gas) shown as that thing (C31 `Equivalent`) |

- **Text budget.** At most one label set per shot: a number, a word or two, and the place and period line. No sentences on screen except the decisive record line or a short quote. If a frame needs more words, split it into two shots or turn the words into a prop.
- **Records: crop to the line.** Establish the actual page for a beat, then cut close to the operative sentence on that same page, with its paper, margins and neighboring lines still visible.
- **Shot-size rhythm.** The camera stays locked, so scale is what keeps the cut alive. Alternate wide, medium and close: the full record, then the cropped line, then the big number; the map, then the pin, then the face. Never three shots of the same scale in a row. Mark each row's scale (W, M, C) in the shotlist.
- **Props have depth, type stays flat.** Built props (switches, receipts, phones, calendars) sit in the space with a soft contact shadow and a drop that settles on their word (`Grounded`). Type, charts and icons on the canvas never get shadows or glows.
- **Benchmark against approved frames.** `references/visual_board/` holds settled stills Nam approved in past episodes. Compare each storyboard frame against the board before showing Nam, and give the board to every critique reviewer as the taste reference.
- **Build the visual first.** In the production sheet, describe each shot's image before its label. A row whose visual column is mostly text ("title card with…", "text reads…") gets redesigned before Nam sees it.

## Pace

- Use a conversational read with short pauses for figures, comparisons and jokes. Let the visual cuts move faster when the viewer has already understood the shot.
- Time changes to new information. A single scene can span several lines. Carry an object, position or action across the cut so viewers know where to look. Remove stale labels when the question changes.
- Start with these ranges and adjust after a phone-size playback. For anything viewers must read, count from when the necessary words and figures settle. Budget extra time for entrances and typing.

| Visual | Starting range |
|---|---|
| Simple illustration | 2–3s |
| Animated comparison | 3–5s |
| Document or report excerpt | 4–6s for the relevant lines |
| Main statistical reveal | 3–5s with the final value visible |
| Human reaction or consequential action | 4–6s for the action and reaction |
| Written visual punchline | 2–3s after the last word appears |

A short C16 reaction clip follows its own timing. If a shot feels rushed, simplify the crop, merge scenes or leave a natural pause. Check whether a viewer can take in the main point and the caption in one pass.

## Tone

Borrowed from Fireship-style explainers: speed, deadpan delivery and visual punchlines. Not the code editor or dark-theme look.
- **No intro.** The first sentence is the hook. No "hey guys", no channel name.
- **Deadpan asides.** State the fact straight, then let a dry half-sentence or a C16 gag land the irony ("The fix? A second committee.").
- **Funny friend, not a reporter.** Annoyed on the viewer's behalf, plays out the scene, says what they're thinking (story template, Sound like a person).
- **Every factual jab is true.** Aim humor at whoever is pulling the trick or at the absurd result. Treat the people it happened to with dignity.

## Layouts

| Layout | When |
|---|---|
| Real photo, footage or page | Default for the hook, the evidence and the last line. Captions still on. |
| Character with the object | A beat no photo or record can show, after the opening. |
| Scene, one character per shot | The counter scene format. Each character keeps their side of the frame, eye line and one wardrobe item. |
| Full-frame visual | Hero comparison or official evidence. Cut here while the visual explains, then return to the character for the reaction or verdict. |

## Palette roles

Light mode only, values from nam-design-principle `foundations.md` and `data.md`. Color is for meaning; everything else is black, white and neutral grays.

| Role (`tokens.ts`) | Value | Use |
|---|---|---|
| `studio` | white radial void | Background of the one number shot (`Studio` in `kit/film.tsx`). The only gradient allowed |
| `bg` | #f5f5f5 canvas | Fallback behind a chart when no photo, map or page fits |
| `surface` | #ffffff | Cards, record crops, props. One card style: `CARD` in `kit/layouts.tsx` (radius 24, hairline `separator` border, `shadow`) |
| `text` | #1d1d1f label | Titles, numbers, labels, the point half of a two-tone line |
| `setup` | #86868b | The setup half of a two-tone line, big type only; proof lines under big numbers |
| `faint` | #d2d2d7 | Unlit icons, dividers on the void |
| `secondary` | #6e6e6e | Sub lines (units, place, period), axis labels, de-emphasized states |
| `separator`, `separatorStrong` | #dedede, #c7c7c7 | Hairlines, baselines, dashed thresholds, empty slots, "off" switches, non-finding seats |
| `fill`, `bubble` | #f1f1f1, #e9e9eb | Icon squares, placeholder lines, chat bubbles from the other side |
| `finding` | #0071e3 (chart-1) | The one accent: the answer, key bar, punchline number, underline mark. Used sparingly, never on two competing things in one frame |
| `context` | #8a8a8a (chart-muted) | Everything compared against the finding |
| `alert` | #d92d20 destructive | Status only: a failure, a no, a strike-through. Never for emphasis |
| `success` | #16a34a | Status only: a yes, something that is on or passed |
| `boundary` | #63a4e8 | City outline on satellite imagery (reads on green and grey) |
| `onImage` | #f5f5f5 | Text set directly on aerials and photos (hook card aside) |

Status colors always pair with an icon or a word (`Mark`, "Failed"). Source screenshots and public photos keep their own colors.

## Type

One family: Inter, weights 400, 500, 600 and 700 (`fonts.ts`), sentence case everywhere, no uppercase labels. Film headlines and big numbers at 700 with tracking that tightens with size (-0.045em at 80px+, `filmType()`); other titles and numbers at 600 with -0.02em tracking; sub lines at 400–500 in `secondary`. Numbers use tabular figures. Big numbers carry place, period and units in a short sub line. Size floors per `kit/zone.ts` (`MIN`) and data.md's video sizes: titles 56px+, values 36px+, axis text 28px+ (34px framecheck floor).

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
- Entrances on records, photos and aerials: `pop()` in `kit/layouts.tsx` is an ease-out cubic over 0.4s with no overshoot; apply it with `enter(p)` (rise 18px, scale 0.97 → 1). No bounce, no fades on these overlays.
- Entrances in film beats: `Focus`, `Headline`, `Count` and `Snap` in `kit/film.tsx` come into focus on a critically damped spring (blur to sharp, rise, settle from 104%), no overshoot. Nothing animates out; everything leaves on the next cut.
- A simple UI change can settle in 8–14 frames on its cue. Start a longer physical action early enough for the decisive moment to land on the spoken word. Give a character time to anticipate, act and react.
- Before-and-after uses a wipe (C5). No other wipes, no whip pans, no glitch.
- C15 snap punch-ins and C16 gag cutaways are hard cuts or 4–6 frame snaps, never fades.
- **Characters can move.** Characters act, gesture and react, and props inside a scene can look handmade (marker signs, cardboard). They set up the joke; the evidence still gets its real page and a locked frame.
- **Locked camera.** Screenshots, records, line crops, photos and aerials sit still for their whole shot. No push, no drift, no scroll, no Ken Burns, and no motion-studio `drift()` on holds; this overrides motion-studio's "holds never sit dead still" rule. Every per-frame scale or sub-pixel move on text and fine detail reads as shake on a phone. The frame changes by cutting on the stressed word and by overlays and props acting on top. The only camera moves on these are the C1 zoom, the C14 tilt and C15 snaps; none of them move during a hold. Film beats are the exception: they sit on the studio void with no fine detail, so `Studio` pushes in at most 3% over the shot and may lean toward the side that's talking, returning to center before a reveal. Check them muted at phone size for shimmer; if type shimmers, drop the push to 0 for that shot.
- Keep transforms on whole pixels: round positions, and scale images once to their final size rather than animating `scale` on them.
- Use the reading ranges in **Pace**. Keep the main result readable for at least two seconds after the reveal settles.

## Asset rules

In priority order. Log every file in `docs/assets.md` with source URL, owner, license, credit line and the rows that use it.

1. **The records themselves.** Screenshots of the dataset, dashboard, map, meeting packet or report the finding comes from. Captured fresh per `toolchain.md`, never redrawn from memory.
2. **Federal public domain.** Fallback for aerials and maps when Google can't be used (see Google Earth and Google Maps). Works of U.S. federal agencies (NASA, USGS, NOAA, FEMA, USDOT/FHWA, Census, NPS, EPA) are public domain. Use with credit anyway. Library of Congress and National Archives items only when marked "no known restrictions".
3. **City, county and state images.** Not automatically free: copyright in state and local government works varies by state and by page, and many official sites carry contractor or stock photos. Use one only when the page states a license or public-domain dedication, or the city grants permission (city communications office). Record which. If unclear, list it for Nam to decide.
4. **Open-licensed images.** Wikimedia Commons and similar with a public-domain or CC license. CC BY / BY-SA need the exact credit line on screen in the source tag. Official portraits of federal officials (for example U.S. Senate or House photographers) are federal works: download after Nam's OK, credit the photographer office in the tag, and use a real face instead of an initials or name card when a named official acts in the story.
5. **Getty.** Through motion-studio's `references/stock.md` and the `getty-images` notes. Editorial images of real local places and events suit news and commentary; creative images suit generic b-roll. Nam decides and confirms each license.
6. **Generated images (OpenAI through Codex, genmedia-assets).** Last resort, for abstract or generic illustration only (a generic commute, a concept). Never a real place, person, event, document or satellite view, never presented as evidence, always tagged "Illustration".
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
- The music drop, once per episode, on the punchline number: the bed fades out over ~5 frames at the start of the line that sets it up, the voice runs alone for 1–1.5s, the number snaps in (`Snap`) on its word with a low hit, and the bed returns over 0.5s. `scripts/film_mix.mjs --drop a,b --hit b`. A pause that already exists in the voiceover is the best place for it; don't retime the narration to make one.
- SFX: a whoosh on the zoom and C15 snaps, a light tick on labels, a count landing and icons lighting (`--tick`), and a comedic sting (record scratch, buzzer, sad horn) on a C16 gag when it earns it. One sting every 15s at most.
- Loudness about -14 LUFS per motion-studio.

## Design principles (nam-design-principle)

The design system is the look, not a checklist bolted on at the end. Read `~/.claude/skills/nam-design-principle/SKILL.md`, `foundations.md` (color, type, layout, motion, icons, writing), `components.md` (cards) and `data.md` (Charts in video) at step 2; it is manual-only, so read the files directly. Where it conflicts with this guide, this guide wins only on format (9:16, safe zones, captions, the faint source tag); on look, copy, data and motion, the principles win.

- **Few cards.** The one number shot sits on the `studio` void, never in a card. `CARD` is for props that are UI objects (a switch, a form, a list). Charts sit over a photo, map or page that belongs to the story.
- **Icons and motion over sentences.** Nam reads text-heavy frames as lazy. Keep labels short. Reserve longer copy for a useful quote, resource or in-scene detail such as a search query. Let captions carry the narration. Name things with universally readable icons in one line family (`kit/icons.tsx` is the base; draw what the episode needs in the same 48-unit, stroke-3 style), and status with `Mark`. Introduce an icon next to its word once, then let the icon alone name that thing in later shots. Real people appear as themselves (a licensed photo or official portrait), not an initials avatar.
- **No colored accent stripes and no tinted label boxes.** Labels are plain type. Emphasis on a record is a 6px `finding` underline or a 5px rounded `finding` box, not a highlighter wash.
- **No middle dots** in on-screen text, labels or tags. Use commas, a line break, or a smaller second line.
- **Copy:** sentence case, no "quiet" or "real" filler, no two-word sentence strings, no eyebrow stacked above a title (fold it into the sub line), no made-up stats. Use an underline sparingly to locate a specific phrase in a record. For a comparison, show the difference directly.
- **Props behave like real UI.** Borrow interface conventions people already know (switches, chat bubbles, calendars, checklists, receipts, progress) so a prop reads instantly. Destruction gags (paper tearing and falling) read as cheap; Nam rejected one.
- **Surfaces:** no glows, no text shadows on the canvas, no cream backgrounds, no dithering, no sparkle icons, no pulsing dots, no gradients except the studio void and the light on a `HeroObject`. Emoji never stand in for icons.
- **No dead space:** fill an empty half with the evidence, a prop or the place; rebalance side-by-side boxes. Framecheck warns on halves under 12% covered.
- **Captions:** on film beats, plain `text` with no box (`<Captions {...studioCaptions} />`). On aerials, photos and busy records they sit on `rgba(29,29,29,.82)` with radius 12.

## Film beats (Apple-film look)

One shot per episode, for the punchline number (It must not look like an ad). The rules below describe that shot and any type set over a photo. Apple films feel expensive because of restraint, not effects: one idea per frame, set huge, on empty space, with motion that settles instead of bouncing. Fireship tempo, gags and records carry the rest.

- **One idea per frame, huge.** A headline at ~84px or a number at ~170px, with ~50–60% of the frame empty. If a frame needs a second idea, it is a second shot.
- **Two-tone lines.** Setup in `setup` gray, the point in `text`: "Same rule. / Different outcome." The emphasis lives in the type, so no boxes, highlights or underlines on the void.
- **One accent.** `finding` marks the one thing that matters in the frame (the punchline number, the answer). Everything else is ink and gray.
- **Numbers that build count, the punchline snaps.** A figure the narration builds toward counts up (`Count`) and lands on its word. The episode's one punchline number arrives with no count: the music drops, then it snaps into focus (`Snap`) on its word. Under every big number that summarizes a change, keep its receipt (`Proof`: before → after) so the viewer sees where it came from.
- **Hero object.** When an episode has a physical thing at its center (a document, a device, a sign, a ticket), use a photo of the real thing or the real page and return to it. Don't float it on white or light it like a product; `HeroObject` is only for something that can't be photographed.
- **Columns, not cards.** Compare two things as two columns, over a photo or page unless this is the one void shot, split by a `Divider`, each with its line icons (lit in its tone, unlit in `faint`), its label, its proof line and its number. The camera leans toward the column being described and is centered when the punchline lands.
- **Motion:** entrances only, each on its word: lines slide up out of a mask (`Headline`), blocks come into focus (`Focus`). The `Studio` push runs the whole shot. Nothing bounces, nothing exits.
- **Push-through between ideas.** One or two per episode, where one idea hands off to the next: the camera dives into the detail that connects them (the line on the object, the number) and the next shot resolves out of it (`PushThrough`; with `HeroObject3D` set `dive` and `zoom={1}`). The next shot's first element must be on screen when the handoff starts at 55% of the dive, or the frame goes empty. Never into or out of a gag; gags stay hard cuts so the contrast lands.
- **Words in sync with the voice.** For the hook line or a short quote, each word appears on its own word timing (`Words`). Once or twice per episode; captions still run.
- **Keynote comparison.** For "this vs that" amounts, pill bars at true relative length with the multiple set huge above them (`Ratio`), place, period and units in its note line. Use `Bars` when there are more than two cases.
- **Hero object in 3D.** Only for something that can't be photographed, never in the opening. `HeroObject3D` renders the object in real 3D with React Three Fiber (no Blender): a thin slab with the face still on its front, studio-lit, turning slowly, with a floor shadow. Build the face as a 2D composition, render it once to `public/hero/face.png`, and keep the object above the caption band. Use the flat `HeroObject` when 3D adds nothing. Blender stays for photoreal plates only (style guide's Studio tools in toolchain.md).

## Shooting B-roll

Only when Nam offers footage; never plan an episode around it.

Film a real action that clarifies the transaction, such as comparing a listing to a bill or finding an add-on on a contract. Use a tripod or locked phone and frame the relevant detail with room for type. Keep private information out of frame and get consent for identifiable people. Treat footage of a recreation as illustrative. Apply the channel grade to original B-roll (`grade` in `tokens.ts`; `Backdrop grade`).

## Channel grade

Own footage and licensed photos get the one channel grade (`grade` in `tokens.ts`). Keep it light: natural contrast, grain and imperfect light should survive. Never on records, screenshots, documents or Google imagery: evidence keeps its own colors.

## Sound identity

The same small set of sounds every episode, so the channel is recognizable with eyes closed: a dry click (labels, a count landing, icons lighting), a low hit (the punchline snap), and a soft whoosh (push-throughs).

**No chimes.** Nam dislikes chime sounds: no chimes, bells, dings, glockenspiel, notification tones or melodic notes in sound effects, stings or transitions, whether synthesized, licensed or generated. Every sound effect is a click, a thump, air or a sub drop. Music beds are fine, but avoid beds built on bells or chimes. `scripts/film_mix.mjs` synthesizes them, so nothing needs a license; drop licensed recordings into `public/sfx/<name>.wav` to replace any of them. The music drop happens once, before the punchline.

## Polish pass

Watch once muted at phone size. Can a new viewer tell what changed, who is affected and why the last image answers the first? Check the frames between settled poses. Clear outgoing text before incoming labels occupy the same space. Keep screen direction, eye lines, expressions and the relative scale of props consistent.

For a lift or handoff, inspect the approach, grip, movement, support and release. Keep feet planted under weight, hands touching the object until it is supported, and the object still after release. In Boston the whole carton had to clear the truck opening, sit on the cargo floor and stay there as the hand withdrew. Check depth, occlusion and contact shadows from the viewer’s angle.

Before the final render, check the storyboard stills at full size for what viewers feel but don't notice: big type optically aligned to the same left edge across shots (numbers with a "+" or "$" may need a few px of nudge), tight tracking on every headline, no orphan word on a line by itself, numbers in a column aligned on their right edge or centered as a group, the same top margin for headlines across film beats, icons on the same baseline, and nothing within 8px of another element's edge by accident.

## Animation variety

- Give each beat its own visual idea. A signature animation appears once, on the line it best supports; repeating it across beats reads as lazy. Showing the same prop twice is fine when the second shot changes its state and that change is the new fact.
- Design props fresh for each story. Ask what the claim would look like as a small piece of familiar UI or a physical object, and animate the one state change the narration states. Don't reuse a past episode's props unless the claim is genuinely the same kind.

## Framing and imagery

- Frame the finding at the level the record covers. Use a labeled map or place shot when jurisdiction changes what someone pays or who qualifies. A company-specific order should visually read as company-specific.
- Make archival, original, and illustrative transaction images identifiable by their source tags. Cut generic footage that leaves the viewer with no additional information.

## Do / Don't

**Do**
- Perform the hook on screen by about 1.5s and make the situation recognizable by 3s.
- Name things with icons and numbers; let captions carry the words.
- Put a small bottom-left source tag on every sourced shot.
- Put a limit on screen when leaving it out would mislead.
- Keep one hero visual and give it time.

**Don't**
- Don't open on a globe that introduces the city or on a title card. Open on a map or chart only when it is the hook.
- Don't let a gag carry a fact, or aim one at residents.
- Keep the relevant scope, period and units visible for numbers that need them.
- Don't use generated images for anything real.
- Don't crowd the frame: one label set per shot, and labels go on the thing they name.
- Don't retype the narration on screen, or stack sentences in cards.
