"""HD-ify a small video screenshot (same recipe as aipreneur-reels-studio/scripts/thumb/testi_build_from_screenshot.py):
Real-ESRGAN x2 -> GFPGAN 1.4 on the face (landmarks from OpenCV YuNet, blended) -> Real-ESRGAN x2 again (=> 4x).
Usage: python -I tools/upscale.py <in.png> <models_dir> <out.jpg>"""
import sys, cv2, numpy as np, onnxruntime as ort
src, MD, out = sys.argv[1:4]
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
if im.ndim == 3 and im.shape[2] == 4: im = im[..., :3]
sr = ort.InferenceSession(MD + "/real_esrgan_x2.onnx", providers=["CPUExecutionProvider"]); IN = sr.get_inputs()[0].name

def esrgan(img):
    img = cv2.copyMakeBorder(img, 0, img.shape[0] % 2, 0, img.shape[1] % 2, cv2.BORDER_REFLECT)
    h, w = img.shape[:2]; T, P = 256, 16
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    up = np.zeros((h * 2, w * 2, 3), np.float32)
    for ty in range(0, h, T):
        for tx in range(0, w, T):
            ya, yb, xa, xb = max(0, ty - P), min(h, ty + T + P), max(0, tx - P), min(w, tx + T + P)
            o = sr.run(None, {IN: rgb[ya:yb, xa:xb].transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0)
            oy, ox = (ty - ya) * 2, (tx - xa) * 2; hh, ww = min(T, h - ty) * 2, min(T, w - tx) * 2
            up[ty * 2:ty * 2 + hh, tx * 2:tx * 2 + ww] = o[oy:oy + hh, ox:ox + ww]
    return cv2.cvtColor((np.clip(up, 0, 1) * 255).astype(np.uint8), cv2.COLOR_RGB2BGR)

up = esrgan(im); print("x2", up.shape, flush=True)
# face landmarks on the 2x image (YuNet: right eye, left eye, nose, mouth right, mouth left)
det = cv2.FaceDetectorYN.create(MD + "/yunet.onnx", "", (up.shape[1], up.shape[0]), 0.6)
_, faces = det.detect(up)
if faces is not None and len(faces):
    f = max(faces, key=lambda r: r[2] * r[3]); LM = f[4:14].reshape(5, 2).astype(np.float32)
    print("face", f[:4].round(1), "score", round(float(f[14]), 3))
    tpl = np.array([[192.98138, 239.94708], [318.90277, 240.1936], [256.63416, 314.01935], [201.26117, 371.41043], [313.08905, 371.15118]], np.float32)
    M, _ = cv2.estimateAffinePartial2D(LM, tpl, method=cv2.LMEDS)
    crop = cv2.warpAffine(up, M, (512, 512), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    fr = ort.InferenceSession(MD + "/gfpgan_1.4.onnx", providers=["CPUExecutionProvider"])
    x = (cv2.cvtColor(crop, cv2.COLOR_BGR2RGB).astype(np.float32) / 255 - 0.5) / 0.5
    y = fr.run(None, {fr.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0].transpose(1, 2, 0)
    rest = cv2.cvtColor(((np.clip(y, -1, 1) + 1) / 2 * 255).astype(np.uint8), cv2.COLOR_RGB2BGR)
    fmask = np.zeros((512, 512), np.float32); cv2.ellipse(fmask, (256, 300), (170, 205), 0, 0, 360, 1, -1); fmask = cv2.GaussianBlur(fmask, (0, 0), 22)
    Mi = cv2.invertAffineTransform(M); H2, W2 = up.shape[:2]
    rest_b = cv2.warpAffine(rest, Mi, (W2, H2), flags=cv2.INTER_CUBIC)
    mask_b = cv2.warpAffine(fmask, Mi, (W2, H2))[..., None] * 0.7
    up = (up * (1 - mask_b) + rest_b * mask_b).astype(np.uint8)
    cv2.imwrite(out.replace(".jpg", "_face.png"), np.hstack([crop, rest]))
else:
    print("no face found; skipping GFPGAN")
up = esrgan(up); print("x4", up.shape, flush=True)
cv2.imwrite(out, up, [cv2.IMWRITE_JPEG_QUALITY, 97])
