"""Crop the 6 Amber photos past their baked-in text and apply one warm grade.

uv run --with numpy --with pillow --with scikit-image python3 scripts/prep_photos.py
"""
import pathlib

import numpy as np
from PIL import Image, ImageFilter, ImageOps
from skimage.color import lab2rgb, rgb2lab

SRC = pathlib.Path(__file__).resolve().parents[2] / "2026-10-25_promo_amber-lashes/public/photos"
OUT = pathlib.Path(__file__).resolve().parents[1] / "public/photos"

# x, y, w, h in source pixels; w/h = 0.75 to match the 972x1296 (3:4) panel.
CROPS = {
    "p1": ("ab3575d8", (0, 0, 1080, 1440)),
    "p2": ("06adbc83", (1350, 0, 1000, 1333)),
    "p3": ("a89ae0d6", (975, 1300, 957, 1276)),
    "p4": ("2bbb27a9", (1200, 1295, 750, 1000)),
    "p5": ("e6e89012", (610, 0, 980, 1307)),
    "p6": ("cd71f446", (100, 1150, 859, 1145)),
}


# One look for the whole set: skin midtones of every photo are pulled toward this warm Lab target,
# then the same tone curve goes on top. Strengths below 1 keep each client's real skin depth.
TARGET = dict(L=65.0, a=13.2, b=21.2)  # hue 58 deg, chroma 25
CAST_STRENGTH, LIGHT_STRENGTH = 0.8, 0.6


def grade(im: Image.Image) -> Image.Image:
    a = np.asarray(im).astype(np.float32) / 255
    hsv = np.asarray(im.convert("HSV")).astype(np.float32)
    hue = hsv[..., 0] * 360 / 255
    # Pull the turquoise salon pillow toward neutral before matching, so it doesn't skew the cast.
    cyan = np.clip(1 - np.abs(hue - 188) / 36, 0, 1)[..., None]
    grey = a.mean(axis=2, keepdims=True)
    a = a * (1 - 0.92 * cyan) + grey * 0.92 * cyan

    lab = rgb2lab(a)
    L = lab[..., 0]
    mid = (L > 35) & (L < 92)  # skin and midtones; skips lashes, pupils and speculars
    lab[..., 1] += (TARGET["a"] - lab[..., 1][mid].mean()) * CAST_STRENGTH
    lab[..., 2] += (TARGET["b"] - lab[..., 2][mid].mean()) * CAST_STRENGTH
    goal = L[mid].mean() + (TARGET["L"] - L[mid].mean()) * LIGHT_STRENGTH
    gamma = np.log(goal / 100) / np.log(L[mid].mean() / 100)
    lab[..., 0] = 100 * (np.clip(L, 0, 100) / 100) ** gamma
    a = lab2rgb(lab)

    # Shared tone curve: gentle S for contrast, blacks lifted a touch.
    a = a + 0.06 * np.sin(2 * np.pi * a) * -0.5
    a = 0.03 + 0.97 * a
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


OUT.mkdir(parents=True, exist_ok=True)
for name, (src, (x, y, w, h)) in CROPS.items():
    im = ImageOps.exif_transpose(Image.open(SRC / f"{src}.jpg")).convert("RGB")
    out = grade(im.crop((x, y, x + w, y + h))).filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))
    out.save(OUT / f"{name}.jpg", quality=95)
    print(name, w, h)
