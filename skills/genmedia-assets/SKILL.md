---
name: genmedia-assets
description: Generates images with OpenAI's model through Codex, and voiceovers, music, transcripts and audio mixes through the local Google Genmedia MCP servers (genmedia-gemini, genmedia-lyria, genmedia-avtool), without wasted calls, duplicate outputs or cloud uploads. Use when creating assets for a Remotion video or website, or when the user asks to generate an image, voiceover, narration, music bed, captions, or to mix audio.
---

# Genmedia Assets

Local MCP servers backed by Vertex AI (project `sf-internal-495418`) for voice, music, transcripts and mixing. Images go through Codex instead. Every call is billed. Outputs are **local only**: no bucket is configured.

## Hard rules

1. **Relative paths only.** Output dirs must be relative to the folder Claude Code was launched in. Absolute paths fail with `must be relative to the output root`. In Remotion, write to `public/images/`, `public/audio/`.
2. **Always pass an output location.** Without one, TTS and Lyria return raw base64 audio into context. TTS/image: `output_directory`. Lyria: `local_path`. avtool: `output_local_dir`.
3. **Never pass `gcs_bucket_uri` / `output_gcs_bucket`** unless the user asks for a cloud copy.
4. **Use the path the tool returns, not the one you requested.** Extensions are forced to the real media type (asking for `hero.png` can produce `hero.jpg`). Multiple outputs get `_1`, `_2` suffixes.
5. **Same filename overwrites silently.** Use distinct names per variant (`hero-v2`).
6. **One request, one asset.** Don't fan out parallel variants or retry a successful call. Before generating anything (images, voiceover, music), tell the user what and how many, and wait for the OK. Regenerations count too.
7. Video generation (`omni_video_generation`) is denied by settings. Don't attempt it.

## Images: Codex (OpenAI)

**Never use Google's image tools** (`nanobanana_image_generation`, `gemini_image_generation`). The user turned them off and settings deny them.

**Check Getty and Adobe Stock first** (see the Stock sourcing section in `motion-studio`, and the `getty-images` skill) when the image is a generic photo (objects, places, people, textures): Getty comps and free Adobe Stock only (never paid Adobe), and the user picks. Generate when neither has a fit, or the image must be specific (the product, a brand scene, an edit of a reference).

```bash
~/.claude/skills/genmedia-assets/scripts/codex_image.sh "<prompt>" public/images/<name>.png [reference images...]
```

- Runs on the user's ChatGPT sign-in, so it draws on their Codex limits and then their credits. One image takes about 35 seconds. Inside Codex itself, use the built-in image tool directly.
- State the shape in the prompt ("Vertical 9:16 portrait"); there is no size setting. A 9:16 request came back at about 940 x 1670, so check the size before a full-screen use.
- Pass reference images to keep a subject consistent across shots.
- For photos, ask for a candid phone photo in a normal place with natural light, and say "not a studio product shot".
- If Codex is signed out or hits a limit, stop and tell the user. Don't switch to another provider.

## Voice: `gemini_audio_tts`

- Always `gemini-3.8-flash-tts` (the best TTS model), never the lite tier. Two-speaker dialogue uses `speakers` + `turns`.
- `text` is read **verbatim**: no stage directions, speaker labels or headings inside it.
- `prompt` is a **short** style only: `warm, confident narrator`.
- Inline vocal events use angle brackets: `<short pause>`, `<laugh>`, `<sigh>`.
- 3.8 outputs WAV (`LINEAR16`) only. Convert with avtool if MP3 is required.
- Browse voices with `list_gemini_voices` (default voice: `Callirrhoe`). With no arguments it lists the 30 prebuilt voices; pass `language_code` (`en-US`) and `search` (`warm`, `narrator`) to search the Extended Voice Library, whose IDs (`achird`, `en-us-concierge-12`) work with 3.8 models only. Offer the user 2 or 3 picks with one line each. Keep one voice per project.

## Music: `lyria-3.5`

- Always use `lyria-3.5` (Google's flagship since Sept 2026, 44.1 kHz stereo). It's on the Gemini API only, not on the Vertex-backed `lyria_generate_music` tool, so run `python3 -I ~/.claude/skills/genmedia-assets/scripts/lyria.py "<prompt>" public/music_raw_a.wav` (WAV out; key from `GEMINI_API_KEY` or the project's `.env`, never printed). Only if no Gemini key exists, fall back to the MCP tool with `model_id: lyria-3-pro-preview`. Never use `lyria-3-clip-preview` or `lyria-002`.
- For background beds, say `instrumental, no vocals` in `prompt` (Lyria 3.x doesn't support `negative_prompt`).
- Prompt with genre, instruments, mood and tempo: `upbeat acoustic, soft guitar, light percussion, 100 BPM, optimistic`.
- `lyria.py` writes WAV. The MCP fallback always writes MP3 whatever extension you ask for; use the returned path and convert with ffmpeg.
- There is no tempo or length parameter: BPM and duration in the prompt are hints, and takes can miss both (tested: 122.5 BPM and 58 s for a 116 BPM, 34 s ask). Measure before using.
- `content_blocked` ("Request blocked for an unspecified policy reason") can hit a harmless prompt that succeeded seconds earlier. Reword once with plainer genre words and no brand or product context; don't retry the identical prompt.

## Captions: `gemini_transcribe`

- Run on the final voiceover with `enable_word_timestamps: true` and `language_codes: ["en-US"]` to get per-word timings that drive Remotion captions.
- Timings only, never caption text: it normalizes words (`four dollars ten` → `$4 ten`, `single-origin` → `single origin`), times in 100 ms steps, and can return a word whose end is before its start. Align the known script to it and force timestamps to increase.
- `smart_formatting` can't be combined with timestamps or diarization.
- Pass brand names in `custom_vocabulary`.

## Audio mixing: avtool (free, local ffmpeg)

For motion-studio films, skip this section: its `mix.mjs` (static gain, limiter, sidechain duck) replaces it. This is for quick one-off mixes outside motion-studio.

`ffmpeg_layer_audio_files` mixes at **full volume**, so music drowns the voice. Duck the music first:
1. `ffmpeg_adjust_volume` the music by `-12` dB (tested: voice stays clear).
2. `ffmpeg_layer_audio_files` with `[voice, quiet-music]`. The mix lasts as long as the longest input.

In Remotion, it's usually better to keep voice and music as separate `<Audio>` tracks and set `volume` there. Only pre-mix when a single file is required.

## Remotion workflow

In a motion-studio film, its Sound and Voiceover sections set the order and file names: Lyria takes to `public/music_raw_a` / `_b` (WAV from `lyria.py`; resample to 48 kHz before beat measuring and the conform), voiceover to `public/vo.wav` only if the user said yes to one, word timings to `docs/vo_words.json`, images to `public/images/`. Reference everything with `staticFile()`, using the paths the tools returned.
