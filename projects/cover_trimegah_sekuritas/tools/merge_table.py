"""Foreground = person matte + the table in front of him (everything below the table's top edge, right of its left edge),
so the bottom does not look cut off. Usage: python -I tools/merge_table.py <project_dir> <person.png> <table_top_y> <table_left_x>"""
import sys, os, cv2, numpy as np
from PIL import Image
d, pn = sys.argv[1:3]; TY, TX = int(sys.argv[3]), int(sys.argv[4]); S = os.path.join(d, "source")
ph = np.array(Image.open(os.path.join(S, "photo.jpg")).convert("RGB"))
hu = np.array(Image.open(os.path.join(S, pn)))[..., 3].astype(np.float32) / 255
H, W = hu.shape
t = np.zeros((H, W), np.float32); t[TY:, TX:] = 1
t = cv2.GaussianBlur(t, (0, 0), 1.5)
a = np.maximum(hu, t)
out = np.dstack([ph, (np.clip(a, 0, 1) * 255).astype(np.uint8)])
Image.fromarray(out).save(os.path.join(S, "cut_fg.png")); print("ok")
