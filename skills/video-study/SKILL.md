---
disable-model-invocation: true
name: video-study
description: Study a reference video and turn its visual grammar into a style guide, then a shotlist for a new video, then build and render it. Measures cuts, bursts and holds, on-screen text, speech, music and sound effects, works out how each shot was made, and finds reveals or highlights on request. Use when the user provides a reference video (file path) and wants a new video "in that style", a style breakdown, a shotlist, or says "study this video", "match this motion style", "make a video like this", "how was this video made".
---

# Video Study

Borrow the grammar of a reference video (palette, type, pacing, motion, sound), never its content, logos, characters, or copy. The end goal is a finished rendered video. If the user only wants the study ("how was this made"), stop after step 2.

## Files and when to read them

| File | Read when |
|---|---|
| `scripts/cuts.py` | Step 1: run it, don't read it. Cuts, bursts, holds, letterbox |
| `references/rea-video.md` | Step 1, when `command -v rea-video` finds it, or the user wants to install it |
| `references/analysis.md` | Step 1, before judging frames: how each shot was made, live action, story, sound, special moments |
| `references/style_guide_template.md` | Step 2 |

## Inputs

- Reference video: a local file path the user provides. Do not download anything unless the user gives a URL and asks for it.
- Brief: subject, duration, aspect ratio, and assets. If missing at step 3, ask once for all of it.

## Workflow

### 1. Extract and study

Work in `references/<name>/` (run the commands from there, with the video as `reference.mp4`). `<skill>` is this skill's folder.

**Look first.** Probe, then make a contact sheet at 2 fps (4 fps under 6s). Set the rows to `ceil(duration * fps / 6)`; past 10 rows, split it with `-ss`/`-t`:

```bash
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration,codec_name -of default=nw=1 reference.mp4
ffmpeg -i reference.mp4 -vf "fps=2,scale=320:-1,tile=6x10" -frames:v 1 contact.png
```

Find where the film itself starts and ends. A social wrapper (a creator's intro, a quote card, an outro) is not part of the style: leave it out of every measurement below.

**Cuts.**

```bash
uv run --with numpy python3 <skill>/scripts/cuts.py reference.mp4 --start <film start> --end <film end> > cuts.json
```

Then check it by eye. Every `burst` is either real fast cutting or one fast move (a scroll, a whip, a zoom) read as many cuts, and only a full frame rate strip tells which:

```bash
ffmpeg -ss <start> -t 1 -i reference.mp4 -vf "crop=<crop>,scale=240:-1,tile=8x8" -frames:v 1 strip.png
```

It can also miss a dissolve, or a small line of text swapped for another on black. Correct the shot list before using its numbers.

**Text, speech, sound.** With `rea-video` installed, follow `references/rea-video.md`. Without it:
- text: read it off frames at 4 fps or more, with in and out times to the nearest frame sampled
- tempo: motion-studio's `beats.py` on the extracted audio, if that skill is available. Pass its output to `cuts.py --beats` to see whether cuts follow the music
- level: `ffmpeg -i reference.mp4 -af ebur128 -f null -` shows where it builds and drops
- speech, effects and mood: what captions and pictures show, marked as inferred

If it isn't installed, say once that it would add speech, captions, separated stems and sound effect times, and carry on without it.

**Color.** Sample hex values from actual frames (dominant colors and key background/text pixels). Do not eyeball hex.

**Judge the frames** with `references/analysis.md`.

### 2. Write `docs/style_guide.md`

In the new video's project (study only: in `references/<name>/docs/`). Fill in `references/style_guide_template.md`. Sizes are relative to the picture height, so they scale. Every claim is measured, seen, or marked "inferred" or "to confirm" with what would settle it.

### 3. Write `docs/shotlist.md`

Only after the user gives the brief. Table per shot: number, start-end time, duration, job in the story, visual, on-screen text, camera move, transition in, audio cue, how it's made (lane, footage or stock). Durations must sum to the requested length. Use only assets the user provided. Never reuse the reference's content, logos, characters, or copy.

Keep the reference's rhythm and the order of jobs when they fit the brief. Don't map its shots one to one: that copies the film, not the style.

Shots that need filming or generated footage get a shoot or prompt list, see `references/analysis.md`. Generating footage costs money: list it, and generate only what the user approves.

### 4. Gate

Show the user both files in full. Stop. Do not write any build code until they say OK.

### 5. Build and render

After approval, build the video. If the `motion-studio` skill is available, use it (Remotion build, Blender plates, Lyria score conformed to the shotlist grid with synthesized drafts, SFX, scored critique loop). Ask whether the film gets a voiceover before the shotlist (default no; yes means Gemini TTS with captions). Otherwise pick the lightest toolchain that matches the shotlist (e.g. HTML + headless capture + ffmpeg).

Run `cuts.py` on the draft too and compare average shot, bursts and holds with the reference's. Render to `./out/`, verify duration, resolution, and frame rate with ffprobe, then send the final file to the user.

## Rules

- Detect the toolchain from the environment before running anything.
- Analysis stays on this machine. Never send the reference to an outside model (including `rea-video --vlm`, which uploads it to Google) unless the user asks for that on this video.
- Keep the user's requested duration and aspect ratio exactly.
- If the user restates a request after a concern, build it.
