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
- Value uses Title 1 or Display with `tabular-nums`. Keep tiles in a row the same height.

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
| Exact values | Table | A chart with every value labeled |

- Bars, lines, and sparklines cover almost everything. No pies, donuts, gauges, 3D, or radar charts.
- Horizontal bars when labels are long or there are more than about 7 categories.
- Small multiples beat one chart with more than 4 series.

## Telling the story on the chart

- The title states the takeaway, not the dataset: "Returns fell 18% after the policy change", not "Returns by month". The subtitle carries units and period.
- Highlight what matters, mute the rest: the key series in `chart-1`, context series in `chart-muted`.
- Annotate the moment that explains the shape (launch, price change, outage) directly on the chart with a short label.
- Label series at the end of the line instead of a legend. Use a legend only when direct labels collide.
- Show the target or benchmark as a thin reference line with a label, not a second series.

## Chart marks

- Bar charts start at zero. Line charts may start elsewhere when the change is the point, and say so in the axis.
- Gridlines are faint `separator` and horizontal only; drop them when values are labeled. No chart borders or backgrounds.
- Axis text is Caption in `secondary-label`. Remove axis titles that repeat the subtitle.
- Bars: 2px corner radius at most, gaps about 30–50% of bar width. Lines: 2px, 2.5px for the highlighted series. Points only where values are read.
- Tooltips on hover and focus show the exact value, unit, and period. The chart must still make sense without them.
- Sort categories by value unless the order is inherent (time, age bands, steps).

## Series colors

Status colors (`success`, `destructive`, `warning`, `info`) mean status only. Charts get their own tokens, used in this order.

| Token | Light | Dark |
|---|---|---|
| `chart-1` | #2b6cb0 | #63a4e8 |
| `chart-2` | #d9622b | #f0905a |
| `chart-3` | #2f8f7a | #4fc3a8 |
| `chart-4` | #7c5cbf | #a78bfa |
| `chart-5` | #b7791f | #e0a83a |
| `chart-6` | #c2416b | #f07399 |
| `chart-muted` | #8a8a8a | #6b6b6b |

- All series colors reach 3:1 against `surface` in their mode.
- One series: `chart-1` only. More than 6 series: group the tail into "Other" or use small multiples.
- A category keeps its color across every chart on the page.
- Sequential data (heatmaps, choropleths): one hue from a light tint to `chart-1`. Diverging data: `chart-2` and `chart-1` through a neutral gray midpoint, centered on a meaningful value (zero, target, average).
- Brand colors replace these values, never the roles or the rules.
- Never rely on color alone: pair it with direct labels, position, or pattern.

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

## States

- Loading: skeleton in the final chart shape and size, so nothing shifts.
- Empty: say why (no data for this range, filter too narrow) and offer the fix.
- Partial or incomplete periods: mark them (dashed line segment, "partial" label), never let a half month look like a drop.
- One data point: show the number, not a chart.
- Error: keep the last good data visible with a stale marker when possible.

## Motion

- Charts draw in once on load (600–900ms), and animate between states when filters change so people track what moved.
- No looping, counting-up numbers, or animation on scroll. Reduced motion shows the final chart.
