"""Find the slow seconds in a render: where the picture stops changing.

    uv run --with numpy python3 tempo.py out/draft.mp4 [--tail 1.2] [--window 1.5] > out/tempo.json

Samples a 192 px wide preview every 100 ms and compares each sample with the one 200 ms
earlier. A pixel counts as changed when any channel moves by more than 16. Reports, as a
fraction of the frame (whole frame and the centre half, where the read usually sits):
  weakest / strongest  the two lowest and the highest `--window` passages, by median change
  holds                runs of 1 s or more where under 2% of the frame changes
`--tail` leaves the final hold out. An editing aid, not a score: deliberate rests are fine.
"""
import argparse
import json
import subprocess

import numpy as np

W, STEP, LAG, THRESH, HOLD = 192, 0.1, 2, 16, 0.02


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
         "-show_entries", "format=duration", "-of", "json", path],
        check=True, capture_output=True, text=True,
    ).stdout
    info = json.loads(out)
    s = info["streams"][0]
    num, den = map(int, s["r_frame_rate"].split("/"))
    return s["width"], s["height"], num / den, float(info["format"]["duration"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--tail", type=float, default=0.0, help="seconds of final hold to ignore")
    ap.add_argument("--window", type=float, default=1.5, help="passage length in seconds")
    a = ap.parse_args()

    w, h, fps, dur = probe(a.video)
    ph = round(W * h / w / 2) * 2
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", a.video, "-vf", f"fps={1 / STEP},scale={W}:{ph}",
         "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        check=True, capture_output=True,
    ).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, ph, W, 3).astype(np.int16)
    changed = (np.abs(frames[LAG:] - frames[:-LAG]).max(axis=3) > THRESH)
    whole = changed.mean(axis=(1, 2))
    centre = changed[:, ph // 4: 3 * ph // 4, W // 4: 3 * W // 4].mean(axis=(1, 2))
    times = (np.arange(len(whole)) + LAG) * STEP
    keep = times <= dur - a.tail
    whole, centre, times = whole[keep], centre[keep], times[keep]

    n = max(1, round(a.window / STEP))
    wins = []
    for i in range(0, len(whole) - n + 1, max(1, n // 3)):
        t0, t1 = times[i], times[i + n - 1]
        wins.append({
            "start": round(float(t0), 2), "end": round(float(t1), 2),
            "frames": [round(t0 * fps), round(t1 * fps)],
            "whole": round(float(np.median(whole[i:i + n])), 3),
            "centre": round(float(np.median(centre[i:i + n])), 3),
        })
    by = sorted(wins, key=lambda x: x["whole"])
    weakest = []
    for win in by:
        if all(win["end"] < o["start"] or win["start"] > o["end"] for o in weakest):
            weakest.append(win)
        if len(weakest) == 2:
            break

    holds, run = [], None
    for t, v in zip(times, whole):
        if v < HOLD:
            run = run or [t, t]
            run[1] = t
        elif run:
            holds.append(run)
            run = None
    if run:
        holds.append(run)
    holds = [{"start": round(float(s), 2), "end": round(float(e), 2), "frames": [round(s * fps), round(e * fps)]}
             for s, e in holds if e - s >= 1.0 - 1e-6]

    print(json.dumps({
        "video": a.video, "fps": round(fps, 3), "duration": round(dur, 2),
        "median": {"whole": round(float(np.median(whole)), 3), "centre": round(float(np.median(centre)), 3)},
        "weakest": weakest, "strongest": by[-1] if by else None, "holds": holds,
    }, indent=2))


if __name__ == "__main__":
    main()
