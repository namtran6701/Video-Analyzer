# Style guide: Store Walk in Claude

Base: deepseek-feature-video `references/style_guide.md`. Every structural rule there holds (claim then proof, one accent per card, no hard cuts in the hero demo, cuts accelerate after the ladder, cubic camera, springs inside UI, typing left-anchored at the final centered x). This file only maps the Store Walk brand onto its roles and lists the deviations.

## Role mapping

| Role | DeepSeek | Store Walk |
|---|---|---|
| `stage` | #fefefe | #fcfcf8 (app paper) |
| `stageSoft` | #f0f0f0 | #e9efef (app chip grey) |
| `ink` | #131c2c | #1c2c2e (app dark teal) |
| `inkDim` | ink 60% | #1c2c2e at 60% |
| `stackInk` | #485b67 | #8d9696 (app muted) |
| `accent` | #1d64db text | **lime block** #eeff97 behind the payoff word, ink text on top, 2px black border. Wipes in left to right over 6f (the "accent flip"). |
| `accentSoft` | #8098ec | #eeff97 at 50% |
| `night` | #000 | #000 |
| `smoke` | navy | #1c2c2e to #0f1a1b |
| UI chrome (Claude host) | product UI | neutral warm-white chat shell, Plex Sans; only the Store Walk gallery carries brand color |

## Type
- IBM Plex Sans 400 for statements and lead-ins (300 not shipped by the app; lead-ins use 400 at 60% ink). Never bold on cards.
- IBM Plex Mono 700, uppercase, 0.15em tracking: only inside the gallery and the "in Claude" pill.
- Sizes per the base guide (statement 68px, punch 110-120px, lead-in 44px, tagline 34px), times `u`.

## Deviations (user decisions)
- **Voiceover + burned-in captions** (base style is music only). Captions in Plex Sans 46px×u, backing #1c2c2e at 60%. Bottom band 80-92% of height, top band 6-18%. Captions `off` where the card says the same thing.
- Hero UI is laid out to stay clear of the bottom caption band; shots that need the bottom use `top`.
- The UI shadow follows the app: hard 4px offset in #1c2c2e on gallery cards; the floating chat window keeps the base guide's soft shadow.

## Audio
150 BPM grid (beat 12f, bar 48f). Energy arc per base guide. Music via Lyria (3 samples first, then 2 takes), music ducked under the VO by `mix.mjs`. SFX: key ticks, send click, push-through whoosh, riser/impact on energy steps. No chimes.
