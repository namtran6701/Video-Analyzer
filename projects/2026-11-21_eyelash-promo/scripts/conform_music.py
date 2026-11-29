"""Conform Lyria take A (already stretched to 144 BPM) to the shotlist.

The take's real drop lands on the reveal cut (frame 137). Before it, the take is silent, so the
groove from earlier in the track is spliced in, a whole number of bars back so the beat phase holds.

uv run --with numpy --with soundfile python3 scripts/conform_music.py out/music_a_st.wav public/music.wav
"""
import sys

import numpy as np
import soundfile as sf

DROP_SRC = 20.812  # drop attack in the stretched take
HIT_SRC = 19.55  # just before the 808 hit that opens the breakdown
DROP_VID = 137 / 30
END_VID = 362 / 30  # 9 shots + 75-frame end card
BAR = 4 * 60 / 144

src, sr = sf.read(sys.argv[1], always_2d=True)
if sr != 48000:
    sys.exit(f"expected 48 kHz, got {sr}")


def seg(t0: float, t1: float) -> np.ndarray:
    return src[round(t0 * sr) : round(t1 * sr)].copy()


def ramp(x: np.ndarray, fade_in: float = 0, fade_out: float = 0) -> np.ndarray:
    n_in, n_out = round(fade_in * sr), round(fade_out * sr)
    if n_in:
        x[:n_in] *= np.linspace(0, 1, n_in)[:, None]
    if n_out:
        x[-n_out:] *= np.linspace(1, 0, n_out)[:, None]
    return x


shift = DROP_SRC - DROP_VID  # video time -> source time for the breakdown and drop
splice = HIT_SRC - shift  # video time where the groove hands over to the breakdown
groove = ramp(seg(shift - 7 * BAR, shift - 7 * BAR + splice), fade_out=0.012)
tail = ramp(seg(HIT_SRC, END_VID + shift), fade_in=0.004, fade_out=1.0)
# The breakdown's 808 hit is hotter than the drop; pull it down so the reveal stays the loudest moment.
tail[: round((DROP_VID - splice) * sr)] *= 0.6
out = np.concatenate([groove, tail])[: round(END_VID * sr)]
sf.write(sys.argv[2], out.astype(np.float32), sr, subtype="FLOAT")
print(f"splice at {splice:.3f}s video, groove from {shift - 7 * BAR:.3f}s source, {len(out) / sr:.3f}s")
