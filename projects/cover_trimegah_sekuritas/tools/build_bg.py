"""Navy testimonial-teaser background (same system as projects/cover_sebastian_tedy/tools/build_bg2.py, navy version).
The room = the original photo, graded to the navy brand (desaturated + mapped to #0a0d2c..#6f8fb8) and softly blurred; the person =
the rembg cut-out from the SAME photo, kept sharp at exactly the same position, so the podium in front of him stays in front.
Usage: python -I tools/build_bg.py <project_dir> <cutout.png> [scale] [head_top_y]"""
import sys, os, cv2, numpy as np
from PIL import Image
d, cutname = sys.argv[1:3]
SC = float(sys.argv[3]) if len(sys.argv) > 3 else 0.85
HEADY = float(sys.argv[4]) if len(sys.argv) > 4 else 600
ph = cv2.imread(os.path.join(d, "source", "photo.jpg")).astype(np.float32) / 255; H0, W0 = ph.shape[:2]
cu = np.array(Image.open(os.path.join(d, "source", cutname)).convert("RGBA")).astype(np.float32) / 255
al = cv2.GaussianBlur(cv2.erode(cu[..., 3], np.ones((3, 3), np.uint8)), (0, 0), 0.8)   # shave the 3 px fringe, soft edge
# placement: head top + head centre from the matte
ys, xs = np.nonzero(al > 0.5); top = ys.min()
band = al[top:top + 260] > 0.5; hx = np.nonzero(band.any(axis=0))[0]; HX = (hx.min() + hx.max()) / 2
if len(sys.argv) > 5: HX = float(sys.argv[5])      # frame centre override (e.g. to keep the podium in frame)
CW, CH = 1080, 1920
A = np.float32([[SC, 0, 540 - HX * SC], [0, SC, HEADY - top * SC]])
# room look: navy duotone
g = cv2.cvtColor(ph, cv2.COLOR_BGR2GRAY)[..., None]
lo = np.float32([44, 13, 10]) / 255; hi = np.float32([184, 143, 111]) / 255   # BGR of #0a0d2c and #6f8fb8
duo = lo + (hi - lo) * np.clip(g * 0.95, 0, 1)
room = duo * 0.88 + (g * 0.55) * 0.12
room = cv2.GaussianBlur(room, (0, 0), 11)            # source scale; ~5 px on canvas
img = cv2.warpAffine(room, A, (CW, CH), flags=cv2.INTER_AREA, borderValue=tuple(map(float, lo)))
os.makedirs(os.path.join(d, "assets"), exist_ok=True)
cv2.imwrite(os.path.join(d, "assets", "room.jpg"), np.clip(img * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 96])
# person layer: slight lift + local contrast, same transform
p = cu[..., :3].copy()
# despill: the magenta screen bleeds onto the black shirt edge (B,R >> G in BGR order). Skin (B < G) and the blue mic grip (R low) are kept.
B_, G_, R_ = p[..., 0], p[..., 1], p[..., 2]; mag = np.clip((np.minimum(B_, R_) - G_ - 0.02) / 0.08, 0, 1)
edge = 1 - cv2.erode((al > 0.98).astype(np.uint8), np.ones((25, 25), np.uint8)).astype(np.float32)
w = np.clip(mag * (0.6 + 0.4 * edge), 0, 1)[..., None]; gray = (0.3 * R_ + 0.59 * G_ + 0.11 * B_)[..., None]
p = p * (1 - w) + np.minimum(gray, G_[..., None] + 0.01) * w
p =np.clip(np.power(p, 0.9) * 1.05, 0, 1); p = np.clip(p + 0.25 * (p - cv2.GaussianBlur(p, (0, 0), 2.5)), 0, 1)
P = cv2.warpAffine(np.dstack([p, al]), A, (CW, CH), flags=cv2.INTER_AREA)
Image.fromarray((np.clip(P, 0, 1) * 255).astype(np.uint8)).save(os.path.join(d, "assets", "person_c.png"))
# HD person layer (2x) for the 2160x3840 render
A2 = A * 2; P2 = cv2.warpAffine(np.dstack([p, al]), A2, (CW * 2, CH * 2), flags=cv2.INTER_AREA)
Image.fromarray((np.clip(P2, 0, 1) * 255).astype(np.uint8)).save(os.path.join(d, "assets", "person_c_2x.png"))
# grid mask: grid only where the person is NOT, fading out toward the bottom
amk = cv2.dilate(cv2.GaussianBlur(P[..., 3], (0, 0), 2.0), np.ones((7, 7), np.uint8))
fade = np.clip((1650 - np.arange(CH)) / 500, 0, 1)[:, None]
cv2.imwrite(os.path.join(d, "assets", "gridmask.png"), np.dstack([np.full((CH, CW, 3), 255, np.uint8), (np.clip((1 - amk) * fade, 0, 1) * 255).astype(np.uint8)]))
print("head top", top, "head x", HX, "scale", SC)


