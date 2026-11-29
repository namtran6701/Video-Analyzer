"""Build the bent grid line per photo from hand-placed lash-tip anchors.

Writes src/lashes.json (anchors, Bezier handles and a dense polyline in panel coords) and out/trace_check.png.

uv run --with numpy --with pillow --with scipy python3 scripts/trace_lashes.py
"""
import json
import pathlib

import numpy as np
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[1]
W, H = 972, 1296
UP, LO = round(H / 3), round(2 * H / 3)

# Lash-tip anchors (panel px, 972x1296), read off a 50 px grid on the unmirrored crops. The lower third line bends over them.
CFG = {
    "p1": dict(line=LO, tips=[(110, 860), (180, 770), (270, 690), (360, 637), (450, 619), (540, 622), (600, 645), (650, 715), (690, 790)]),
    "p2": dict(line=LO, tips=[(243, 763), (306, 682), (378, 637), (450, 619), (540, 619), (630, 637), (684, 691), (705, 770)]),
    "p3": dict(line=LO, tips=[(390, 775), (440, 700), (500, 650), (576, 619), (666, 601), (740, 610), (800, 640)]),
    "p4": dict(line=LO, tips=[(296, 661), (386, 597), (476, 559), (553, 539), (630, 539), (707, 559), (771, 597), (810, 661), (823, 739)]),
    "p5": dict(line=LO, tips=[(217, 790), (301, 687), (365, 623), (442, 571), (519, 546), (596, 533), (673, 533), (737, 552), (776, 591), (800, 690)]),
    "p6": dict(line=LO, tips=[(250, 870), (306, 772), (378, 691), (468, 637), (558, 601), (648, 592), (720, 610), (774, 664), (800, 727)]),
}
GAP = 30  # line rides this far above the tips
CORNER = 25  # and this far past the first and last tip, so splayed corner lashes stay clear
LEAD = 150  # flat run into and out of the bend, shortened (not below 70) so it lands 30 px inside the panel


def curve(p: np.ndarray, flat: set[int], n: int = 24):
    """G1 cubic spline through p. Knots in `flat` (on the straight track) get a horizontal tangent;
    the rest take the chord direction. Handles are a third of each segment, so nothing overshoots."""
    u = np.zeros_like(p)
    for i in range(len(p)):
        if i in flat or i in (0, len(p) - 1):
            u[i] = [1, 0]
        else:
            d = p[i + 1] - p[i - 1]
            u[i] = d / np.linalg.norm(d)
    dense, handles = [], [[None, None] for _ in p]
    for i in range(len(p) - 1):
        L = np.linalg.norm(p[i + 1] - p[i]) / 3
        c1, c2 = p[i] + u[i] * L, p[i + 1] - u[i + 1] * L
        handles[i][1], handles[i + 1][0] = c1, c2
        t = np.linspace(0, 1, n, endpoint=False)[:, None]
        dense.append((1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * c1 + 3 * (1 - t) * t**2 * c2 + t**3 * p[i + 1])
    dense.append(p[-1:])
    handles[0][0], handles[-1][1] = 2 * p[0] - handles[0][1], 2 * p[-1] - handles[-1][0]
    return np.vstack(dense), [[h.round(1).tolist() for h in hs] for hs in handles]


out, checks = {}, []
for name, c in CFG.items():
    tips = np.array(c["tips"], float) - [0, GAP]
    tips[0, 0] -= CORNER
    tips[-1, 0] += CORNER
    L = c["line"]
    # Straight track, a flat lead-in, the tips, a flat lead-out; lead knots may sit past the panel edge.
    lead_in = np.clip(tips[0, 0] - 30, 70, LEAD)
    lead_out = np.clip(W - 30 - tips[-1, 0], 70, LEAD)
    knots = [(min(0, tips[0, 0] - lead_in - 60), L), (tips[0, 0] - lead_in, L)] + tips.tolist()
    knots += [(tips[-1, 0] + lead_out, L), (max(W, tips[-1, 0] + lead_out + 60), L)]
    knots = np.array(knots, float)
    dense, handles = curve(knots, {1, len(knots) - 2})
    out[name] = dict(
        line=L,
        anchors=knots.round(1).tolist(),
        handles=handles,
        pts=dense[::2].round(1).tolist() + [dense[-1].round(1).tolist()],
    )

    img = Image.open(ROOT / f"public/photos/{name}.jpg").convert("RGB").resize((W, H), Image.LANCZOS)
    chk = img.copy()
    d = ImageDraw.Draw(chk)
    d.line([tuple(p) for p in dense], fill=(255, 255, 252), width=5)
    for x, y in knots:
        d.rectangle([x - 7, y - 7, x + 7, y + 7], outline=(40, 120, 255), width=3)
    checks.append(chk.resize((W // 3, H // 3)))

(ROOT / "src/lashes.json").write_text(json.dumps(out))
sheet = Image.new("RGB", (W // 3 * 6, H // 3))
for i, t in enumerate(checks):
    sheet.paste(t, (i * (W // 3), 0))
sheet.save(ROOT / "out/trace_check.png")
