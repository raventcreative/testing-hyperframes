"""Foreground = person (u2net_human_seg) + podium (isnet-general-use, lower part only, holes filled).
Usage: python -I tools/merge_podium.py <project_dir>   -> source/cut_fg.png"""
import sys, os, cv2, numpy as np
from PIL import Image
d = sys.argv[1]; S = os.path.join(d, "source")
ph = np.array(Image.open(os.path.join(S, "photo.jpg")).convert("RGB"))
hu = np.array(Image.open(os.path.join(S, "cut_human.png")))[..., 3].astype(np.float32) / 255
ge = np.array(Image.open(os.path.join(S, "cut_general.png")))[..., 3].astype(np.float32) / 255
H, W = hu.shape
Y0 = 2450                                    # podium + laptop start below this row; above it only the person matte is used (no hair artefact)
pod = np.zeros_like(ge); pod[Y0:] = ge[Y0:]
m = (pod > 0.5).astype(np.uint8)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((45, 45), np.uint8))
# the black leather front panel (dark, partly missed by the model): fill its quad
quad = np.int32([[692, 2870], [1046, 2870], [1096, H], [724, H]])
cv2.fillPoly(m, [quad], 1)
# fill enclosed holes
# (no flood fill: the gaps between the chrome legs, body and person are real background)
# drop wood-wall slivers caught between the legs (warm beige; chrome is neutral, the panel is dark, skin is in the person matte)
f = ph.astype(np.float32) / 255; wood = ((f[..., 0] - f[..., 2]) > 0.10) & (f.max(axis=2) > 0.45)
wood = cv2.morphologyEx(wood.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
m = m * (1 - wood)
podA = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.5)
podA = np.maximum(podA * (np.arange(H)[:, None] >= Y0 - 20), 0)
a = np.maximum(hu, podA)
out = np.dstack([ph, (np.clip(a, 0, 1) * 255).astype(np.uint8)])
Image.fromarray(out).save(os.path.join(S, "cut_fg.png"))
prev = Image.new("RGBA", (W, H), (40, 200, 90, 255)); prev.alpha_composite(Image.fromarray(out)); prev.convert("RGB").resize((756, 1008)).save(os.path.join(S, "prev_fg.jpg"))
print("ok")
