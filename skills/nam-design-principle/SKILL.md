---
disable-model-invocation: true
name: nam-design-principle
description: Nam's UI design system, structured like Apple's Human Interface Guidelines (foundations, patterns, components). Use when designing, building, or reviewing any interface, page, component, form, dialog, or app screen, or when the user says "use my design principles".
---

# Nam design principles

A web design system modeled on Apple's Human Interface Guidelines and the look of Apple's own apps. When a choice isn't covered here, do what Health, Fitness, Stocks, Weather, or Settings do, while keeping WCAG contrast. A project's own design rules or brand system override anything here, including default colors and fonts.

## Core principles

1. **Hierarchy.** The main task is obvious. Each view has one purpose and one primary action. Controls and chrome defer to content.
2. **Harmony.** Color, type, spacing, and motion come from one set of tokens, so every part feels like the same product.
3. **Consistency.** Follow conventions people already know. The same action has the same name, icon, and position everywhere.

Underneath all three: clarity without clutter. Never add text to explain what the UI already shows. Put secondary explanations in tooltips instead of on the page. Don't leave space empty: fill it with text, images, or animation, and keep whitespace only where it makes the page cleaner and easier to read.

## How to apply

**Building UI**
1. Check the project for an existing design system or component. Reuse before creating.
2. Read [foundations.md](foundations.md) for tokens: color roles, type styles, spacing, motion.
3. Read [patterns.md](patterns.md) for the flows involved: forms, loading, feedback, destructive actions, navigation.
4. Read [components.md](components.md) for each component you build or use.
5. Read [data.md](data.md) for any chart, KPI tile, data table, or dashboard.
6. Run the checklist below before calling it done.

**Reviewing UI**
1. Walk the checklist below, then check the Do/Don't lines in the relevant sections.
2. Report findings by severity: broken (accessibility, missing states) first, then inconsistencies, then polish.

## Index

| File | Covers |
|---|---|
| [foundations.md](foundations.md) | Color, typography, layout, whitespace, motion, icons, accessibility, writing, dark mode, materials |
| [patterns.md](patterns.md) | Feedback, loading, forms, actions, destructive actions, interruptions, navigation, edge states |
| [components.md](components.md) | Buttons, text fields, dialogs, sheets, toasts, menus, navigation bars, grouped lists, cards, empty states |
| [data.md](data.md) | Dashboard hierarchy, KPI tiles, chart choice, creative forms and polish, Apple-style chart anatomy, annotations, chart marks, honesty check, series colors, accessibility, tables, number formatting, uncertainty and sample size, render check, data states, charts in video |

## AI slop tells

Patterns that make a design read as AI-generated. Each rule lives in the section linked; this list is for review passes.

- **Type:** Instrument Serif or similar trendy display serifs; one italic word in the headline; overused eyebrows; pills above the headline; numbered sections ([foundations](foundations.md#typography)).
- **Copy:** the words "quiet" and "real"; two-word sentences; little dots between words; made-up stats ([writing](foundations.md#writing), [emphasis](foundations.md#key-phrase-emphasis)).
- **Layout:** everything in a card; three icon cards in a row; colored left borders ([layout](foundations.md#layout-and-spacing), [cards](components.md#cards)).
- **Surface:** cream backgrounds; blurry glows behind the hero; dithering ([backgrounds](foundations.md#backgrounds)).
- **Data:** gauges and donut KPIs; a colored delta pill on every tile; titles that name the dataset instead of the takeaway; legends where direct labels fit; status colors used as series colors ([data](data.md)).
- **Icons and motion:** sparkle icons; arrows on every button; pulsing green dots; sections fading in on scroll ([icons](foundations.md#icons), [buttons](components.md#buttons), [motion](foundations.md#motion)).

## Checklist

- Every relevant state exists: hover, pressed, focus, disabled, loading, empty, error, success.
- Tested with long text, zero items, one item, and many.
- Keyboard only works end to end, focus is visible, Escape dismisses overlays.
- Touch targets are at least 44 × 44px.
- Light mode only unless the user asks for dark. Text contrast is 4.5:1 (3:1 for large text) in each mode built.
- Hero and section copy emphasizes its 1–3 key words, not whole sentences.
- Any widely recognizable brand or company shows its logo, not text.
- Colors come from role tokens; status color always pairs with text or an icon.
- One `accent`-filled primary action per view; everything interactive that's selected or a link uses `accent`.
- Text uses named type styles in rem, spacing uses the scale.
- Reduced motion shows the final state.
- Reduced transparency replaces blur with the solid surface color.
- No horizontal scroll at phone width.
- No copy the UI already communicates; extra context lives in tooltips.
- No colored accent stripes (thick left or top borders) on cards, banners, or tiles. For segment or persona identity, tint the whole card (soft color wash plus same-hue hairline border).
- Dashboards: the key number is top-left and largest, every KPI has context (vs period or target), chart titles state the takeaway, numbers are right-aligned with tabular figures.
- Charts: base size shown, source line present, palette tested for color blindness, text alternative states the takeaway.
- Charts were opened in the browser (or rendered as stills, for video) and screenshotted at desktop and phone width: the takeaway reads in five seconds, no labels collide or clip, and values match the source.
- None of the [AI slop tells](#ai-slop-tells).
- No empty areas without a purpose; whitespace separates, frames, or aids reading. Side-by-side boxes balance in height.

## Apple references

- HIG: [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Charts](https://developer.apple.com/design/human-interface-guidelines/charts), [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- WWDC22: [Design an effective chart](https://developer.apple.com/videos/play/wwdc2022/110340/), [Design app experiences with charts](https://developer.apple.com/videos/play/wwdc2022/110342/)
- [Apple Design Resources](https://developer.apple.com/design/resources/) for exact color values and UI kits.
