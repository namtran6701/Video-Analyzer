# Judging the frames

Method adapted from [rea-video](https://github.com/JuneYaooo/rea-video) (Apache-2.0, see `LICENSE-rea-video`), rewritten and changed for this skill.

## Evidence

- Keep three kinds apart: **measured** (a tool gave the number), **seen** (visible in a frame you can name), **inferred** (everything else).
- When a tool and the frames disagree, the frames win. Open the strip before overruling either.
- If two answers are close, write both and what would settle it: "filmed or AI, to confirm: needs the original file, this one is re-encoded". Never pick one to sound sure.
- Before calling a shot AI, write down the best reason it might be filmed.
- You can't hear. Anything about how the sound feels is inferred.

## How each shot was made

One label per shot, for the base picture. Text, stickers and frames laid on top are listed separately.

| Label | Looks like | How we'd make it |
|---|---|---|
| Filmed | Grain that changes every frame, handheld drift, correct hands, text and physics | User's footage, or a shoot list |
| Archive or film clip | Known people or places, mixed grades and eras, broadcast or film softness | Stock (motion-studio `stock.md`). Never the reference's clips |
| AI video | Edges that boil, fingers or lettering that morph, floaty slow motion, crowds that melt | Generated footage, on approval |
| Avatar | Locked frontal shot, only mouth and head move | User's footage, or generated on approval |
| 3D render | Clean materials, stable geometry, real shadows between objects | R3F lane; Blender only for what R3F can't sell |
| Code or template | Flat color, few colors, straight edges, background frozen while parts move. Includes glows, gradients, particles and UI rebuilt in code | 2D lane; R3F for particles |
| Screen recording | Dense small text, whole-page scroll, a real cursor | Capture the user's real product |
| Still with a move | Whole frame scales or pans as one sheet, nothing moves inside | One image plus a camera move |
| Held frame | Identical frames | One image or card |
| 2D animation, stop-motion | Drawn poses; or real clay, paper or felt moving in steps | 2D lane; stop-motion needs a real shoot |

Traps:
- Re-encoded social downloads lose grain, so "no noise" proves nothing about AI.
- About 20% repeated frames means a 24 fps source: film, 3D or AI, not AI alone.
- Dark UI close-ups are code or screen recordings, not 3D, however glossy.
- On filmed shots, look for AI edits too: flickering face edges or hairline, a mouth that doesn't match the jaw, halos around hair.

## Filmed shots

Skip this when there are none. For each setup, not each shot:
- **Framing:** shot size, camera height, where the subject sits
- **Camera:** locked, handheld or gimbal; the move and its speed; slow motion or speed ramps
- **Light:** key direction and height, soft or hard, how dark the shadow side is, warm or cool, rim light, practicals in frame
- **Grade:** saturation, contrast, black level, color cast
- **Edit:** jump cuts, punch-ins, share of inserts

For a shoot list, group shots by setup rather than film order, with the light and gear each one needs.

## Story

Give every shot or act one job: grab attention, set up, show the problem, add information, turn, prove, pay off, close. Write the line of jobs with times. This is what transfers to a new film; the subject doesn't.

Then 3 to 5 lines on what makes it work, each tied to a time and something visible.

## Rhythm

- Average shot length hides the pattern. Report bursts and the hold that follows each one.
- "Cut to the beat" needs `on_beat` share clearly above `chance`. If they're close, the cuts follow the voice or a frame count: check which.
- List transitions that aren't hard cuts, with length in frames.

## Sound

- Three layers: voice, music, effects. Say what each does per act, and where each goes silent.
- Match effects to what they land on (a cut, text appearing, a click). An effect with nothing on screen is usually a riser or part of the music.
- Note the loudest and quietest moments and what's on screen there.

## Text

Per style of text: role, position, size relative to picture height, color, box or outline, how it enters and leaves, words per line, and what it's timed to (voice, cut or beat).

## Special moments

Only when the user asks for reveals, twists, climaxes, goofs or highlights.
1. Read the whole script and contact sheet, and pick candidate passages.
2. For each, find four frames: starting state, key action, the frame where it changes, the reaction. The change often comes before the camera shows it.
3. Tell it in 3 to 6 steps. Keep what's visible apart from how it was probably done.

## Prompts for generated footage

When the shotlist needs footage nobody can film or find:
- Join shots that share a set and a subject into one generation, so they match. Split only at the model's length limit.
- Write what moves, where it starts and ends, the camera move, the light and the framing. Describe visible expression and gesture, not "happy" or "sad".
- Never ask the model for text, captions, logos or UI: those go on top in the build.
- Never prompt for the reference's people, brands or exact scenes.
