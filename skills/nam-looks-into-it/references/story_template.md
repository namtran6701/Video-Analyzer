# Story Template

One city, one verified finding, four beats, ~60 seconds. The script comes from city-investigations; this file is for checking it and laying it against the clock. Budgets assume Nam's conversational pace, ~130 wpm (about 2.2 words per second).

## Intake checks

Run these before the production sheet. Report each failure to Nam with the exact line; never patch it yourself.

1. **Every number and named fact has a source row.** Match each figure, date, place name and agency in the script to an entry in the brief's sources list (publisher, record, period, link). A figure with no row is a gap.
2. **Calculated figures show their inputs.** A rate, share or change in the script needs its input values and calculation in the sources list, so the chart or on-screen number can be rebuilt from them.
3. **Open claims stay out of the hook and the takeaway.** Anything the brief labels open or unverified can appear only as an open question, never as the factual hook or the conclusion.
4. **The visual spec is complete.** The brief names the hero visual (map, chart or before-and-after), what it shows, its place, period and units, and the word that reveals the finding.
5. **Length fits.** 120 to 145 words. Over 150, ask Nam which line to cut; don't trim facts yourself.
6. **The takeaway pays off the hook.** Reread the first line after the last.

## Beats

Let the finding decide the order; this is the usual shape.

| Beat | Time | Words | Job | Visual |
|---|---|---|---|---|
| Hook | 0–5s | ~12 | A specific, verified fact or question about this place. No "hey guys", no channel intro. | C1 globe-to-city zoom lands on the city as the hook ends. The claim is on screen too: one or two short `Hook` lines ("Double the pay." / "Almost the same rent."), each on its spoken word, the first by 2s. Captions off for the hook row. |
| Why it matters | 5–18s | ~28 | Who runs into this and where, in daily-life terms (a commute, a bill, a crossing). | Public photos of the place, C8 place labels, evidence with C11 tags. |
| What the records show | 18–45s | ~60 | The measure, the comparison and the finding, plus the main limit in plain words. | Record callouts (C6), then the hero visual (C3, C4 or C5) revealing on the finding's word. |
| Takeaway | 45–60s | ~30 | Land the finding, then end on a direct question to local viewers about their own experience, tied to the finding, plus "Tell me in the comments." No recap ending, no promise that Nam will follow up or investigate what viewers send. | The city again with the question as plain type, then a hard cut to a short end frame holding the question. |

Total ~130 words. If a beat runs long, take it out of Why it matters, never out of the finding or the limit.

## Laying the script against the visuals

- One spoken line per production-sheet row. Split a line into two rows if it needs two base visuals.
- The stressed word (usually the number or the place at the end of the sentence) is where the cut or reveal lands.
- The hero visual gets the longest hold in the video (4 to 8s), from the line that sets up the measure through the line that states the finding.
- The limit gets its own on-screen moment (a C6 callout on the record's footnote or coverage note) so it's visible, not buried in narration.
- Every line that states a fact sits on a shot carrying that fact's source tag (C11).
- Narration verbs match the record. If a slide counts "calls", the script says calls, not "police received" or "complaints", unless the record says who received them.
- Viewer complaints (Reddit, reviews) are color, not evidence: tag them unverified, and when the site blocks automated access, ask Nam for screenshots or links early instead of relying on search snippets.

## Titles and thumbnail

Three title options in the brief: the city name plus the question or the surprise ("Why does this one Raleigh intersection..."). The thumbnail carries one idea: the hook or key number, over an image people recognize as the city (skyline, landmark) rather than an anonymous aerial.

- Build it during step 6 as a `Thumb` still in `Root.tsx` and overlay it on frame 0 of `Main` (one frame), so platforms that default to the first frame use it as the cover.
- Keep every key element inside the center 3:4 (y 240 to 1680 at 1080x1920), which profile grids crop to.
- A CC BY photo's credit goes on the image itself (small, faint, bottom-left) so the post caption can stay short.
