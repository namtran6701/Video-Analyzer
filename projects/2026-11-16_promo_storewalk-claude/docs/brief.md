# Brief: Store Walk in Claude

Lines marked (draft) were written by Claude; replace any you want.

- Product: Store Walk App (storewalk.salesfactory.com)
- Feature name (word-stack line): Store Walk in Claude (draft)
- One-line promise: ask Claude for any shelf we've walked and see the photos right in the chat (draft)
- Runtime: 45s
- Audience: internal SF team (launch announcement)
- Aspect ratio: 16:9 (1920x1080), 30fps
- Tagline (closing line on black): "Store Walk, Now In Claude" (draft)
- Voiceover: yes, Gemini TTS + burned-in captions (user's call; breaks the music-only style). Voice picked from `list_gemini_voices` at the generation gate.

## Brand
- Font: IBM Plex Sans (cards, UI) + IBM Plex Mono 700 caps (labels), the app's own faces
- Colors: paper #fcfcf8, ink #000, dark teal #1c2c2e, lime #eeff97, muted #8d9696; 2px black borders, hard 4px offset shadows
- Accent word: lime highlighter block behind the word (lime text on white doesn't read)
- Logo: `storewalk_logo_black.svg` / `_white.svg` + "in Claude" pill
- Smoke tint: dark teal #1c2c2e instead of navy

## Scope
One feature only: Store Walk photos can now be searched from Claude (search_photos connector + in-chat gallery). Zip download, pitch writing and decks are out.

## Hero demo (act 3, 13s)
- Card: "Search Every Shelf, **Instantly**" (draft)
- Host: Claude chat, rebuilt in React; Store Walk connector chip in the composer
- Prompt: "show me empty facings at lowe's" (draft; live query returns 12 matches)
- Agent log (real tool steps): Connecting to Store Walk / search_photos "empty facings at Lowe's" / 12 matches / Rendering gallery
- Result + state change: Store Walk gallery renders inside the chat (rebuilt 1:1 from `gallery-widget.ts`, real thumbnails); cursor clicks #8 (Garner, NC, tagged Empty Facings) and the full-res original opens
- Card: "Right In The Chat, **Instantly**" (draft)

## Ladder (act 4, 9s): harder questions, same chat
1. Like A **Competitor Check?** → "competitor pliers next to channellock" (live: 6 strong matches, Greensboro/Jonesville/Holly Springs)
2. Or A **Price Audit?** → "low price signs on caulk end caps" (live: McKnight, Rural King, Lowe's with $ tags)
3. Even A **Whole Channel?** → "every end cap across farm stores" (to verify at capture)

## Payoff (act 5, 9s)
- "Ultimately, Your Own **Shelf Search**" (draft)
- Montage: rapid galleries from 6-8 more real queries, cuts accelerating
- "Everywhere": real photos from 4 channels (Big Box, Co-op, Farm, Pro)
- Stat beat: "1,915 Photos" (live count from the app)

## VO script (draft, ~70 words; captions off where a card says the same words)
| Act | Line |
|---|---|
| Name | Store Walk now works inside Claude. |
| Hero | Ask for what you need in plain English. Claude searches every store walk and shows the photos, right in the chat. |
| Ladder | Check a competitor. Audit a price. Sweep a whole channel. |
| Payoff | Nineteen hundred photos, every store we've walked. One question away. |
| Close | Store Walk in Claude. Connect it today. |

## Assets
- `public/ui/` Claude chat + Store Walk gallery screens at 3x (connectors menu, prompt typed, tool call, gallery, original open)
- `public/thumbs/`, `public/photos/` real search-result images (no screen recordings needed; everything is rebuilt UI)
- `public/brand/` Store Walk logo, fonts, colors
- Music: 3 short Lyria samples first (trap/cinematic in the lineup), then 2 full takes of the pick

## Must not
- Show any `.env` value, OAuth client secret, token, or the MCP endpoint URL in a readable way
- Invent photo or walk counts; use numbers from the live search or the app
- Show client-confidential photos without a check (pick neutral shelves)
