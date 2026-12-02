"""Cut the person out of source/photo.jpg with rembg. Usage: python -I tools/cutout.py <project_dir> <model> <out.png>"""
import sys, os
from PIL import Image
from rembg import remove, new_session
d, model, out = sys.argv[1:4]
im = Image.open(os.path.join(d, "source", "photo.jpg")).convert("RGB")
res = remove(im, session=new_session(model), post_process_mask=True)
res.save(os.path.join(d, "source", out)); print("ok", model, res.size)
