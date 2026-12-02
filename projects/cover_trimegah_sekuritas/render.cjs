// node render.cjs logos            -> thumbnail/logo3d_<name>.png (transparent, 1200x1200)
// node render.cjs cover <page.html> <outBase>  -> <outBase>_1080x1920.png + <outBase>_HD_2160x3840.png
const { chromium } = require("playwright"); const http = require("http"); const fs = require("fs"); const path = require("path");
const root = __dirname;
const types = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json" };
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
  fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" }); s.end(b); }); });
(async () => {
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok)); const port = srv.address().port; const [mode, a, b] = process.argv.slice(2);
  const br = await chromium.launch({ channel: "chrome", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const shot = async (url, w, h, dsf, out, flag, transparent) => {
    const p = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf }); p.on("pageerror", (e) => console.error("pageerror", e.message));
    await p.goto(`http://127.0.0.1:${port}/${url}`); await p.waitForFunction((f) => window[f] === true, flag, { timeout: 90000 });
    await p.waitForTimeout(400); await p.screenshot({ path: out, omitBackground: !!transparent }); await p.close(); console.log("wrote", out); };
  if (mode === "logos") for (const n of a ? a.split(",") : ["claude", "cicada"]) await shot(`thumbnail/logo3d.html?name=${n}`, 1200, 1200, 1, path.join(root, `thumbnail/logo3d_${n}.png`), "READY", true);
  else if (mode === "host") await shot(`thumbnail/host.html?${a || ""}`, 2200, 3000, 1, path.join(root, b || "thumbnail/host_happy.png"), "READY", true);
  else { await shot(`thumbnail/${a}`, 1080, 1920, 1, `${b}_1080x1920.png`, "COVER_READY"); await shot(`thumbnail/${a}`, 1080, 1920, 2, `${b}_HD_2160x3840.png`, "COVER_READY"); }
  await br.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
