"""Measure cuts, bursts and holds in a reference video, including dark and letterboxed ones.

    uv run --with numpy python3 cuts.py ref.mp4 [--start 4.9] [--end 30] [--crop W:H:X:Y] [--ncc 0.6] [--beats beats.json] > cuts.json

Compares consecutive frames by correlation, which ignores brightness, so a cut between two
near-black frames counts as much as one in daylight. The letterbox is found and cropped unless
--crop is given ("none" keeps the full frame). Times are in the source's own clock.

Output: {fps, crop, shots, avg, median, cuts: [{t, frame, ncc}], bursts: [{start, end, cuts}], holds: [{start, end, dur}]}
  bursts  3 or more cuts in a row, each under 0.25 s apart
  holds   the shots of at least 0.8 s, longest first
  on_beat with --beats (motion-studio's beats.py output, same clock): share of cuts within 60 ms of a
          beat, next to the share random cuts would get. Only a clear gap means it is cut to the music
A fast move, flash or text on black can read as a cut, and a dissolve can be missed: check the strips.
"""
import argparse
import itertools
import json
import re
import statistics
import subprocess

import numpy as np

W, H, FLAT, BURST, HOLD, SYNC = 64, 64, 1.0, 0.25, 0.8, 0.06


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate",
         "-show_entries", "format=duration", "-of", "json", path],
        check=True, capture_output=True, text=True,
    ).stdout
    info = json.loads(out)
    num, den = map(int, info["streams"][0]["r_frame_rate"].split("/"))
    return num / den, float(info["format"]["duration"])


def letterbox(path, start, dur):
    log = subprocess.run(
        ["ffmpeg", "-ss", str(start), "-t", str(dur), "-i", path, "-vf", "cropdetect=limit=24:round=2:reset=0",
         "-an", "-f", "null", "-"],
        check=False, capture_output=True, text=True,
    ).stderr
    found = re.findall(r"crop=(\d+:\d+:\d+:\d+)", log)
    return found[-1] if found else None


def ncc(a, b):
    a, b = a - a.mean(), b - b.mean()
    sa, sb = a.std(), b.std()
    if sa < FLAT and sb < FLAT:
        return 1.0
    if sa < FLAT or sb < FLAT:
        return 0.0
    return float((a * b).mean() / (sa * sb))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--start", type=float, default=0.0)
    ap.add_argument("--end", type=float)
    ap.add_argument("--crop", help="W:H:X:Y, or none")
    ap.add_argument("--ncc", type=float, default=0.6, help="below this correlation, it is a cut")
    ap.add_argument("--beats", help="JSON with a beats list, in the source's clock")
    a = ap.parse_args()

    fps, total = probe(a.video)
    end = min(a.end or total, total)
    first = round(a.start * fps)
    crop = a.crop or letterbox(a.video, a.start, end - a.start)
    vf = f"fps={fps},scale={W}:{H}:flags=area,format=gray"
    if crop and crop != "none":
        vf = f"crop={crop}," + vf
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-t", str(end), "-i", a.video, "-vf",
         vf, "-f", "rawvideo", "-"],
        check=True, capture_output=True,
    ).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, H, W)[first:].astype(np.float32)

    cuts = []
    for i in range(1, len(frames)):
        r = ncc(frames[i - 1], frames[i])
        if r < a.ncc:
            cuts.append({"t": round((first + i) / fps, 3), "frame": first + i, "ncc": round(r, 2)})

    edges = [a.start, *(c["t"] for c in cuts), round(a.start + len(frames) / fps, 3)]
    lengths = [b - s for s, b in itertools.pairwise(edges)]

    bursts, run = [], []
    for c in [*cuts, None]:
        if c and (not run or c["t"] - run[-1] < BURST):
            run.append(c["t"])
            continue
        if len(run) >= 3:
            bursts.append({"start": run[0], "end": run[-1], "cuts": len(run)})
        run = [c["t"]] if c else []

    holds = sorted(
        ({"start": s, "end": b, "dur": round(b - s, 2)} for s, b in itertools.pairwise(edges) if b - s >= HOLD),
        key=lambda h: -h["dur"],
    )
    out = {
        "fps": round(fps, 3), "crop": crop, "shots": len(lengths),
        "avg": round(statistics.mean(lengths), 2), "median": round(statistics.median(lengths), 2),
        "cuts": cuts, "bursts": bursts, "holds": holds,
    }
    if a.beats and cuts:
        with open(a.beats) as f:
            beats = [b for b in json.load(f)["beats"] if edges[0] <= b <= edges[-1]]
        hit = sum(any(abs(c["t"] - b) <= SYNC for b in beats) for c in cuts)
        out["on_beat"] = {
            "share": round(hit / len(cuts), 2),
            "chance": round(min(1, 2 * SYNC * len(beats) / (edges[-1] - edges[0])), 2),
        }
    print(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
