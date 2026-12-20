# Story Template

One city, one verified finding, five beats, ~60 seconds. The script comes from city-investigations; this file is for checking it and laying it against the clock. Budgets assume the brisk channel pace, ~175 wpm (about 2.9 words per second).

## Intake checks

Run these before the production sheet. Report each failure to Nam with the exact line; never patch it yourself.

1. **Every number and named fact has a source row.** Match each figure, date, place name and agency in the script to an entry in the brief's sources list (publisher, record, period, link). A figure with no row is a gap.
2. **Calculated figures show their inputs.** A rate, share or change in the script needs its input values and calculation in the sources list, so the chart or on-screen number can be rebuilt from them.
3. **Open claims stay out of the hook and the takeaway.** Anything the brief labels open or unverified can appear only as an open question, never as the factual hook or the conclusion.
4. **The visual spec is complete.** The brief names the hero visual (map, chart or before-and-after), what it shows, its place, period and units, and the word that reveals the finding.
5. **Length fits.** 160 to 180 words. Over 185, ask Nam which line to cut; don't trim facts yourself.
6. **The takeaway pays off the hook.** Reread the first line after the last.
8. **Every beat hands off to the next.** Read the draft line by line and name the link between each pair (see Story flow). A beat you can't link is a gap: report it with a proposed bridge line, don't silently drop it.
7. **The response is sourced.** Every claim about what the government did or didn't do (a vote, a budget line, a missed deadline, a program's results) has its own source row.

## Beats

Let the finding decide the order; this is the usual shape.

| Beat | Time | Words | Job | Visual |
|---|---|---|---|---|
| Hook | 0–4s | ~12 | A specific, verified fact or question about this place, ideally with the irony already in it. No "hey guys", no channel intro. | C1 globe-to-city zoom lands on the city as the hook ends. The claim is on screen too: one or two short `Hook` lines ("Double the pay." / "Almost the same rent."), each on its spoken word, the first by 2s. Captions off only while the hook claim is on screen. |
| Why it matters | 4–13s | ~26 | Who runs into this and where, in daily-life terms (a commute, a bill, a crossing), in one breath. | Public photos of the place, C8 place labels, evidence with C11 tags. |
| What the records show | 13–36s | ~67 | The measure, the comparison and the finding, plus the main limit in plain words. | Record callouts (C6), then the hero visual (C3, C4 or C5) revealing on the finding's word. |
| The response | 36–50s | ~40 | What the government did about it, judged by the records: what it promised, spent, voted or built, and what came of it. Wrong moves shown plainly; anything that helped gets one line. | Record callouts (C6) on the vote, budget line or report, C15 snap on the damning number, one C16 gag at most. |
| Takeaway | 50–60s | ~25 | Answer the hook's question with a verified, useful next step (a right, a deadline, a phone line), ideally as a callback to the opening gag, then "Save this for the next time...". No recap ending, no promise that Nam will follow up or investigate what viewers send. | C18 callback, the answer as a prop (receipt, calendar), then the C12 resource card over the city, held to the end. |

Total ~170 words. If a beat runs long, take it out of Why it matters, never out of the finding, the response or the limit. Bridge lines earn their words; if they push the cut past ~75s, flag it to Nam instead of cutting the links.

## Story flow

Facts in a row read as a list; Nam called that "disconnected". Make the script one argument:

- **One thread question.** Pick the question the viewer would ask and make every beat answer or raise it. The hook ends on it, the middle complicates it, the takeaway answers it.
- **Bridge lines.** End each beat on the words that set up the next, and open the next on them (a consequence that raises "who decided that?", a rhetorical "why not just...?" that leads into the data).
- **Name a resident post's role.** A resident post or complaint needs one clause tying it to the thread question, or it reads as a random aside.
- **Gags carry the thread.** An opening gag works best when the ending can call it back and resolve it (C18).
- **Choose who delivers the joke.** A straight factual line can set up a visual punchline. Keep facts independently sourced and legible.
- Read the draft aloud for handoffs before recording; fixing flow after the voiceover costs a new take.

## Narration rhythm

Use a long–short–long–short pattern where the story turns. Give the longer sentence enough room to explain the setup, evidence or consequence. Follow it with a sentence of **five words or fewer** that advances the story as a question, pivot, dry reaction or payoff. Return to a longer line that follows through. Start with the hook and the main reveal, then listen for stretches in the middle where every sentence takes the same breath. Let the story guide where the pattern repeats.

Example for a hypothetical library story:

> Could I spend an entire night studying at a public library in this city?
>
> Let's find out.
>
> I started with the branch closest to campus and checked when it closed.
>
> Before my shift ended.

Read the passage aloud and mark where to breathe, where to stress a word and where to let a figure or punchline land. Keep dates, figures, source attribution and qualifiers attached to the claims they support when splitting a sentence. A factual short line needs the same evidence as a longer one.

## Laying the script against the visuals

- Map every spoken line to a production-sheet row. Several rows can share one evolving scene. Split a line only when a new image adds information.
- The stressed word (usually the number or the place at the end of the sentence) is where the cut or reveal lands.
- Keep the hero visual through the setup, reveal and reading time. Follow **Pace** in the style guide and time the hold after the figure settles.
- The limit gets its own on-screen moment (a C6 callout on the record's footnote or coverage note) so it's visible, not buried in narration.
- Every line that states a fact sits on a shot carrying that fact's source tag (C11).
- Narration verbs match the record. If a slide counts "calls", the script says calls, not "police received" or "complaints", unless the record says who received them.
- Viewer complaints (Reddit, reviews) are color, not evidence: tag them unverified, and when the site blocks automated access, ask Nam for screenshots or links early instead of relying on search snippets.

## Titles and thumbnail

Three title options in the brief: the city name plus the question or the surprise ("Why does this one Raleigh intersection..."). The thumbnail carries one idea: the hook or key number, over an image people recognize as the city (skyline, landmark) rather than an anonymous aerial.

- Build it during step 6 as a `Thumb` still in `Root.tsx` and overlay it on frame 0 of `Main` (one frame), so platforms that default to the first frame use it as the cover.
- Keep every key element inside the center 3:4 (y 240 to 1680 at 1080x1920), which profile grids crop to.
- A CC BY photo's credit goes on the image itself (small, faint, bottom-left) so the post caption can stay short.
