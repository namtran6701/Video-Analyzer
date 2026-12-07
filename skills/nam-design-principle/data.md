# Data

Charts, KPI tiles, tables, and dashboards. Builds on [foundations.md](foundations.md). A dashboard tells a story: someone should see what matters, what changed, and what to do in about five seconds.

## Dashboard hierarchy

- The most important number sits top-left and is the largest thing on the page. Everything else is smaller and lower.
- Lead with 3 to 5 KPIs at most. More than that means nothing is primary; move the rest into a table or a drill-down.
- Order sections by the question people ask: how are we doing, what changed, why, what next.
- One view, one question. Split a dashboard that answers two unrelated questions.
- Filters and date range sit above the content they affect and are reflected in the URL.

❌ Don't: a wall of equal-sized tiles, or charts added because the data exists.

## KPI tiles

- A number never stands alone. Pair it with its context: change vs the previous period, vs target, or a sparkline of the trend.
- Show the change as an arrow plus a signed value ("▲ 12% vs last month"). Color it `success` or `destructive` only when up or down is clearly good or bad; otherwise keep it `secondary-label`.
- The label sits above the number in Footnote, front-loaded ("Revenue, this month"). Definitions go in a tooltip on the label.
- Value uses Large Title (or Display for a single hero number) with `tabular-nums`. Keep tiles in a row the same height.

✅ Do: "Returns rate **4.2%** ▼ 0.8 pts vs Q2".
❌ Don't: a gauge or donut for a single percentage, or a colored delta pill on every tile.

## Choosing a chart

Pick by the relationship you're showing, not by variety.

| Showing | Use | Avoid |
|---|---|---|
| Change over time | Line; column for few periods; sparkline inline | Area stacks with many series |
| Ranking or comparison | Horizontal bar, sorted | Unsorted bars, radar |
| Part of a whole | Stacked bar (100%), or a single bar split in 2–4 parts | Pie, donut, treemap with tiny slices |
| Distribution | Histogram, box or dot plot | Averages alone |
| Relationship | Scatter, with the trend line if it matters | Dual-axis lines |
| Gap or deviation | Diverging bar, dumbbell | Two side-by-side charts |
| Survey scale (Likert) | 100% stacked bar, neutral in the middle; Top-2-Box as one sorted bar when only agreement matters | Separate bars per answer option |
| Values by place | Choropleth of normalized values; sorted bar when geography isn't the point | Raw counts on a map, bubble maps for rates |
| Exact values | Table | A chart with every value labeled |

- This table is the floor, not the goal. Start from the elevated form in [Make it visual](#make-it-visual) and fall back to the plain bar or line only when the elevated one reads slower.
- Never: pies, donuts, gauges, 3D, or radar charts.
- Horizontal bars when labels are long or there are more than about 7 categories.
- Small multiples beat one chart with more than 4 series.
- Likert: one style per deck, the same answer order and colors on every question, and the base shown.
- Maps: normalized values only (per capita, share, rate), 5–7 classed steps, and a visible legend.

## Make it visual

A default chart is the failure mode. Ask what would make the finding felt, not just read, then pick the form that does it.

- Every view gets one hero chart in an elevated form. Supporting charts can stay plain, but styled with the polish below.
- At most two unusual forms per view, so the page still reads as one system.

| Instead of | Try | When it wins |
|---|---|---|
| Grouped bars, two groups | Dumbbell | The gap between two groups or two periods is the point |
| Before-and-after bars | Slope chart | 2–10 items, start vs now, crossings matter |
| Long sorted bar | Lollipop or dot plot | 10+ items, bars feel heavy |
| A single percentage tile | Waffle or unit chart (10×10 grid or 10 icons) | One share is the hero ("7 in 10 Pros…") |
| Box plot or an average | Beeswarm or strip plot | Individual points matter, under about 500 of them |
| Rank table over time | Bump chart | Rank changes, 10 items or fewer |
| Line with 4+ series | Highlight-one small multiples | Each series has its own story |
| 100% stacked bar | Treemap | 6 parts or fewer, each big enough to label inside |
| Stage table | Sankey or alluvial | Where people move between stages, about 5 nodes per stage max |
| KPI tile | Big-number hero with sparkline and context line | One number carries the whole view |

**Polish that makes any chart look designed**
- The title is the takeaway with its 1–3 key words emphasized (see key phrase emphasis in [foundations](foundations.md)). Make it larger than feels safe.
- Strong contrast between the hero mark (`chart-1`, full saturation) and everything else (`chart-muted`, light). The contrast is what makes it look intentional.
- Category labels get an icon from the one icon family, or the brand logo for brands.
- Value labels sit on or at the end of the mark, in the mark's color; the hero value is bold and larger.
- No chart chrome: no box, no background, minimal axes. Let the chart use the full width of its container.
- Lines get rounded caps and an end dot with the label; bars get value labels instead of an axis when there are 12 or fewer.
- An on-topic photo or illustration of the subject may sit beside the hero chart, never behind the data.
- Charts build in their reading order (axes, context, hero last), per [Motion](#motion).

**Guardrails**
- Five-second test: the elevated form reads as fast as the plain one, or it goes.
- Unfamiliar forms (beeswarm, bump, sankey) get a one-line "how to read" tooltip on the title.
- No pure decoration: every shape, icon, and color maps to data or identity.
- The [honesty check](#honesty-check) applies in full.

**Where to find ideas**
- Pick by data shape: [From Data to Viz](https://www.data-to-viz.com/), [Data Viz Project](https://datavizproject.com/), [Data Visualisation Catalogue](https://datavizcatalogue.com/), [FT Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).
- Inspiration: [Information is Beautiful Awards](https://www.informationisbeautifulawards.com/showcase), [The Pudding](https://pudding.cool/), [Visual Cinnamon](https://www.visualcinnamon.com/portfolio/), [Dear Data](https://www.dear-data.com/), [Flourish gallery](https://public.flourish.studio/).
- Try unusual forms fast: [RAWGraphs](https://www.rawgraphs.io/).

## Telling the story on the chart

- The title states the takeaway, not the dataset: "Returns fell 18% after the policy change", not "Returns by month". The subtitle carries units and period.
- Highlight what matters, mute the rest: the key series in `chart-1`, context series in `chart-muted`.
- Annotate the moment that explains the shape (launch, price change, outage) directly on the chart with a short label.
- Label series at the end of the line instead of a legend. Use a legend only when direct labels collide.
- Show the target or benchmark as a thin reference line with a label, not a second series.

## Apple-style chart anatomy

Model interactive charts on Health, Fitness, Stocks, and Screen Time.

- **Summary header above the plot:** label in Footnote `secondary-label` ("Daily average"), the value in Large Title with its unit smaller in `secondary-label` ("7,432 steps"), and the range in Footnote ("Nov 1–7, 2026"). The header replaces a chart title on dashboards; the takeaway goes in the header label or a line below.
- **Scrubbing:** the whole plot area is the hit target. Dragging or hovering shows a thin vertical rule at the nearest value and swaps the header to that value and date. Leaving restores the summary.
- **Average and target:** a 1px dashed rule in `secondary-label` with a short label at its end ("Avg"), not a second series.
- **Time range control:** a segmented control above the header (D, W, M, 6M, Y) when the range is the main way people explore.
- **Highlighted bar:** the selected or current bar in the series color, the others in the same hue at about 30% opacity.
- **Screen readers:** each chart has a title and a short summary of its trend and extremes, and each mark (or group) has an accessible label with value, unit, and period.

## Annotations

- One to three per chart. More than that and none of them reads as the point.
- Text is Caption, sentence case, 2 to 6 words ("Price cut, Mar 4"). The highlighted annotation may use `label`; the rest stay `secondary-label`.
- Place the text in empty space next to the mark, 8px away, never over data. Keep every label horizontal.
- Use a leader line only when the text can't sit next to its mark: 1px `separator`, straight or one elbow, ending 4px short of the mark. No arrowheads.
- An event on a time axis gets a thin vertical rule (1px dashed `separator`) running full plot height, labeled at the top.
- A range (a promo period, a recession) gets a shaded band in `chart-muted` at 8–12% opacity behind the data, labeled at the top left.
- A highlighted point is a 6px dot in the series color with a 2px `surface` ring; the value label sits above it in the series color.
- Annotations never repeat the title. The title says what happened; the annotation says when or why.

❌ Don't: callout boxes, arrows, rotated text, or labeling every peak.

## Chart marks

- Bar charts start at zero. Line charts may start elsewhere when the change is the point, and say so in the axis.
- Gridlines are faint `separator` and horizontal only; drop them when values are labeled. No chart borders or backgrounds.
- Value axis labels sit on the trailing (right) edge, as in Health and Stocks; time runs along the bottom with sparse labels (first, middle, last, or each period start).
- Axis text is Caption in `secondary-label`. Remove axis titles that repeat the subtitle.
- Bars: rounded data end (4px radius, or half the bar width when narrower), square at the baseline; gaps about 30–50% of bar width. Lines: 2px, 2.5px for the highlighted series. Points only where values are read.
- Tooltips on hover and focus show the exact value, unit, and period. The chart must still make sense without them.
- Sort categories by value unless the order is inherent (time, age bands, steps).

## Honesty check

- Pick the date range for the question, not for the trend. If a longer range changes the story, show it.
- Use per capita, percent, or indexed values when groups differ in size. Raw counts only when the total itself is the point.
- Ink matches value: no area or bubble scaling for one-dimensional data, no cropped bar baselines.
- Every chart has a source line: "Source: [org], [dataset], [period]".
- Normalized or indexed data says so in the subtitle ("Index, Jan 2025 = 100").

## Series colors

Status colors (`success`, `destructive`, `warning`, `info`) mean status only. Charts get their own tokens, used in this order.

| Token | Light | Dark |
|---|---|---|
| `chart-1` | #1e6ef4 | #0091ff |
| `chart-2` | #c55300 | #ff9230 |
| `chart-3` | #008198 | #00d2e0 |
| `chart-4` | #b02fc2 | #db34f2 |
| `chart-5` | #e7124d | #ff375f |
| `chart-6` | #a16a00 | #ffd600 |
| `chart-muted` | #8e8e93 | #8e8e93 |

- Values are Apple system colors in this order: blue, orange, teal, purple, pink, yellow. Light mode uses Apple's increased-contrast variants because the defaults (orange, teal, yellow) fall under 3:1 on white; dark mode uses the defaults.
- All series colors reach 3:1 against `surface` in their mode.
- One series: `chart-1` only. More than 6 series: group the tail into "Other" or use small multiples.
- A category keeps its color across every chart on the page.
- Sequential data (heatmaps, choropleths): one hue from a light tint to `chart-1`. Diverging data: `chart-2` and `chart-1` through a neutral gray midpoint, centered on a meaningful value (zero, target, average).
- Brand colors replace these values, never the roles or the rules.
- Never rely on color alone: pair it with direct labels, position, or pattern.

## Accessibility

- Test the palette under red-green and blue-yellow color-blindness simulation. Adjacent series stay distinct or get direct labels.
- When brand colors fail that test, fall back to the Okabe-Ito palette.
- Every chart has a text alternative that states the takeaway and key values. Dashboards offer "view as table".
- Data points and legends are reachable by keyboard and show the same content as the hover tooltip.
- Non-text marks (lines, bars, focus rings) reach 3:1 against their background (WCAG 1.4.11).

## Tables

- Right-align numbers, left-align text, and align headers with their column. Use `font-variant-numeric: tabular-nums`.
- Same decimals within a column. Units go in the header, not every cell.
- Row separators in `separator` or none; no zebra stripes and no vertical rules.
- Sticky header on scroll; sortable columns show the current sort direction.
- Inline bars or sparklines in a cell are fine for one column; color the whole cell only for a heatmap with a legend.
- On phones, keep the identifying column and 1–2 key values; move the rest into a row detail.

## Numbers

- Abbreviate large values in tiles and axes (1.2M, $4.5K); show full values in tables and tooltips.
- Round to what matters: 2 significant digits on axes, the precision people act on everywhere else.
- Percent change vs percentage-point change: say which ("▲ 3 pts" for a rate going from 40% to 43%).
- Dates in one format per view, with the period always visible ("Nov 1–30, 2026").
- Every number is real and sourced. Placeholder data is labeled as placeholder.

## Uncertainty and sample size

- Survey and sample-based charts show the base ("n=412") in the subtitle or footnote.
- Bases under 50 get a "small base" marker. Under 30, don't chart the cut; footnote it.
- Values within the margin of error are "about the same", never "higher". Show error bars when the gap is the point.
- Ranges and error bars are thin and `chart-muted`, behind the point estimate.
- Forecasts and projections are dashed with a shaded range, never solid.

## Check it rendered

Never call a chart done from the code. Open it in the browser (or render the frames, for video) and look at it.

- Screenshot at the real size it ships: desktop width, phone width (375px), and inside its actual container or slide.
- Five-second read: from the screenshot alone, the takeaway, the hero mark, and the key value are obvious. If not, fix the emphasis or the form.
- Labels and annotations don't collide, clip, or overlap data; nothing truncates at phone width.
- It fits its context: matches the surrounding page's type, colors, and density, and the chart form suits the audience.
- Values on screen match the source data. Spot-check the hero value and one other.
- Run color-blindness emulation (DevTools rendering panel or equivalent) and check that series stay distinct.
- Hover and keyboard focus show correct tooltips; loading and empty states look right.
- Video: render stills at the frame the finding lands and at the end of the hold, at final output size, and check them the same way.
- Fix what you find and screenshot again. Report what you checked.

## States

- Loading: skeleton in the final chart shape and size, so nothing shifts.
- Empty: say why (no data for this range, filter too narrow) and offer the fix.
- Partial or incomplete periods: mark them (dashed line segment, "partial" label), never let a half month look like a drop.
- One data point: show the number, not a chart.
- Error: keep the last good data visible with a stale marker when possible.

## Motion

- Charts draw in once on load (600–900ms), and animate between states when filters change so people track what moved.
- No looping, counting-up numbers, or animation on scroll. Reduced motion shows the final chart.

## Charts in video

Same rules as above, adapted to a timeline the viewer can't pause or hover. Video projects with their own shot spec (for example nam-looks-into-it's C4) follow that spec first.

- One chart, one finding. If the narration makes two points, cut to a second chart.
- No tooltips exist, so every value the narration names is labeled on the chart. Label nothing it doesn't name, except the axis.
- Build order: frame and axes, then context series or bars, then the finding last. The finding lands on the frame its key word is spoken, not before.
- Timing at 30fps: axes 8 frames; each context element 6–10 frames with a 3–4 frame stagger; the finding 12–18 frames, ease out, no overshoot.
- Hold the finished chart at least 2s after the finding lands, and 4–8s total on screen. The viewer needs reading time for the title before anything moves.
- Annotations appear on their spoken word, after the finding, never with it.
- Bars grow from the baseline; lines draw left to right. Don't fly, spin, or bounce elements in, and keep the camera locked while the chart builds.
- Size for the smallest screen it plays on: on a 1080px-wide vertical frame, axis text at least 28px, value labels at least 36px, title at least 56px. Keep everything inside the platform safe zone.
- Show at most 8 bars or 3 lines. Round values to what is spoken ("about 40%" on screen reads 40%, not 39.7%).
- Values that count up must stop exactly on the verified number, on its word. Otherwise no count-ups (Motion rule above).
