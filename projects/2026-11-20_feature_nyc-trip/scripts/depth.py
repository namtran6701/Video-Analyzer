"""Depth maps for every photo: Depth Anything V2 Small (ONNX), white = near."""
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from huggingface_hub import hf_hub_download
from PIL import Image, ImageFilter

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
dst.mkdir(parents=True, exist_ok=True)
model = hf_hub_download("onnx-community/depth-anything-v2-small", "onnx/model.onnx")
sess = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
name = sess.get_inputs()[0].name
mean, std = np.array([0.485, 0.456, 0.406]), np.array([0.229, 0.224, 0.225])

for p in sorted(src.glob("*.jpg")):
    im = Image.open(p).convert("RGB")
    w, h = im.size
    s = 518 / min(w, h)
    iw, ih = round(w * s / 14) * 14, round(h * s / 14) * 14
    x = (np.asarray(im.resize((iw, ih), Image.BICUBIC), dtype=np.float32) / 255 - mean) / std
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    d = sess.run(None, {name: x})[0].squeeze()
    lo, hi = np.percentile(d, 1), np.percentile(d, 99)
    d = np.clip((d - lo) / (hi - lo), 0, 1)
    out = Image.fromarray((d * 255).astype(np.uint8)).resize((w // 2, h // 2), Image.BICUBIC)
    out.filter(ImageFilter.GaussianBlur(3)).save(dst / f"{p.stem}.png")
    print(p.stem, iw, ih)
