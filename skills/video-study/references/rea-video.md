# rea-video: text, speech and sound measurements

[rea-video](https://github.com/JuneYaooo/rea-video) (Apache-2.0) is an optional local CLI. This file says how to run it and which of its answers to use. It was tested at the commit below on one fast, dark, 29s film that had been measured by hand.

## Install

Only when the user agrees: about 330 MB of packages, plus about 480 MB of models downloaded on first run to `~/.cache/rea-video/models`. Needs uv and ffmpeg. It lives outside the repo.

```bash
uv tool install --python 3.12 "rea-video[ocr,asr] @ git+https://github.com/JuneYaooo/rea-video@762fc6c62fdb504b6ae1a8956759c1f864d64120"
```

Use the CLI only. Don't install its plugin or skill: they bring their own workflow and product recommendations.

## Run

Give it the film alone: wrapper trimmed, letterbox cropped (`crop` from `cuts.json`). On the test film that took captions found from 4 to 20.

```bash
ffmpeg -ss <film start> -to <film end> -i reference.mp4 -vf "crop=<crop>" -c:v libx264 -crf 12 -c:a aac -b:a 256k film.mp4
env -u GEMINI_API_KEY -u GOOGLE_API_KEY rea-video decompose film.mp4 -o rea --lang en --no-vlm
```

Takes about 2 minutes for a 30s film, longer on the first run: run it in the background. Its times start at 0, so add the film start to compare with `cuts.json`.

## Read

Start with `rea/VIDEO.md`, then only the file you need. Skip `breakdown.json` (tens of thousands of tokens) and `video/remake.md` (it plans a copy of the original).

| File | Has | Trust |
|---|---|---|
| `video/transcript.vtt` | Speech with times | High. Check names and numbers against captions |
| `video/sound.md` | Tempo, key, sections, effects and what they land on | Tempo high. Effect times are candidates. Effect names, voice gender, TTS or human, and music source are guesses: say "to confirm" |
| `stems/*.wav` | Voice, music, effects, separated | Good. Run `beats.py` on `music.wav` (delay it by the film start, or shift its beats, before `cuts.py --beats`), and measure level on each stem |
| `video/packaging.md` | Each text line: in, out, position, color, entrance | Times and position good. OCR drops spaces and misreads letters; text color can come out inverted; short captions get missed. Read the wording and color off the frames |
| `video/rhythm.md` | Key frames inside each shot | Useful for when a move starts and lands |
| `video/timeline.md` | Shots and camera moves | Shots too coarse on fast edits: it found 22 where there are about 50. Use `cuts.json` |
| `video/look.md` | Framing, light, grade of filmed shots | Only for shots you have confirmed are filmed |
| `made~` labels anywhere | Live action, AI, 3D, code | Low without eyes. It called archive footage AI and 3D. Judge every shot yourself with `analysis.md` |

To look closer at a moment: `rea-video tiles film.mp4 --start 3.4 --end 4.4 --every 0.1 -o check.jpg`.

## Special moments

Only when the user asks for reveals, twists, climaxes, goofs or highlights. `rea-video moments rea --no-vlm` writes a task file and images and waits: look at the images, fill in the answer file as the task says, run it again, and repeat until it finishes. Results land in `rea/moments/` and `rea/video/moments.md`. Without the CLI, use the method in `analysis.md`.

## Don't use

`--vlm` (uploads the video) unless the user asks for it on this video. `remake`, `remake-plan`, `remake-run`, `drive`, `assemble` and `code-remake`: they recreate the original. `prefs` and `correct`: they store settings outside the repo.
