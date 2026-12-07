# Foundations

The tokens every pattern and component is built from. Default values follow Apple's own apps (HIG, 2025 values); a project brand replaces the values, never the roles. When something isn't covered here, do what Apple's apps do (Health, Fitness, Stocks, Weather, Settings), while keeping WCAG contrast.

## Color

Name colors by role, never by value. Components reference roles only, so theming and dark mode change tokens, not code. The palette is Apple's: black, white, and system grays, one blue accent for interaction, and color otherwise reserved for meaning.

| Role | Light | Dark | Use |
|---|---|---|---|
| `label` | #000000 | #ffffff | Primary text |
| `secondary-label` | #6c6c70 | #aeaeb2 | Supporting text, metadata |
| `separator` | #d1d1d6 | #3a3a3c | Dividers, borders |
| `fill` | #e5e5ea | #2c2c2e | Selected and pressed backgrounds, chips |
| `surface` | #ffffff | #1c1c1e | Cards, grouped lists, dialogs, panels |
| `canvas` | #f2f2f7 | #000000 | Page background |
| `accent` | #1e6ef4 | #1e6ef4 | Primary buttons, links, selected controls, focus rings |
| `on-accent` | #ffffff | #ffffff | Text and icons on `accent` |
| `destructive` | #e9152d | #ff4245 | Delete, irreversible actions, errors |
| `success` | #008932 | #30d158 | Confirmation |
| `warning` | #c55300 | #ff9230 | Caution |
| `info` | #1e6ef4 | #0091ff | Neutral notices, links on dark |

- Values are Apple system colors and grays. Where Apple's default color fails 4.5:1 for text (its blue, red, green and orange do on white), the light value is Apple's increased-contrast variant.
- `accent` is the app's one tint, as in Apple's apps: the background of the primary button, links, the selected tab or toggle, and focus rings. It never decorates, and it never replaces a status color.
- Use a status color only for that status, always paired with text or an icon. Apps get these tokens, and Tailwind classes like `text-label` and `bg-surface`, by installing the `nam-theme` registry item.
- Verify contrast for every text and background pair in the modes you build (light by default).

✅ Do: `color: var(--secondary-label)`; a blue Done button and gray secondary buttons.
❌ Don't: hardcode hex in components, use destructive red for emphasis, or fill several buttons in one view with `accent`.

## Dark mode

Build light mode only. Do not build dark mode, a theme toggle, or `prefers-color-scheme` handling unless the user explicitly asks. The Dark column above and the rules below apply only when they do.

Dark mode is its own palette, not an inversion.

- Black canvas, #1c1c1e surfaces, and lighter grays for raised layers, as in Apple's apps. Show elevation with lighter surfaces, not shadows.
- Status and chart colors switch to Apple's brighter dark variants.
- Respect `prefers-color-scheme` and offer a manual override.

❌ Don't: put long text straight on the black canvas; it sits on `surface`.

## Materials

Apple's Liquid Glass: translucent glass is the layer of controls and navigation that floats over content (tab bars, toolbars, sticky headers, floating buttons, sheets). Content itself is never glass.

- Glass takes its color from what's behind it. Tint only the primary action with `accent`; leave the rest neutral.
- Keep at least 85% surface behind text so it still passes contrast.
- Never put glass on content, behind long text, or on top of other glass.
- Under `prefers-reduced-transparency`, replace the material with the solid surface color.

✅ Do: a floating tab bar with `color-mix(in srgb, var(--surface) 85%, transparent)`, a backdrop blur, and a hairline `separator` edge.
❌ Don't: glass cards, glass behind body text, or every toolbar button tinted blue.

## Backgrounds

Flat canvas and surface colors stay the default because they never compete with content. Give hero and feature sections identity with a layered background instead.

- Pull in a few images tied to the subject, tint them toward the neutral palette, and add a light texture on top.
- Map darks to a dark gray instead of pure black and lift lights only slightly, so contrast stays low and the layer reads as atmosphere, not content.
- Keep text on it at 4.5:1, add a solid scrim where it falls short, and keep long reading areas on a flat surface.
- Lights are neutral off-white, never warm cream or beige. Texture is paper or newsprint grain, never dithering or halftone gradients.

✅ Do: a pricing-report hero over tinted scans of charts and newsprint with a faint grain.
❌ Don't: use unrelated stock imagery, full-contrast photos behind text, layered backgrounds on every section, or blurry color glows and gradient blobs behind the hero.

## Typography

Font stack: `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`, which renders San Francisco on Apple devices. Sizes and leading follow Apple's Dynamic Type scale (iOS points as px); Display is the one web-only addition. No trendy display serifs (Instrument Serif and its look-alikes) unless the brand requires them. Use named styles, never ad hoc sizes. Set sizes in rem so text follows the browser font-size setting; values below are px at the 16px default.

| Style | Size / line height | Weight | Use |
|---|---|---|---|
| Display | clamp(40px, 6vw, 64px) / 1.05 | 700 | Hero headline on marketing pages, once per page |
| Large Title | 34px / 41px | 700 | Page title in apps and dashboards |
| Title 1 | 28px / 34px | 600 | Section title |
| Title 2 | 22px / 28px | 600 | Subsection, dialog title |
| Title 3 | 20px / 25px | 600 | Group title, chart title |
| Headline | 17px / 22px | 600 | Card title, list group header, emphasized body |
| Body | 17px / 22px | 400 | UI text; long reads use 17–18px / 1.6 |
| Callout | 16px / 21px | 400 | Callouts, emphasized supporting text |
| Subhead | 15px / 20px | 500 | Buttons, controls, tabs |
| Footnote | 13px / 18px | 400 | Metadata, helper text |
| Caption | 12px / 16px | 500 | Labels, chips, timestamps, axis text |
| Caption 2 | 11px / 13px | 500 | Dense secondary labels only |

- Keep weights between 400 and 700; 700 only for Display and Large Title. Hierarchy comes from size and weight, not color alone.
- Sentence case everywhere. Let text wrap; never truncate content people need.
- The headline opens the section. No eyebrow labels above titles by default (one per page at most, and only when it adds information), and no pills or badges stacked above the headline.
- Don't number sections ("01", "02") unless the content is a real sequence of steps.

### Key phrase emphasis

In high-impact copy (hero headline and subhead, section titles, key stats), emphasize the words that carry the meaning so a skim still gets the point.

- Emphasize 1–3 words or one short phrase per sentence: the outcome, number, or differentiator. Never whole sentences.
- Use bold, or bold with an underline. Don't use status colors or italics, including the lone italic word in a headline.
- Underline only the emphasized phrase, and never on text that sits next to links or is clickable, so it isn't mistaken for a link.
- At most one emphasized phrase per heading. If everything is emphasized, nothing is.
- Body text stays plain; emphasize there only for a critical warning or term.
- Use `<strong>` for the emphasis so assistive technology gets it too.

- Numbers must be real and sourced. Never invent stats to fill a hero or stat row; mark placeholders as placeholders.

✅ Do: "Cut reporting time by **70%**".
❌ Don't: "**Cut reporting time** by **70%** with **our platform**".

## Layout and spacing

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px. Nothing off the scale.
- Reading width around 60–70 characters.
- Prefer whitespace to decorative containers. Use subtle dividers and restrained shadows. Not everything goes in a card: text, lists, and sections sit on the canvas.
- Avoid the default row of three icon cards. Lay features out from their content: a list, a table, a comparison, or one feature with an image.
- Corner radius: 8px small elements, 12px controls, 20–24px cards and dialogs.
- Mobile gutters are 16px. Stack cramped columns, keep controls reachable, never scroll horizontally.

## Whitespace

Fill the page with purpose. Landing pages and views should not feel empty: use text, images, or animation to put space to work. Leave whitespace only when it earns its place, by separating groups, framing the primary action, or improving readability. Every empty area should make the page look cleaner, not unfinished. Boxes placed side by side should balance: match their heights, rebalance the content between them, or stack them, so a shorter box never leaves a gap below it.

✅ Do: pair a short headline with an image or animation that fills the space beside it.
❌ Don't: leave large blank bands between sections, center a few words in an otherwise empty viewport, or put a short card next to a much taller one.

## Motion

Motion communicates state, hierarchy, and relationships. It never decorates.

| Use | Duration |
|---|---|
| Control feedback (hover, press) | 150–250ms |
| Dialogs, sheets, popovers | 300–450ms |
| Entrances on load or state change, with small staggers | 600–900ms |

- Animate `transform` and `opacity` only. Ease out on enter; exit faster than enter.
- Don't fade or slide sections in as they scroll into view. Content is there when people arrive. At most one scroll-driven set piece per page.
- Status dots are static. No pulsing "live" dots.
- Avoid heavy bounce. Keep ambient animation away from reading areas.
- Under `prefers-reduced-motion`, remove nonessential movement and show the final state. Feedback must still be understandable without animation.

Tooling, one per element, never two animating the same one:
- **CSS transitions** for hover and press feedback.
- **Motion** (`motion/react`) for all other UI motion: `AnimatePresence` for exits, `layout`/`layoutId` to grow panels from their trigger, springs for enters. Wrap the app in `<MotionConfig reducedMotion="user">`.
- **GSAP** only for editorial set pieces: a scroll-driven hero sequence (one per page), `SplitText` headlines, SVG draw and morph. Never for dialogs, menus, or toasts.

✅ Do: grow a panel from the control that opened it.
❌ Don't: animate width or top, or loop motion near text.

## Icons

- One icon family with consistent stroke. 16px in controls, 20–24px in navigation.
- On the web, use Lucide (`lucide-react`): its thin, even stroke is the closest match to SF Symbols. SF Symbols are licensed for Apple-platform apps; check its terms before using it anywhere else.
- Icons take the color of the text beside them; `accent` only on interactive or selected icons.
- Pair icons with labels unless the meaning is universal: close, search, copy, add, delete, settings.
- Icon-only controls need an accessible name and a tooltip. Decorative icons are hidden from assistive technology.

❌ Don't: invent metaphors, mix filled and outlined styles in one view, or use sparkle icons to signal AI or "magic".

### Brand logos

When a dashboard or front-end UI shows any widely recognizable brand or company, in any industry, render its logo instead of the name as text. Walmart, Amazon, and Google are examples, not a limit.

- Use the brand's official logo or a logo asset from the project. Don't redraw or approximate it.
- Keep the brand name as `alt` text and as the accessible name.
- Size logos to a consistent height within a view; keep them in their original colors.
- Fall back to the text name only when no logo is available, or the brand isn't widely recognizable.
- The one-icon-family rule above does not apply to brand logos.

## Accessibility

- Touch targets at least 44 × 44px.
- Contrast 4.5:1 for normal text, 3:1 for large text and UI boundaries.
- Visible focus on every interactive element, never hidden behind sticky headers or overlays.
- Full keyboard support; Escape dismisses dialogs, menus, and popovers.
- Accessible names on every control. Semantic HTML before ARIA.
- Never rely on color, hover, icons, or motion alone to carry meaning.
- Offer a single-pointer alternative to any drag interaction.
- Don't ask people to re-enter information they already gave in the same flow.

✅ Do: test every flow with only a keyboard, then with a screen reader.
❌ Don't: remove focus outlines or put essential actions behind hover.

## Writing

- Use sentence case, familiar words, and the shortest wording that keeps the meaning.
- Include text only when it identifies content, clarifies a choice, enables an action, or explains a necessary next step.
- Front-load the key word in labels and headings.
- Errors say what happened and how to fix it, without blaming the person.
- Write full sentences. No strings of two-word fragments ("Fast. Simple. Done.").
- Separate items with layout or commas, not middle dots ("Fast · Secure · Simple").
- Ban the filler words "quiet" ("quiet confidence", "quietly powerful") and "real" ("real results", "real impact").

✅ Do: "Billing settings", not "Settings for billing".
❌ Don't: use jargon, internal names, slogans, or captions that repeat the heading.
