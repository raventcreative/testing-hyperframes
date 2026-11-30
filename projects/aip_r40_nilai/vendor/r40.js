/* R40 · "Kejar nilai, bukan uang" (AI PRENEUR, WHITE). Batch-10/11 2D look: spoken headline on top (one italic accent word), the
   client's mascot comes FORWARD half-body on explaining beats (vendor/r40_host.js, windows exported here as R40_STAGE) and is fully
   hidden on illustration beats, where ONE big card / diagram gets the whole frame. No beat counter, no voxel world, no robot.
   THROUGH-LINE OBJECT (throughline-explainer): ONE puzzle piece = the value you bring. coin runs away -> flips into the piece -> chat
   avatar -> snaps into the missing hole of a customer's "life puzzle" -> lifted out as NILAI vs the coin -> fit meter -> wrong-shaped
   "maunya aku" piece bounces off the buyer's hole while ours fits -> extra piece for the team -> mini pieces on the receipt -> fills
   nine puzzles -> orbits Claude -> the hole found from complaints -> the offer card IS the piece -> avatar of the plain-language
   message -> pieces first, coins after -> morphs into the CTA pill.
   Every style is a pure function of t (render(t) on hf-seek + timeline update; no timers, no state between frames). Times come from
   the untouched VO take (window.WORDS + 0.3 s offset). Closed-form springs; 3-subframe ghosts / velocity blur on fast moves. Sound
   events registered with ev() and exported to tools/sfx.py. */
(function () {
  const OFF = 0.3, D = window.R40_TOTAL, WT = window.WORDS.map((w) => +(w[1] + OFF).toFixed(3));
  const wt = (i) => WT[i];
  // Lucide icons (ISC) used by this reel, on top of the kit set
  const ICO = Object.assign({}, window.R30_ICO, {
    bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    puzzle: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
    ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    "hand-coins": '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
  });
  const $ = (id) => document.getElementById(id);
  const ui = $("ui"), GRAIN = $("grain"), BACK = $("back");
  const ico = (n, c = "#fff", sw = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;
  const mk = (html, parent) => { const d = document.createElement("div"); d.innerHTML = html.trim(); const el = d.firstChild; (parent || ui).insertBefore(el, parent ? null : GRAIN); return el; };
  // ------------------------------------------------------------------ math (pure functions of t)
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lin = (t, a, b) => cl((t - a) / (b - a));
  const eo = (t, a, b) => 1 - Math.pow(1 - lin(t, a, b), 3);
  const ei = (t, a, b) => Math.pow(lin(t, a, b), 3);
  const eio = (t, a, b) => { const u = lin(t, a, b); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const spr = (t, t0, w = 17, z = 0.62) => { const u = t - t0; if (u <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + (z * w / wd) * Math.sin(wd * u)); };
  const L = (a, b, u) => a + (b - a) * u;
  const ap = (u) => Math.min(1, u * 3);   // opacity from a spring
  function S(el, p) {
    const o = p.o === undefined ? 1 : p.o;
    if (o <= 0.002) { if (el.style.visibility !== "hidden") { el.style.visibility = "hidden"; el.style.opacity = "0"; } return; }
    el.style.visibility = "visible"; el.style.opacity = o.toFixed(3);
    const s = p.s === undefined ? 1 : p.s, sx = (p.sx === undefined ? 1 : p.sx) * s, sy = (p.sy === undefined ? 1 : p.sy) * s;
    el.style.transform = `translate(${(p.x || 0).toFixed(2)}px,${(p.y || 0).toFixed(2)}px)` + (p.ry ? ` perspective(1600px) rotateY(${p.ry.toFixed(2)}deg)` : "") + (p.rx ? ` perspective(1600px) rotateX(${p.rx.toFixed(2)}deg)` : "") + (p.r ? ` rotate(${p.r.toFixed(2)}deg)` : "") + ` scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    const b = p.b || 0; el.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "none";
  }
  const hide = (el) => S(el, { o: 0 });
  // ------------------------------------------------------------------ sound events (exported for tools/sfx.py)
  const EV = []; const ev = (t, n, db = 0, rate = 1) => { EV.push([+t.toFixed(3), n, db, rate]); return t; };
  window.R40_SFX = EV;
  // ------------------------------------------------------------------ 3-subframe ghosts for fast movers
  function ghosts(el) { return [0, 1].map(() => { const c = el.cloneNode(true); c.removeAttribute("id"); el.parentNode.insertBefore(c, el); return c; }); }
  function mb(el, g, f, t) {
    const p = f(t); S(el, p);
    const a = f(t - 1 / 90), b = f(t + 1 / 90), sp = Math.hypot((b.x || 0) - (a.x || 0), (b.y || 0) - (a.y || 0)) * 45;
    if (sp < 500 || (p.o === undefined ? 1 : p.o) < 0.02) { hide(g[0]); hide(g[1]); return; }
    const k = cl((sp - 500) / 900) * 0.42;
    S(g[0], Object.assign({}, a, { o: (a.o === undefined ? 1 : a.o) * k })); S(g[1], Object.assign({}, b, { o: (b.o === undefined ? 1 : b.o) * k }));
  }
  const whip = (f, t) => { const x = f(t), v = Math.abs(f(t + 1 / 60) - f(t - 1 / 60)) * 30; return { x, b: Math.min(16, v / 260) }; };
  const spr3 = (name, size, x, y, parent) => mk(`<div class="spr" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;background-image:url(assets/logos3d/${name}.png)"></div>`, parent);
  function frame(el, deg) { const f = ((Math.round(deg / 10) % 36) + 36) % 36; el.style.backgroundPosition = `${(f % 6) * 20}% ${Math.floor(f / 6) * 20}%`; }
  const bob = (t, ph = 0, a = 10) => a * Math.sin(t * 2.1 + ph);
  // ------------------------------------------------------------------ the through-line object: a puzzle piece
  // piece outline in a 100-unit cell: knob out on top/right, blank in on bottom/left (so tiles interlock); 0 = flat edge
  function pd(T, R, B, Lf) {
    let d = "M0,0 ";
    d += T ? "L38,0 C38,-6 32,-10 32,-15 C32,-24 41,-28 50,-28 C59,-28 68,-24 68,-15 C68,-10 62,-6 62,0 L100,0 " : "L100,0 ";
    d += R ? "L100,38 C106,38 110,32 115,32 C124,32 128,41 128,50 C128,59 124,68 115,68 C110,68 106,62 100,62 L100,100 " : "L100,100 ";
    d += B ? "L62,100 C62,94 68,90 68,85 C68,76 59,72 50,72 C41,72 32,76 32,85 C32,90 38,94 38,100 L0,100 " : "L0,100 ";
    d += Lf ? "L0,62 C6,62 10,68 15,68 C24,68 28,59 28,50 C28,41 24,32 15,32 C10,32 6,38 0,38 Z" : "Z";
    return d;
  }
  const PZ = pd(1, 1, 1, 1);
  const JAG = "M0,0 L26,0 L40,-30 L56,0 L100,0 L132,22 L100,44 L100,100 L72,100 L58,128 L42,100 L0,100 L-28,72 L0,52 Z";   // "maunya aku": a shape that fits nobody
  const DEFS = mk(`<svg width="0" height="0" style="position:absolute"><defs>
      <linearGradient id="pzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#13307e"/><stop offset="1" stop-color="#2f6bff"/></linearGradient>
      <linearGradient id="cng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#294b77"/><stop offset="1" stop-color="#0a0d2c"/></linearGradient>
      <filter id="pzsh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs></svg>`);
  // a piece element centred on (x, y) via S(); body = size of the 100-unit cell in px
  function mkPiece(body, o = {}) {
    const W = body * 1.6, d = o.d || PZ, kind = o.kind || "blue";
    const fill = kind === "blue" ? "url(#pzg)" : kind === "white" ? "#ffffff" : kind === "soft" ? "rgba(41,75,119,.06)" : "rgba(41,75,119,.10)";
    const stroke = kind === "blue" ? `stroke="url(#pzg)" stroke-width="5"` : kind === "white" ? `stroke="#294b77" stroke-width="3.2" stroke-dasharray="${o.dash || "none"}"` : kind === "soft" ? `stroke="rgba(41,75,119,.16)" stroke-width="1.6"` : `stroke="#294b77" stroke-width="3" stroke-dasharray="9 7"`;
    const sh = kind === "hole" || kind === "soft" ? "" : `<path d="${d}" transform="translate(0,6)" fill="rgba(19,48,126,.28)" filter="url(#pzsh)"/>`;
    const hi = kind === "blue" ? `<path d="${d}" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="2.4" transform="translate(50 50) scale(.86) translate(-50 -50)"/>` : "";
    const el = mk(`<div class="pz" style="width:${W}px;height:${W}px;margin:${-W / 2}px 0 0 ${-W / 2}px"><svg viewBox="-30 -30 160 160" width="${W}" height="${W}" style="position:absolute;left:0;top:0;overflow:visible">${sh}<path d="${d}" fill="${fill}" ${stroke} stroke-linejoin="round"/>${hi}</svg>${o.html ? `<div class="pzl" style="margin:${(-0.05 * body).toFixed(1)}px 0 0 ${(0.13 * body).toFixed(1)}px;font-size:${o.fs || Math.round(body * 0.2)}px;color:${kind === "blue" ? "#fff" : "#294b77"}">${o.html}</div>` : ""}</div>`, o.parent);
    return el;
  }
  // a coin (money = the exchange)
  const mkCoin = (size, parent) => mk(`<div class="coin" style="width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;font-size:${Math.round(size * 0.3)}px"><span>Rp</span></div>`, parent);
  // a puzzle board of cols x rows interlocking tiles; hole = [c, r] (drawn as a dashed hole under its tile); tiles are separate
  // elements so they can fly in (assemble) — every tile centred on its cell, positioned with S() relative to the board origin
  const TINT = ["#e6edf8", "#d7e2f3", "#cad8ee"];
  function mkBoard(x, y, cols, rows, cell, hole, icons = [], frameCard = true) {
    const pad = Math.round(cell * 0.14);
    const el = mk(`<div class="board" style="left:${x}px;top:${y}px;width:${cols * cell}px;height:${rows * cell}px"></div>`);
    const fr = frameCard ? mk(`<div class="bframe" style="left:${-pad}px;top:${-pad}px;width:${cols * cell + 2 * pad}px;height:${rows * cell + 2 * pad}px;border-radius:${Math.round(cell * 0.18)}px"></div>`, el) : null;
    const W = cell * 1.6;
    let H = null;
    if (hole) {
      const [c, r] = hole, d = pd(r > 0, c < cols - 1, r < rows - 1, c > 0);
      H = mk(`<div class="pz" style="left:${(c + 0.5) * cell}px;top:${(r + 0.5) * cell}px;width:${W}px;height:${W}px;margin:${-W / 2}px 0 0 ${-W / 2}px"><svg viewBox="-30 -30 160 160" width="${W}" height="${W}" style="position:absolute;left:0;top:0;overflow:visible"><path d="${d}" fill="#c3d1e8" stroke="#294b77" stroke-width="${(300 / cell).toFixed(2)}" stroke-dasharray="${(900 / cell).toFixed(1)} ${(700 / cell).toFixed(1)}"/></svg></div>`, el);
    }
    const tiles = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (hole && hole[2] && c === hole[0] && r === hole[1]) continue;   // hole[2] = no tile on the hole (empty slot)
      const d = pd(r > 0, c < cols - 1, r < rows - 1, c > 0), ic = icons[r * cols + c];
      const tl = mk(`<div class="pz" style="left:${(c + 0.5) * cell}px;top:${(r + 0.5) * cell}px;width:${W}px;height:${W}px;margin:${-W / 2}px 0 0 ${-W / 2}px"><svg viewBox="-30 -30 160 160" width="${W}" height="${W}" style="position:absolute;left:0;top:0;overflow:visible"><path d="${d}" fill="${TINT[(c + r) % 3]}" stroke="#ffffff" stroke-width="${(360 / cell).toFixed(2)}" stroke-linejoin="round"/></svg>${ic ? `<div class="tic" style="width:${cell * 0.36}px;height:${cell * 0.36}px">${ico(ic, "#294b77", 2)}</div>` : ""}</div>`, el);
      tiles.push({ el: tl, c, r });
    }
    return { el, fr, H, tiles, cell, x, y, cx: (c) => x + (c + 0.5) * cell, cy: (r) => y + (r + 0.5) * cell };
  }

  // ------------------------------------------------------------------ beats (word ranges; headline = the spoken words)
  // [first word, last word, emphasised word]
  const BEATS = [[0, 7, 6], [8, 12, 12], [13, 19, 18], [20, 26, 26], [27, 32, 32], [33, 43, 37], [44, 53, 48], [54, 63, 63], [64, 69, 68],
    [70, 77, 76], [78, 85, 84], [86, 92, 91], [93, 104, 99], [105, 114, 111], [115, 120, 118], [121, 130, 128], [131, 133, 132],
    [134, 146, 146], [147, 155, 155], [156, 168, 159], [169, 178, 175], [179, 184, 182], [185, 196, 195], [197, 206, 201], [207, 217, 208]];
  const NB = BEATS.length;
  const BS = BEATS.map((b, k) => (k === 0 ? 0 : wt(b[0]) - 0.12));
  const BE = BS.map((s, k) => (k < NB - 1 ? BS[k + 1] : D));
  // explaining beats: the mascot comes forward half-body (host). [tIn, tOut, fx of the big pose]
  const STAGE = [[0, BE[1], 450], [BS[9], BE[9], 430], [BS[16], BE[16], 430], [BS[18], BE[18], 430], [BS[22], BE[22], 440], [BS[24], 1e9, 540]];
  window.R40_STAGE = STAGE;
  const AFTER = 0.24;   // an example lands this long after the mascot starts leaving (exit = 0.32 s)
  STAGE.forEach(([a, b]) => { ev(a + 0.02, "whoosh", -4, 0.75); if (b < D) ev(b + 0.06, "pop", -5, 0.7); });

  function BUILD() {
  const SHOW = { 208: "NILAI," };
  const HL = BEATS.map((b, k) => {
    const el = mk(`<div class="hl"></div>`);
    const ws = [];
    for (let i = b[0]; i <= b[1]; i++) {
      let s = SHOW[i] !== undefined ? SHOW[i] : window.WORDS[i][0];
      if (i === b[0]) s = s.charAt(0).toUpperCase() + s.slice(1);
      const sp = document.createElement("span"); sp.className = "w" + (i === b[2] ? " em" : ""); sp.textContent = s;
      el.appendChild(sp); el.appendChild(document.createTextNode(" ")); ws.push([sp, i]);
    }
    if (el.offsetHeight > 72 * 2.5) el.style.fontSize = "56px";
    if (el.offsetHeight > 65 * 3.5) el.style.fontSize = "50px";
    return { el, ws };
  });
  function headline(t) {
    HL.forEach((h, k) => {
      const a = BS[k], b = BE[k];
      if (t < a - 0.3 || t > b + 0.35) { hide(h.el); return; }
      S(h.el, { o: 1 });
      const out = lin(t, b - 0.1, b + 0.1);
      h.ws.forEach(([sp, i]) => {
        const t0 = Math.max(k === 0 ? 0.2 : a + 0.08, wt(i) - 0.1), u = spr(t, t0, 19, 0.7), e = eo(t, t0, t0 + 0.22);
        if (u <= 0) { hide(sp); return; }
        const oo = 1 - eo(out, 0, 1);
        S(sp, { o: e * oo, y: 34 * (1 - u) - 26 * ei(out, 0, 1), b: 8 * (1 - e) + 6 * out, s: 0.94 + 0.06 * u });
      });
    });
  }
  // particles: slow deterministic drift
  const PTS = []; for (let i = 0; i < 22; i++) { const r = 5 + (i * 7) % 9; PTS.push([mk(`<div class="pt" style="width:${r}px;height:${r}px"></div>`, $("pts")), (i * 137.5) % 1080, (i * 291.7) % 1920, 0.06 + ((i * 13) % 10) / 70, i]); }
  function particles(t) { for (const [el, x0, y0, o, i] of PTS) S(el, { x: (x0 + 14 * Math.sin(t * 0.3 + i)) % 1080, y: ((y0 - t * (8 + (i % 5) * 3)) % 1920 + 1920) % 1920, o }); }
  // a big faint piece outline turning slowly behind the mascot on the explaining beats (stage layer, under the host canvas)
  const BIGP = mkPiece(760, { kind: "soft", parent: BACK });
  function backdrop(t) {
    let w = 0, cx = 540;
    for (const [a, b, fx] of STAGE) { const k = eo(t, a + 0.1, a + 0.6) * (1 - lin(t, b - 0.05, b + 0.25)); if (k > w) { w = k; cx = fx; } }
    S(BIGP, { x: cx + 30, y: 1120, r: 8 * Math.sin(t * 0.35) - 6, s: 0.92 + 0.08 * w + 0.015 * Math.sin(t * 1.3), o: w * 0.55 });
  }

  // ================================================================== 0-1 · HOOK: the coin runs away, flips into the piece
  const COIN = mkCoin(170); const CG = ghosts(COIN);
  const t0 = { in: 0.55, run: wt(6) - 0.12, back: BS[1] + 0.05, flip: wt(12) - 0.12 };
  ev(t0.in, "pop", -4, 0.9); ev(t0.run, "whoosh", -2, 1.5); ev(t0.back, "whoosh", -6, 1.1); ev(t0.flip, "whoosh", -6, 1.8); ev(t0.flip + 0.16, "sparkle", -4);
  const coinP = (t) => {
    const u = spr(t, t0.in, 14, 0.6), run = ei(t, t0.run, t0.run + 0.32), back = spr(t, t0.back, 12, 0.72);
    const x = 880 + 520 * run - 520 * (t > t0.back ? back : 0), y = 830 + bob(t, 0, 12) - 120 * run * (t < t0.back ? 1 : 1 - back);
    return { x, y, s: 0.3 + 0.7 * Math.min(1, u), o: Math.min(1, u * 3), r: -14 * run };
  };
  // ================================================================== the piece (P) — one element, its pose decided per beat
  const P = mkPiece(200, { html: "" }); const PG = ghosts(P); const PL = P.querySelector(".pzl") || mk(`<div class="pzl"></div>`, P);
  PL.style.margin = "-10px 0 0 26px"; PL.style.fontSize = "40px"; PL.style.color = "#fff";

  // ================================================================== 2-3 · CHAT (html-demo scripted window): "butuh uang" vs "hidupnya lebih gampang"
  const T2 = BS[2] + AFTER, T3 = BS[3], T4 = BS[4];
  const CHAT = mk(`<div class="card" style="left:90px;top:660px;width:900px;height:700px;overflow:hidden"><div style="position:absolute;left:0;top:0;width:900px;height:110px;border-bottom:2px solid rgba(41,75,119,.10)"></div><div style="position:absolute;left:150px;top:28px;font:700 34px/1 Poppins;color:#0a0d2c">Toko Kamu</div><div style="position:absolute;left:150px;top:70px;font:400 22px/1 Poppins;color:#294b77">chat dengan calon pembeli</div><div class="demo" style="right:34px;top:38px">SIMULASI</div></div>`);
  const BODY = mk(`<div style="position:absolute;left:0;top:110px;width:900px;height:590px;overflow:hidden"></div>`, CHAT);
  const G1 = mk(`<div style="position:absolute;left:0;top:0;width:900px;height:690px"></div>`, BODY);
  const G2 = mk(`<div style="position:absolute;left:0;top:0;width:900px;height:690px"></div>`, BODY);
  const bub = (txt, me, top, g) => mk(`<div class="bub${me ? " me" : ""}" style="top:${top}px;${me ? "right:40px" : "left:40px"}">${txt}</div>`, g);
  const dots = (top, g) => mk(`<div class="bub dots" style="top:${top}px;left:40px"><i></i><i></i><i></i></div>`, g);
  const M1 = bub("Kak, beli dong. Aku lagi butuh uang nih.", 1, 40, G1);
  const READ1 = mk(`<div style="position:absolute;right:44px;top:178px;font:400 22px/1 Poppins;color:#294b77">dibaca</div>`, G1);
  const D1 = dots(230, G1);
  const NO = mk(`<div class="stamp" style="left:250px;top:360px;font-size:36px">nggak jadi beli</div>`, G1);
  const NOX = mk(`<span class="ic" style="position:absolute;left:180px;top:356px;width:64px;height:64px;border-radius:50%">${ico("x", "#fff", 3)}</span>`, G1);
  const M3 = bub("Kak, ini bikin rekap stok jualanmu beres otomatis tiap malam.", 1, 40, G2);
  const D2 = dots(250, G2);
  const M4 = bub("Wah, ini yang aku cari! Cara bayarnya gimana?", 0, 250, G2);
  const PAID = mk(`<div class="chip on" style="left:250px;top:470px;font-size:34px;padding:18px 26px">${ico("circle-check", "#fff", 2.4)}pembayaran diterima</div>`, G2);
  const CONTOH2 = mk(`<div class="demo" style="left:40px;top:530px">CONTOH PRODUK</div>`, G2);
  const t2 = { m1: T2 + 0.3, read: wt(16) - 0.05, d1: wt(17) - 0.05, no: wt(19) - 0.05, m3: T3 + 0.12, d2: wt(22) - 0.1, m4: wt(23) - 0.05, paid: wt(26) - 0.05, out: T4 };
  ev(T2 - 0.05, "whoosh", -3, 1.0); ev(t2.m1, "send", -2); ev(t2.read, "tick", -2); ev(t2.no, "impact", -6);
  ev(t2.m3 + 0.15, "send", -2); ev(t2.m4, "pop", -3); ev(t2.paid, "ping", -2); ev(t2.paid + 0.1, "sparkle", -6); ev(t2.out, "whoosh", -2, 1.3);
  const AV = { x: 90 + 82, y: 660 + 55 };   // chat avatar centre = the piece
  function chat(t) {
    if (t < T2 - 0.05 || t > T4 + 0.45) { hide(CHAT); return; }
    const op = eio(t, T2, T2 + 0.4);
    const w = whip((tt) => -1250 * ei(tt, T4, T4 + 0.36), t);
    S(CHAT, { o: 1, x: w.x, b: w.b });
    CHAT.style.clipPath = `inset(0 0 ${(100 * (1 - op)).toFixed(2)}% 0 round 34px)`;
    const sc = eio(t, T3, T3 + 0.4);
    S(G1, { y: -520 * sc, o: 1 - lin(t, T3 + 0.1, T3 + 0.35) });
    const u1 = spr(t, t2.m1, 16, 0.62); S(M1, { o: ap(u1), y: 30 * (1 - u1), s: 0.9 + 0.1 * u1 });
    S(READ1, { o: lin(t, t2.read, t2.read + 0.15) });
    const dv = t > t2.d1 && t < T3 ? 1 : 0; S(D1, { o: dv * lin(t, t2.d1, t2.d1 + 0.1) });
    [...D1.children].forEach((d, i) => { d.style.transform = `translateY(${(-6 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)}px)`; });
    const nu = spr(t, t2.no, 20, 0.5); S(NO, { o: ap(nu), s: 1.5 - 0.5 * nu, r: -5 }); S(NOX, { o: ap(nu), s: 0.4 + 0.6 * nu });
    S(G2, { y: 120 * (1 - sc), o: lin(t, T3 + 0.05, T3 + 0.25) });
    const u3 = spr(t, t2.m3, 16, 0.62); S(M3, { o: ap(u3), y: 30 * (1 - u3), s: 0.9 + 0.1 * u3 });
    S(D2, { o: t > t2.d2 && t < t2.m4 ? 1 : 0 }); [...D2.children].forEach((d, i) => { d.style.transform = `translateY(${(-6 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)}px)`; });
    const u4 = spr(t, t2.m4, 16, 0.62); S(M4, { o: ap(u4), y: 30 * (1 - u4), s: 0.9 + 0.1 * u4 });
    const pu = spr(t, t2.paid, 15, 0.5); S(PAID, { o: ap(pu), s: 0.6 + 0.4 * pu, y: 20 * (1 - pu) });
    S(CONTOH2, { o: lin(t, t2.m3 + 0.2, t2.m3 + 0.4) });
  }

  // ================================================================== 4-8 · LIFE PUZZLE: assemble, one piece missing, ours fits, NILAI vs coin, fit meter
  const T5 = BS[5], T6 = BS[6], T7 = BS[7], T8 = BS[8], T9 = BS[9];
  const BD = mkBoard(240, 690, 3, 3, 200, [1, 1], ["house", "users", "heart", "coffee", "", "calendar", "smartphone", "shopping-bag", "briefcase"]);
  const BLBL = mk(`<div class="lbl" style="left:0;top:1350px;width:1080px;text-align:center">gambaran hidup pembeli · ilustrasi</div>`);
  const t4 = { tiles: (i) => T4 + 0.18 + i * 0.13, gone: wt(37) - 0.1, c: [wt(39) - 0.05, wt(41) - 0.05, wt(43) - 0.05], fly: T6 + 0.06, hover: wt(46) - 0.15, snap: wt(48) - 0.02, coin: wt(50) - 0.05, out: T7 };
  const PROB = [["clock", "waktu habis", 120, 1420], ["shopping-bag", "jualan sepi", 560, 1420], ["layers", "kerjaan ribet", 330, 1510]].map(([ic, txt, x, y]) =>
    mk(`<div class="chip" style="left:${x}px;top:${y}px;font-size:32px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.16),0 12px 26px rgba(19,48,126,.14)">${ico(ic, "#294b77", 2.4)}${txt}</div>`));
  const SCAT = BD.tiles.map((_, i) => [((i * 389) % 1100) - 550, ((i * 577) % 900) - 450 + (i % 2 ? 600 : -500), ((i * 97) % 180) - 90]);
  BD.tiles.forEach((_, i) => { ev(t4.tiles(i) + 0.22, "tick", -3 - (i % 3), 1); });
  ev(T4 + 0.1, "whoosh", -4, 0.9); ev(t4.gone, "whoosh", -5, 0.8); ev(t4.gone + 0.05, "pop", -4, 0.7);
  t4.c.forEach((x, i) => ev(x, "pop", -4, 0.95 + 0.08 * i));
  ev(t4.fly, "whoosh", -3, 1.2); ev(t4.snap, "click", 0); ev(t4.snap + 0.02, "thud", -4); ev(t4.coin, "ping", -3); ev(t4.coin + 0.08, "sparkle", -6);
  const RING = mk(`<div class="ring2"></div>`);
  const COIN2 = mkCoin(170); const C2G = ghosts(COIN2);
  const PAID2 = mk(`<div class="chip on" style="left:0;top:0;font-size:26px">${ico("check", "#fff", 3)}dibayar</div>`);
  // NILAI vs alat tukar (beat 7)
  const ARW = mk(`<svg style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible" viewBox="0 0 1080 1920"><path id="a1" d="M455,945 C510,880 600,880 655,945" fill="none" stroke="#294b77" stroke-width="6" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"/><path d="M640,935 l18,12 l-4,-21" fill="none" stroke="#294b77" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="ah"/><path id="a2" d="M655,1095 C600,1160 510,1160 455,1095" fill="none" stroke="#294b77" stroke-width="6" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"/><path d="M470,1105 l-18,-12 l4,21" fill="none" stroke="#294b77" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="ah"/></svg>`);
  const AR = [ARW.querySelector("#a1"), ARW.querySelector("#a2")], AH = [...ARW.querySelectorAll(".ah")];
  const LBN = mk(`<div class="chip on" style="left:0;top:1230px;font-size:30px">${ico("puzzle", "#fff", 2.2)}yang dibeli</div>`);
  const LBC = mk(`<div class="chip" style="left:0;top:1230px;font-size:30px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.16)">${ico("repeat", "#294b77", 2.4)}alat tukar</div>`);
  const t7 = { arr: wt(56) - 0.1, alat: wt(57) - 0.05, beli: wt(61) - 0.05, nilai: wt(63) - 0.05 };
  ev(T7 + 0.05, "whoosh", -4, 0.8); ev(t7.arr, "whoosh", -8, 1.6); ev(t7.alat, "pop", -4); ev(t7.beli, "pop", -4, 1.1); ev(t7.nilai, "impact", -5); ev(t7.nilai + 0.05, "sparkle", -5);
  // fit meter (beat 8)
  const HOLE8 = mkPiece(240, { kind: "hole" });
  const METER = mk(`<div class="card" style="left:690px;top:720px;width:260px;height:600px"><div class="lbl" style="left:0;top:30px;width:260px;text-align:center;font-size:24px;letter-spacing:2px">nilai buat</div><div class="lbl" style="left:0;top:62px;width:260px;text-align:center;font-size:24px;letter-spacing:2px">mereka</div><div style="position:absolute;left:90px;top:110px;width:80px;height:440px;border-radius:40px;background:rgba(41,75,119,.10);overflow:hidden"><div class="mfill" style="position:absolute;left:0;bottom:0;width:80px;height:0;border-radius:40px;background:linear-gradient(0deg,#13307e,#2f6bff)"></div></div></div>`);
  const MFILL = METER.querySelector(".mfill");
  const FITL = mk(`<div class="chip on" style="left:150px;top:1330px;font-size:30px">${ico("puzzle", "#fff", 2.2)}makin pas</div>`);
  const t8 = { pas: wt(65) - 0.05, max: wt(68) - 0.05 };
  ev(T8 + 0.05, "whoosh", -4, 1.4); ev(t8.pas, "pop", -4); for (let k = 0; k < 8; k++) ev(t8.pas + 0.15 + k * 0.17, "tick", -6, 1 + k * 0.06); ev(t8.max, "impact", -5); ev(t8.max + 0.06, "sparkle", -4);
  function puzzle(t) {
    const vis = t > T4 - 0.05 && t < T7 + 0.6;
    if (!vis) { hide(BD.el); hide(BLBL); PROB.forEach(hide); hide(RING); }
    else {
      const out = eio(t, T7, T7 + 0.45);
      S(BD.el, { o: 1 - lin(t, T7 + 0.2, T7 + 0.45), y: 700 * ei(t, T7, T7 + 0.45), s: 1 - 0.35 * out });
      if (BD.fr) { const fu = spr(t, T4 + 0.05, 13, 0.75); S(BD.fr, { o: ap(fu), s: 0.9 + 0.1 * fu }); const glow = eo(t, t4.snap, t4.snap + 0.2) * (1 - lin(t, t4.snap + 0.6, t4.snap + 1.4)); BD.fr.style.boxShadow = `0 0 0 ${(4 + 10 * glow).toFixed(1)}px rgba(47,107,255,${(0.12 + 0.3 * glow).toFixed(3)}), 0 28px 60px rgba(19,48,126,.16)`; }
      S(BD.H, { o: lin(t, T4 + 0.3, T4 + 0.5), s: 1 + 0.04 * Math.sin(t * 7) * lin(t, t4.gone, t4.gone + 0.3) * (1 - lin(t, t4.snap - 0.2, t4.snap)) });
      BD.tiles.forEach((tl, i) => {
        const ta = t4.tiles(i), u = spr(t, ta, 13, 0.72), [dx, dy, dr] = SCAT[i];
        let p = { x: dx * (1 - u), y: dy * (1 - u), r: dr * (1 - u), o: lin(t, ta, ta + 0.08), b: 10 * (1 - eo(t, ta, ta + 0.3)) };
        if (tl.c === 1 && tl.r === 1) {   // the missing piece drops out of the picture
          const g = ei(t, t4.gone, t4.gone + 0.55), lift = eo(t, t4.gone - 0.12, t4.gone);
          p = { x: p.x + 160 * g, y: p.y - 26 * lift + 1100 * g, r: p.r + 70 * g, o: p.o * (1 - lin(t, t4.gone + 0.4, t4.gone + 0.55)), s: 1 + 0.08 * lift, b: 8 * g };
        }
        S(tl.el, p);
      });
      S(BLBL, { o: lin(t, T4 + 1.2, T4 + 1.5) * (1 - lin(t, T5 + 0.9, T5 + 1.1)) });
      PROB.forEach((c, i) => { const u = spr(t, t4.c[i], 16, 0.6), o = eio(t, T6, T6 + 0.3); S(c, { o: ap(u) * (1 - o), y: 30 * (1 - u) + 160 * o, s: 0.7 + 0.3 * u }); });
      const ru = lin(t, t4.snap, t4.snap + 0.55); S(RING, { x: 540, y: 990, s: 0.6 + 2.6 * eo(t, t4.snap, t4.snap + 0.55), o: ru > 0 && ru < 1 ? 0.55 * (1 - ru) : 0 });
    }
    // coin out of the completed picture (beat 6) -> the exchange (beat 7) -> leaves (beat 8)
    if (t < t4.coin - 0.02 || t > T8 + 0.5) { hide(COIN2); hide(C2G[0]); hide(C2G[1]); hide(PAID2); }
    else {
      mb(COIN2, C2G, (tt) => {
        const u = spr(tt, t4.coin, 13, 0.6), m = eio(tt, T7 + 0.05, T7 + 0.55), lv = ei(tt, T8, T8 + 0.35);
        const x = L(L(540, 930, u), 790, m) + 500 * lv, y = L(L(990, 730, u), 1020, m) - 400 * lv + bob(tt, 1, 8) * (1 - m);
        return { x, y, s: L(0.4 + 0.3 * u, 1.25, m), o: ap(u), r: 30 * lv };
      }, t);
      const pu = spr(t, t4.coin + 0.2, 16, 0.6), po = eio(t, T7, T7 + 0.2); PAID2.style.left = "858px"; PAID2.style.top = "820px";
      S(PAID2, { o: ap(pu) * (1 - po), s: 0.7 + 0.3 * pu });
    }
    // exchange arrows + labels (beat 7)
    if (t < T7 || t > T8 + 0.4) { hide(ARW); hide(LBN); hide(LBC); }
    else {
      const o8 = eio(t, T8, T8 + 0.3); S(ARW, { o: 1 - o8 });
      AR.forEach((a, i) => a.setAttribute("stroke-dashoffset", (260 * (1 - eio(t, t7.arr + i * 0.15, t7.arr + i * 0.15 + 0.35))).toFixed(1)));
      AH.forEach((a, i) => a.setAttribute("opacity", lin(t, t7.arr + i * 0.15 + 0.3, t7.arr + i * 0.15 + 0.38)));
      const bu = spr(t, t7.beli, 16, 0.6), cu = spr(t, t7.alat, 16, 0.6);
      LBN.style.left = (300 - LBN.offsetWidth / 2) + "px"; LBC.style.left = (790 - LBC.offsetWidth / 2) + "px";
      S(LBN, { o: ap(bu) * (1 - o8), y: 24 * (1 - bu) + 100 * o8, s: 0.8 + 0.2 * bu }); S(LBC, { o: ap(cu) * (1 - o8), y: 24 * (1 - cu) + 100 * o8, s: 0.8 + 0.2 * cu });
    }
    // fit meter (beat 8)
    if (t < T8 || t > T9 + 0.4) { hide(HOLE8); hide(METER); hide(FITL); }
    else {
      const ex = eio(t, T9 - 0.05, T9 + 0.3), hu = spr(t, T8 + 0.1, 14, 0.7);
      S(HOLE8, { x: 300, y: 1020, o: ap(hu) * (1 - ex), s: (0.85 + 0.15 * hu) * (1 - 0.3 * ex) });
      const mu = spr(t, T8 + 0.15, 13, 0.72);
      S(METER, { o: ap(mu) * (1 - ex), x: 300 * (1 - mu) + 500 * ei(t, T9 - 0.05, T9 + 0.3), b: 6 * (1 - eo(t, T8 + 0.15, T8 + 0.45)) });
      const fit = eio(t, t8.pas, t8.max + 0.1);
      MFILL.style.height = (440 * (0.12 + 0.88 * fit)).toFixed(1) + "px";
      const fu = spr(t, t8.pas, 16, 0.6); S(FITL, { o: ap(fu) * (1 - ex), y: 20 * (1 - fu) });
    }
  }

  // ================================================================== 9 · "maunya sendiri" (mascot forward) -> 10 notes window -> 11 buyer's hole
  const T10 = BS[10] + AFTER, T11 = BS[11], T12 = BS[12];
  const WRONG = mkPiece(170, { d: JAG, kind: "white", html: "maunya<br>aku", fs: 30 }); const WG = ghosts(WRONG);
  const t9 = { in: wt(74) - 0.1, lbl: wt(76) - 0.05 };
  ev(t9.in, "pop", -3, 0.85); ev(t9.lbl, "tick", -2);
  const NOTE = mk(`<div class="card" style="left:90px;top:660px;width:900px;height:560px;overflow:hidden"><div style="position:absolute;left:0;top:0;width:900px;height:96px;background:linear-gradient(100deg,#13307e,#294b77)"></div><div style="position:absolute;left:34px;top:36px;display:flex;gap:12px"><i class="wd"></i><i class="wd"></i><i class="wd"></i></div><div style="position:absolute;left:150px;top:30px;font:700 34px/1 Poppins;color:#fff">Rencana jualan</div><div class="demo" style="right:30px;top:30px;background:rgba(255,255,255,.16);color:#fff">CONTOH</div></div>`);
  const NL = ["1. Untungku berapa?", "2. Harga naikin dikit?", "3. ..."].map((s, i) => mk(`<div class="nline" style="top:${150 + i * 110}px"><span class="tx"></span><span class="cr"></span></div>`, NOTE));
  const MARK = mk(`<div style="position:absolute;left:80px;top:150px;width:0;height:64px;background:rgba(47,107,255,.22);border-radius:8px"></div>`, NOTE);
  NOTE.insertBefore(MARK, NL[0]);
  const CUR = mk(`<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#0a0d2c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
  const t10 = { cur: T10 + 0.1, click: T10 + 0.55, l: [wt(81) - 0.1, wt(85) + 0.12, wt(85) + 0.75], cps: 0.045, mark: wt(84) - 0.05, out: T11 };
  ev(T10 - 0.04, "whoosh", -3, 1.1); ev(t10.click, "click", -2); t10.l.forEach((x, i) => { ev(x, "type", -6 - i); ev(x + 0.4, "type", -7 - i); }); ev(t10.mark, "whoosh", -10, 2.2);
  // beat 11: buyer bubble, the buyer's hole, the wrong piece bounces, ours fits
  const BUY = mk(`<div style="position:absolute;left:90px;top:680px;width:900px;height:130px"><span class="ic" style="position:absolute;left:0;top:18px;width:96px;height:96px;border-radius:50%">${ico("user", "#fff", 2.2)}</span><div class="bub" style="left:120px;top:14px;font-size:38px;font-weight:700">Masalahku beres nggak?</div><div class="lbl" style="left:120px;top:-26px;font-size:18px">pembeli</div></div>`);
  const BD1 = dots(0, BUY); BD1.style.left = "120px"; BD1.style.top = "26px";
  const HOLE11 = mkPiece(250, { kind: "hole" });
  const NEED = mk(`<div class="lbl" style="left:0;top:1350px;width:1080px;text-align:center">kebutuhan pembeli</div>`);
  const XN = mk(`<div class="chip" style="left:70px;top:1500px;font-size:28px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.16)">${ico("x", "#294b77", 3)}nggak pas</div>`);
  const OKC = mk(`<div class="chip on" style="left:700px;top:1500px;font-size:30px">${ico("check", "#fff", 3)}beres</div>`);
  const t11 = { bub: wt(89) - 0.05, try: wt(87) - 0.15, bounce: wt(89) + 0.1, p: wt(91) - 0.25, fit: wt(92) + 0.02, out: T12 };
  ev(T11 + 0.02, "whoosh", -4, 0.8); ev(t11.try, "whoosh", -6, 1.4); ev(t11.try + 0.42, "thud", -6); ev(t11.try + 0.5, "click", -8, 0.7); ev(t11.try + 0.62, "click", -8, 0.75); ev(t11.bub, "pop", -3);
  ev(t11.p, "whoosh", -3, 1.5); ev(t11.fit, "click", 0); ev(t11.fit + 0.02, "thud", -5); ev(t11.fit + 0.2, "ping", -5);
  function seller(t) {
    // the wrong piece: mascot beat -> waits under the notes -> tries the buyer's hole -> bounces away
    if (t < t9.in - 0.02 || t > T12 + 0.4) { hide(WRONG); hide(WG[0]); hide(WG[1]); }
    else mb(WRONG, WG, (tt) => {
      const u = spr(tt, t9.in, 14, 0.6), mv = eio(tt, BS[10] - 0.05, BS[10] + 0.45);
      let x = L(870, 860, mv), y = L(800 + bob(tt, 0, 12), 1370, mv), r = L(-10 + 8 * Math.sin(tt * 2.6), -6, mv), s = L(0.35 + 0.65 * Math.min(1, u), 0.85, mv);
      const tr = eio(tt, t11.try, t11.try + 0.4), bo = eio(tt, t11.bounce, t11.bounce + 0.45);
      x = L(x, 540, tr); y = L(y, 1110, tr); r = L(r, 12, tr); s = L(s, 1.25, tr);
      x += 16 * Math.sin((tt - t11.try - 0.4) * 50) * (tt > t11.try + 0.4 && tt < t11.bounce ? 1 : 0);
      x = L(x, 250, bo); y = L(y, 1390, bo); r = L(r, -24, bo); s = L(s, 0.75, bo);
      const o = ap(u) * (1 - 0.45 * lin(tt, t11.bounce + 0.2, t11.bounce + 0.5)) * (1 - lin(tt, T12, T12 + 0.3));
      return { x, y, r, s, o };
    }, t);
    if (t < T10 - 0.05 || t > T11 + 0.5) { hide(NOTE); hide(CUR); }
    else {
      const u = spr(t, T10, 12, 0.75), fl = eio(t, T11, T11 + 0.35);
      S(NOTE, { o: ap(u) * (1 - lin(t, T11 + 0.2, T11 + 0.35)), y: 600 * (1 - u), rx: 85 * fl });
      NL.forEach((el, i) => {
        const s = ["1. Untungku berapa?", "2. Harga naikin dikit?", "3. ..."][i], a = t10.l[i];
        const n = Math.max(0, Math.min(s.length, Math.floor((t - a) / t10.cps)));
        el.querySelector(".tx").textContent = s.slice(0, n);
        el.querySelector(".cr").style.opacity = (t > a - 0.3 && t < (t10.l[i + 1] || 99) - 0.05 && (Math.floor(t * 3) % 2 || n < s.length)) ? 1 : 0;
      });
      MARK.style.width = (420 * eio(t, t10.mark, t10.mark + 0.3)).toFixed(1) + "px";
      const cg = eio(t, t10.cur, t10.cur + 0.42), pr = lin(t, t10.click, t10.click + 0.06) * (1 - lin(t, t10.click + 0.12, t10.click + 0.2));
      S(CUR, { o: lin(t, t10.cur, t10.cur + 0.1) * (1 - lin(t, t10.l[0] + 0.3, t10.l[0] + 0.5)), x: L(1000, 190, cg), y: L(1500, 830, cg), s: 1.2 - 0.2 * pr });
    }
    if (t < T11 - 0.05 || t > T12 + 0.5) { hide(BUY); hide(HOLE11); hide(NEED); hide(XN); hide(OKC); }
    else {
      const zt = eio(t, T12, T12 + 0.4);   // zoom-through into the next beat
      const bu = spr(t, T11 + 0.1, 14, 0.7);
      S(BUY, { o: ap(bu) * (1 - zt), y: -80 * (1 - bu) - 200 * zt });
      S(BUY.querySelector(".bub"), { o: lin(t, t11.bub, t11.bub + 0.12), s: 0.9 + 0.1 * spr(t, t11.bub, 16, 0.6) });
      S(BD1, { o: t > T11 + 0.3 && t < t11.bub ? 1 : 0 }); [...BD1.children].forEach((d, i) => { d.style.transform = `translateY(${(-6 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)}px)`; });
      const hu = spr(t, T11 + 0.15, 13, 0.7);
      S(HOLE11, { x: 540, y: 1110, o: ap(hu) * (1 - zt), s: (0.8 + 0.2 * hu) * (1 + 1.6 * zt) });
      S(NEED, { o: lin(t, T11 + 0.35, T11 + 0.55) * (1 - zt) });
      const xu = spr(t, t11.try + 0.5, 16, 0.55); S(XN, { o: ap(xu) * (1 - zt), s: 0.7 + 0.3 * xu });
      const ou = spr(t, t11.fit + 0.15, 16, 0.55); S(OKC, { o: ap(ou) * (1 - zt), s: 0.7 + 0.3 * ou });
    }
  }

  // ================================================================== 12 · KANTOR: calendar flips, "kasih lebih" locked · 13 team board + extra piece
  const T13 = BS[13], T14 = BS[14];
  const CAL = mk(`<div class="card" style="left:140px;top:690px;width:800px;height:620px;overflow:hidden;transform-origin:400px 0"><div style="position:absolute;left:0;top:0;width:800px;height:110px;background:linear-gradient(100deg,#13307e,#294b77)"></div><span class="ic" style="position:absolute;left:30px;top:22px;width:66px;height:66px;background:rgba(255,255,255,.16)">${ico("briefcase", "#fff", 2.2)}</span><div style="position:absolute;left:116px;top:36px;font:700 36px/1 Poppins;color:#fff">Kalender kerja</div><div class="demo" style="right:30px;top:38px;background:rgba(255,255,255,.16);color:#fff">ILUSTRASI</div><div class="mwin" style="position:absolute;left:0;top:130px;width:800px;height:150px;overflow:hidden"></div></div>`);
  const MWIN = CAL.querySelector(".mwin");
  const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli"].map((m) => mk(`<div style="position:absolute;left:0;top:20px;width:800px;text-align:center;font:700 96px/1.1 Poppins;letter-spacing:-2px;color:#0a0d2c">${m}</div>`, MWIN));
  const WAITC = mk(`<div class="chip" style="left:0;top:310px;font-size:32px">${ico("hourglass", "#294b77", 2.4)}nunggu naik gaji…</div>`, CAL);
  const BTN = mk(`<div style="position:absolute;left:0;top:430px;height:110px;padding:0 44px;border-radius:55px;display:flex;align-items:center;gap:16px;background:#e3e9f3;color:#7d8fac;font:700 40px/1 Poppins;white-space:nowrap">${ico("lock", "#7d8fac", 2.4)}Kasih lebih</div>`, CAL);
  const LATER = mk(`<div class="stamp" style="left:0;top:450px;font-size:30px;padding:10px 18px">nanti dulu</div>`, CAL);
  const t12 = { in: T12 + 0.12, m0: wt(97) - 0.1, wait: wt(98) - 0.05, btn: wt(102) - 0.05, later: wt(103) - 0.02 };
  ev(T12 + 0.05, "whoosh", -3, 0.8); for (let k = 0; k < 6; k++) ev(t12.m0 + k * 0.17, "tick", -4, 0.9 + 0.08 * k); ev(t12.wait, "pop", -5); ev(t12.btn, "click", -4, 0.8); ev(t12.later, "impact", -7);
  const TEAM = mkBoard(240, 760, 3, 2, 200, [2, 1, 1], ["users", "user", "user-round", "user", "users", ""]);
  const TLBL = mk(`<div class="lbl" style="left:0;top:690px;width:1080px;text-align:center">tim kamu · ilustrasi</div>`);
  const XP = mkPiece(200, { d: pd(1, 0, 0, 1), html: "inisiatif", fs: 30 });
  const XPG = ghosts(XP);
  const STAR = mk(`<div class="chip on" style="left:0;top:1290px;font-size:32px;padding:16px 24px">${ico("star", "#fff", 2.4)}dihargai lebih</div>`);
  const t13 = { in: T13 + 0.05, fly: wt(110) - 0.2, snap: wt(111) + 0.12, star: wt(113) - 0.05 };
  ev(T13 + 0.02, "whoosh", -3, 1.0); TEAM.tiles.forEach((_, i) => ev(t13.in + 0.12 + i * 0.07, "tick", -6, 1.1)); ev(t13.fly, "whoosh", -3, 1.3); ev(t13.snap, "click", 0); ev(t13.snap + 0.02, "thud", -5); ev(t13.star, "ping", -3); ev(t13.star + 0.08, "sparkle", -6);
  function office(t) {
    if (t < T12 - 0.05 || t > T13 + 0.45) hide(CAL);
    else {
      const u = spr(t, t12.in, 12, 0.72), out = eio(t, T13, T13 + 0.35);
      S(CAL, { o: lin(t, t12.in, t12.in + 0.06) * (1 - lin(t, T13 + 0.2, T13 + 0.35)), rx: -90 * (1 - Math.min(1.05, u)) + 90 * out });
      const k = Math.min(MONTHS.length - 1, Math.max(0, Math.floor((t - t12.m0) / 0.17)));
      MONTHS.forEach((m, i) => {
        const a = t12.m0 + i * 0.17, f = eio(t, a, a + 0.12), g = eio(t, a + 0.17, a + 0.29);
        if (i === 0) S(m, { o: 1 - (k > 0 ? g : 0), y: -150 * (k > 0 ? g : 0) });
        else S(m, { o: f * (i === MONTHS.length - 1 ? 1 : 1 - g), y: 150 * (1 - f) - 150 * (i === MONTHS.length - 1 ? 0 : g) });
      });
      const wu = spr(t, t12.wait, 16, 0.6); WAITC.style.left = (400 - WAITC.offsetWidth / 2) + "px"; S(WAITC, { o: ap(wu), s: 0.7 + 0.3 * wu });
      const bu = spr(t, t12.btn, 15, 0.6); BTN.style.left = (400 - BTN.offsetWidth / 2) + "px"; S(BTN, { o: ap(bu), y: 30 * (1 - bu) });
      const lu = spr(t, t12.later, 20, 0.5); LATER.style.left = (400 + BTN.offsetWidth / 2 - 60) + "px"; S(LATER, { o: ap(lu), s: 1.5 - 0.5 * lu, r: -8 });
    }
    if (t < T13 - 0.05 || t > T14 + 0.45) { hide(TEAM.el); hide(TLBL); hide(XP); hide(XPG[0]); hide(XPG[1]); hide(STAR); return; }
    const up = ei(t, T14, T14 + 0.35);
    const fu = spr(t, t13.in, 13, 0.72);
    S(TEAM.el, { o: 1 - lin(t, T14 + 0.2, T14 + 0.35), y: 260 * (1 - fu) - 1200 * up, b: 10 * up });
    S(TEAM.fr, { o: ap(fu) });
    S(TEAM.H, { o: lin(t, t13.in + 0.4, t13.in + 0.6), s: 1 + 0.05 * Math.sin(t * 7) * (1 - lin(t, t13.snap - 0.2, t13.snap)) });
    TEAM.tiles.forEach((tl, i) => { const v = spr(t, t13.in + 0.12 + i * 0.07, 16, 0.6); S(tl.el, { o: ap(v), s: 0.5 + 0.5 * v }); });
    const glow = eo(t, t13.snap, t13.snap + 0.2) * (1 - lin(t, t13.snap + 0.6, t13.snap + 1.4)); TEAM.fr.style.boxShadow = `0 0 0 ${(4 + 10 * glow).toFixed(1)}px rgba(47,107,255,${(0.12 + 0.3 * glow).toFixed(3)}), 0 28px 60px rgba(19,48,126,.16)`;
    S(TLBL, { o: lin(t, t13.in + 0.3, t13.in + 0.5) * (1 - up) });
    const hx = TEAM.cx(2), hy = TEAM.cy(1);
    mb(XP, XPG, (tt) => {
      const a = eio(tt, t13.fly, t13.snap - 0.12), sn = ei(tt, t13.snap - 0.12, t13.snap), up_ = ei(tt, T14, T14 + 0.35);
      const x = L(L(540, hx - 30, a), hx, sn), y = L(L(1700, hy - 150, a), hy, sn) - 1200 * up_, r = L(L(-40, 18, a), 0, sn);
      return { x, y, r, s: 1, o: lin(tt, t13.fly, t13.fly + 0.08) * (1 - lin(tt, T14 + 0.2, T14 + 0.35)) };
    }, t);
    const su = spr(t, t13.star, 16, 0.55); STAR.style.left = (540 - STAR.offsetWidth / 2) + "px"; S(STAR, { o: ap(su) * (1 - up), s: 0.7 + 0.3 * su, y: -1200 * up });
  }

  // ================================================================== 14-15 · RECEIPT: what you bought this week = problems solved
  const T15 = BS[15], T16 = BS[16];
  const SLOT = mk(`<div style="position:absolute;left:130px;top:650px;width:820px;height:56px;border-radius:28px;background:linear-gradient(100deg,#0a0d2c,#294b77);box-shadow:0 14px 30px rgba(10,13,44,.25)"></div>`);
  const RCLIP = mk(`<div style="position:absolute;left:150px;top:678px;width:780px;height:860px;overflow:hidden"></div>`);
  const PAPER = mk(`<div class="paper" style="left:10px;top:0;width:760px;height:800px"><div style="position:absolute;left:0;top:44px;width:760px;text-align:center;font:700 30px/1 JBM, monospace;letter-spacing:6px;color:#0a0d2c">STRUK BELANJA</div><div class="wk" style="position:absolute;left:0;top:92px;width:760px;text-align:center;font:400 26px/1 Poppins;color:#294b77"><span>belanjaanmu minggu ini · contoh</span></div><div style="position:absolute;left:40px;top:142px;width:680px;border-top:3px dashed rgba(41,75,119,.3)"></div></div>`, RCLIP);
  const WK = PAPER.querySelector(".wk span");
  const RROWS = [["coffee", "Kopi", "ngantuk beres"], ["bike", "Ojek", "nggak telat"], ["smartphone", "Kuota", "tetap online"]].map(([ic, a, b], i) => {
    const row = mk(`<div style="position:absolute;left:40px;top:${172 + i * 140}px;width:680px;height:116px;display:flex;align-items:center;gap:22px"><span class="ic" style="width:84px;height:84px;border-radius:24px">${ico(ic)}</span><div style="font:700 42px/1 Poppins;color:#0a0d2c">${a}</div></div>`, PAPER);
    const sol = mk(`<div style="position:absolute;right:40px;top:${172 + i * 140 + 32}px;display:flex;align-items:center;gap:12px;font:700 32px/1 Poppins;color:#294b77;white-space:nowrap"><span class="mini"></span>${b}</div>`, PAPER);
    const mp = mkPiece(36, { parent: sol.querySelector(".mini") }); mp.style.position = "relative"; mp.style.margin = "0"; mp.style.display = "inline-block"; mp.style.width = "58px"; mp.style.height = "58px"; mp.style.verticalAlign = "middle";
    sol.querySelector(".mini").style.cssText = "display:inline-block;width:58px;height:58px;position:relative";
    return [row, sol];
  });
  const RTOT = mk(`<div style="position:absolute;left:40px;top:600px;width:680px;border-top:3px dashed rgba(41,75,119,.3)"></div>`, PAPER);
  const RWHY = mk(`<div style="position:absolute;left:0;top:640px;width:760px;text-align:center;font:700 34px/1.2 Poppins;color:#0a0d2c">dibayar karena <span style="background:linear-gradient(100deg,#13307e,#2f6bff);-webkit-background-clip:text;background-clip:text;color:transparent">masalahnya beres</span></div>`, PAPER);
  const t14 = { print: BS[14] + 0.12, wk: wt(118) - 0.05, r: [wt(121) - 0.05, wt(122) - 0.05, wt(123) - 0.05], sol: wt(128) - 0.1, why: wt(130) - 0.1, out: T16 };
  ev(BS[14] + 0.05, "whoosh", -6, 1.1); for (let k = 0; k < 10; k++) ev(t14.print + 0.1 + k * 0.12, "tick", -8, 1.3 + 0.05 * (k % 3)); ev(t14.wk, "whoosh", -10, 2.2);
  t14.r.forEach((x, i) => ev(x, "pop", -4, 0.9 + 0.08 * i)); for (let i = 0; i < 3; i++) ev(t14.sol + i * 0.14, "click", -5, 1 + 0.1 * i); ev(t14.why, "ping", -5); ev(t14.out, "whoosh", -3, 1.4);
  function receipt(t) {
    if (t < BS[14] - 0.05 || t > T16 + 0.45) { hide(SLOT); hide(RCLIP); return; }
    const su = spr(t, BS[14], 14, 0.75), out = eio(t, T16 - 0.02, T16 + 0.32);
    S(SLOT, { o: ap(su) * (1 - lin(t, T16 + 0.15, T16 + 0.32)), sx: 0.6 + 0.4 * Math.min(1, su) });
    S(RCLIP, { o: 1 });
    const pr = eio(t, t14.print, t14.print + 1.3);
    S(PAPER, { y: -800 + 800 * pr - 820 * out });
    WK.style.backgroundImage = "linear-gradient(transparent 55%, rgba(47,107,255,.25) 55%)"; WK.style.backgroundRepeat = "no-repeat"; WK.style.backgroundSize = `${(100 * eio(t, t14.wk, t14.wk + 0.35)).toFixed(1)}% 100%`;
    RROWS.forEach(([row, sol], i) => {
      const u = spr(t, t14.r[i], 16, 0.62); S(row, { o: ap(u), x: -40 * (1 - u) });
      const v = spr(t, t14.sol + i * 0.14, 16, 0.55); S(sol, { o: ap(v), x: 40 * (1 - v), s: 0.85 + 0.15 * v });
    });
    S(RTOT, { o: lin(t, t14.why - 0.1, t14.why + 0.1) });
    const wu = spr(t, t14.why, 15, 0.6); S(RWHY, { o: ap(wu), y: 20 * (1 - wu) });
  }

  // ================================================================== 16 · "ganti pertanyaannya" (mascot) · 17 nine puzzles get the piece
  const T17 = BS[17], T18 = BS[18];
  const OLDQ = mk(`<div class="pill" style="left:0;top:1520px;font-size:38px;padding:18px 32px">${ico("hand-coins", "#294b77", 2.2)}<span style="position:relative">Gimana dapat uang?<i class="strike"></i></span></div>`);
  const STRK = OLDQ.querySelector(".strike");
  const t16 = { q: BS[16] + 0.3, strike: wt(132) - 0.05 };
  ev(t16.q, "pop", -3, 0.9); ev(t16.strike, "whoosh", -6, 2.0);
  const MINI = [];
  for (let i = 0; i < 9; i++) {
    const cx = 230 + (i % 3) * 310, cy = 800 + Math.floor(i / 3) * 290;
    const b = mkBoard(cx - 102, cy - 102, 3, 3, 68, [1, 1], [i % 2 ? "user" : "user-round"], true);
    const ok = mk(`<span class="ic" style="position:absolute;left:${cx + 66}px;top:${cy - 140}px;width:54px;height:54px;border-radius:50%;box-shadow:0 8px 16px rgba(19,48,126,.3)">${ico("check", "#fff", 3.2)}</span>`);
    MINI.push({ b, ok, cx, cy });
  }
  const MP = MINI.map(() => mkPiece(68));
  const t17 = { in: (i) => T17 + 0.22 + [4, 1, 3, 5, 7, 0, 2, 6, 8].indexOf(i) * 0.06, first: wt(140) - 0.05, rest: (i) => wt(144) - 0.1 + (i - 1) * 0.1, out: T18 };
  ev(T17 + 0.05, "whoosh", -4, 0.9); ev(t17.first, "click", -1); ev(t17.first + 0.05, "pop", -5);
  for (let i = 1; i < 9; i++) ev(t17.rest(i) + 0.22, "click", -5 - (i % 3), 1.0 + 0.05 * i); ev(t17.rest(8) + 0.4, "sparkle", -5); ev(t17.out, "whoosh", -4, 1.1);
  function many(t) {
    const su = spr(t, t16.q, 15, 0.6), so = eio(t, T17 - 0.05, T17 + 0.2);
    OLDQ.style.left = (540 - OLDQ.offsetWidth / 2) + "px";
    S(OLDQ, { o: t > BS[16] - 0.1 && t < T17 + 0.25 ? ap(su) * (1 - so) : 0, y: 40 * (1 - su) + 140 * so, s: 0.8 + 0.2 * su });
    STRK.style.width = (100 * eio(t, t16.strike, t16.strike + 0.3)).toFixed(1) + "%";
    if (t < T17 - 0.05 || t > T18 + 0.45) { MINI.forEach((m) => { hide(m.b.el); hide(m.ok); }); MP.forEach(hide); return; }
    const out = eio(t, T18 - 0.32, T18 + 0.02);
    MINI.forEach((m, i) => {
      const u = spr(t, t17.in(i), 15, 0.65);
      S(m.b.el, { o: ap(u) * (1 - lin(t, T18 - 0.14, T18 + 0.02)), s: (0.5 + 0.5 * u) * (1 - 0.6 * out), x: (540 - m.cx) * 0.6 * out, y: (1060 - m.cy) * 0.6 * out });
      const tf = i === 0 ? t17.first : t17.rest(i);
      const fu = eio(t, tf - 0.3, tf);
      // piece: the first one is P itself (from the mascot beat), the others fly out of the first board
      const sx = i === 0 ? 0 : MINI[0].cx, sy = i === 0 ? 0 : MINI[0].cy;
      if (i === 0) hide(MP[0]);
      else S(MP[i], { x: L(sx, m.cx, fu) + (540 - m.cx) * 0.6 * out, y: L(sy, m.cy, fu) - 120 * Math.sin(Math.PI * fu) + (1060 - m.cy) * 0.6 * out, r: 180 * (1 - fu), o: t > tf - 0.3 ? 1 - lin(t, T18 - 0.14, T18 + 0.02) : 0, s: (1 - 0.6 * out) * (1 + 0.2 * Math.sin(Math.PI * fu)) });
      const ok = spr(t, tf + 0.12, 18, 0.55); S(m.ok, { o: ap(ok) * (1 - lin(t, T18 - 0.3, T18 - 0.12)), s: 0.4 + 0.6 * ok });
    });
  }

  // ================================================================== 18 · AI (mascot + 3D Claude logo, Simple Icons CC0) · 19-21 three steps (html-demo)
  const T19 = BS[19], T20 = BS[20], T21 = BS[21], T22 = BS[22];
  const CL3 = spr3("claude", 230, 0, 0); CL3.style.margin = "-115px 0 0 -115px";
  const SPEED = [0, 1, 2].map((i) => mk(`<div style="position:absolute;left:0;top:0;width:220px;height:8px;border-radius:4px;background:linear-gradient(90deg,rgba(47,107,255,0),#2f6bff)"></div>`));
  const t18 = { logo: BS[18] + 0.35, cepat: wt(155) - 0.15 };
  ev(t18.logo, "pop", -3, 0.85); ev(t18.logo + 0.1, "sparkle", -6); ev(t18.cepat, "whoosh", -4, 1.7);
  // steps bar
  const STEPS = mk(`<div style="position:absolute;left:90px;top:640px;width:900px;height:76px;display:flex;gap:12px"></div>`);
  const SB = ["Cari lubang", "Bikin kepingan", "Jelasin"].map((s, i) => mk(`<div class="stp"><b>${i + 1}</b>${s}</div>`, STEPS));
  // step 1: the hole to find, then Claude (client's own recording of the claude.ai composer + a typed example prompt)
  const HOLE19 = mkPiece(250, { kind: "hole" });
  const LENS = mk(`<div style="position:absolute;left:0;top:0;width:150px;height:150px;margin:-75px 0 0 -75px"><svg viewBox="0 0 24 24" width="150" height="150" fill="none" stroke="#0a0d2c" stroke-width="1.6" stroke-linecap="round">${ICO.search}</svg></div>`);
  const CWIN = mk(`<div style="position:absolute;left:90px;top:740px;width:900px;height:309px;border-radius:28px;overflow:hidden;box-shadow:0 28px 60px rgba(10,13,44,.28)"></div>`);
  const KF = []; for (let k = 1; k <= 20; k++) KF.push(mk(`<img src="assets/rec/claude/c_${String(k).padStart(3, "0")}.jpg" style="position:absolute;left:0;top:0;width:900px;height:309px;display:none" alt=""/>`, CWIN));
  const CMASK = mk(`<div style="position:absolute;left:50px;top:122px;width:760px;height:44px;background:#30302e"></div>`, CWIN);
  const CTY = mk(`<div style="position:absolute;left:54px;top:124px;width:780px;font:400 25px/1.6 Poppins;color:#f3f1ea;white-space:nowrap"><span class="tx"></span><i class="caret"></i></div>`, CWIN);
  const CPILL = mk(`<div class="demo" style="left:90px;top:1062px">REKAMAN CLAUDE · CONTOH PROMPT</div>`);
  const RESP = mk(`<div class="card" style="left:90px;top:1120px;width:900px;height:380px"><div class="lbl" style="left:34px;top:32px">Keluhan yang sering muncul · contoh</div></div>`);
  const SHIM = mk(`<div style="position:absolute;left:34px;top:96px;width:560px;height:30px;border-radius:15px;background:linear-gradient(90deg,#e6edf8,#c9d6ea,#e6edf8);background-size:200% 100%"></div>`, RESP);
  const COMPL = [["truck", "Ongkir terasa mahal"], ["message-square", "Balasan chat lama"], ["ruler", "Bingung pilih ukuran"]].map(([ic, s], i) =>
    mk(`<div style="position:absolute;left:34px;top:${90 + i * 88}px;display:flex;align-items:center;gap:18px;font:700 34px/1 Poppins;color:#0a0d2c;white-space:nowrap"><span class="ic" style="width:62px;height:62px">${ico(ic)}</span><span>${s}</span></div>`, RESP));
  const HOLEMINI = mkPiece(120, { kind: "hole" });
  const PROMPT = "Rangkum keluhan pembeli dari komentar, DM, dan review ini.";
  const t19 = { hole: T19 + 0.1, solid: wt(159) - 0.05, win: wt(160) - 0.25, ty: wt(161) - 0.15, cps: 0.024, think: wt(165) - 0.2, c: [wt(166) - 0.1, wt(167) + 0.12, wt(168) + 0.1], mini: wt(168) + 0.3 };
  ev(T19 + 0.05, "whoosh", -3, 0.9); ev(t19.solid, "pop", -4, 0.8); ev(t19.win, "whoosh", -4, 1.0); ev(t19.ty, "type", -6); ev(t19.ty + 0.5, "type", -7); ev(t19.ty + 1.0, "type", -6);
  ev(t19.think, "send", -4); t19.c.forEach((x, i) => ev(x, "pop", -5, 1 + 0.08 * i)); ev(t19.mini, "click", -4);
  // step 2: the offer IS the piece (shared element from the complaints)
  const OFFER = mkPiece(400, { html: `<div style="font:700 22px/1 Poppins;letter-spacing:3px;opacity:.85;margin-bottom:12px">PENAWARAN</div><div class="ol">Paket hemat ongkir</div><div class="ol">Admin balas cepat</div><div class="ol">Panduan ukuran</div>`, fs: 27 });
  const OL = [...OFFER.querySelectorAll(".ol")];
  const OFIT = mkPiece(400, { kind: "hole" });
  const PASC = mk(`<div class="chip on" style="left:0;top:1420px;font-size:30px">${ico("check", "#fff", 3)}pas sama keluhannya</div>`);
  const t20 = { grow: T20 + 0.05, l: [wt(173) - 0.1, wt(174), wt(175) - 0.1], pas: wt(176) - 0.05 };
  ev(T20 + 0.02, "whoosh", -3, 0.8); t20.l.forEach((x, i) => ev(x, "pop", -5, 1 + 0.1 * i)); ev(t20.pas, "click", 0); ev(t20.pas + 0.02, "thud", -5); ev(t20.pas + 0.15, "ping", -6);
  // step 3: say it in their words
  const JARG = mk(`<div class="bub me" style="left:270px;top:800px;width:700px;opacity:.95;background:#e8edf5;color:#7d8fac;box-shadow:none"><span style="position:relative">Solusi logistik end-to-end terintegrasi<i class="strike"></i></span></div>`);
  const JX = mk(`<span class="ic" style="position:absolute;left:180px;top:820px;width:64px;height:64px;border-radius:50%;background:#c7d2e3">${ico("x", "#fff", 3)}</span>`);
  const PLAIN = mk(`<div class="bub me" style="left:270px;top:1010px;width:700px;font-size:36px"><span class="tx"></span></div>`);
  const PLAINS = "Takut salah ukuran? Ada panduannya, admin juga balas cepat.";
  const BAHASA = mk(`<div class="chip on" style="left:0;top:1330px;font-size:30px">${ico("message-circle", "#fff", 2.4)}bahasa pembeli</div>`);
  const t21 = { j: T21 + 0.15, x: wt(181) - 0.05, pl: wt(182) - 0.15, cps: 0.022, ok: wt(184) - 0.05 };
  ev(T21 + 0.02, "whoosh", -4, 1.2); ev(t21.j, "pop", -5); ev(t21.x, "whoosh", -9, 2.0); ev(t21.pl, "send", -3); ev(t21.ok, "ping", -4);
  function steps(t) {
    // beat 18: Claude logo + speed streaks next to the mascot
    if (t < BS[18] || t > T19 + 0.3) { hide(CL3); SPEED.forEach(hide); }
    else {
      const u = spr(t, t18.logo, 13, 0.6), ex = eio(t, T19 - 0.05, T19 + 0.25);
      S(CL3, { x: 860, y: 820 + bob(t, 2, 10), o: ap(u) * (1 - ex), s: (0.4 + 0.6 * Math.min(1, u)) * (1 - 0.4 * ex) }); frame(CL3, 360 * eio(t, t18.logo, t18.logo + 1.4) + 20 * Math.sin(t * 1.5));
      SPEED.forEach((s, i) => { const f = lin(t, t18.cepat + i * 0.07, t18.cepat + i * 0.07 + 0.45); S(s, { x: L(1100, 420, eio(f, 0, 1)), y: 720 + i * 90, o: f > 0 && f < 1 ? Math.sin(Math.PI * f) : 0 }); });
    }
    const on = t > T19 - 0.05 && t < T22 + 0.4;
    if (!on) { [STEPS, HOLE19, LENS, CWIN, CPILL, RESP, HOLEMINI, OFFER, OFIT, PASC, JARG, JX, PLAIN, BAHASA].forEach(hide); return; }
    const sex = eio(t, T22 - 0.05, T22 + 0.3), su = spr(t, T19 + 0.05, 14, 0.7);
    S(STEPS, { o: ap(su) * (1 - sex), y: -60 * (1 - su) - 120 * sex });
    SB.forEach((b, i) => b.classList.toggle("on", t >= [T19, T20, T21][i] && (i === 2 || t < [T20, T21][i])));
    // step 1
    const h1 = spr(t, t19.hole, 13, 0.7), toMini = eio(t, t19.win - 0.05, t19.win + 0.35);
    S(HOLE19, { x: 540, y: 1060, o: ap(h1) * (1 - toMini), s: (0.8 + 0.2 * h1) * (1 - 0.5 * toMini), r: 0 });
    const lt = t - t19.hole;
    S(LENS, { x: 540 + 170 * Math.cos(lt * 4.2), y: 1060 + 120 * Math.sin(lt * 4.2), o: lin(t, t19.hole + 0.2, t19.hole + 0.35) * (1 - lin(t, t19.solid, t19.solid + 0.2)), r: 0 });
    const wu = spr(t, t19.win, 13, 0.72), wout = eio(t, T20, T20 + 0.35);
    S(CWIN, { o: ap(wu) * (1 - lin(t, T20 + 0.15, T20 + 0.35)), y: 300 * (1 - wu) - 500 * ei(t, T20, T20 + 0.35), s: 0.92 + 0.08 * Math.min(1, wu) });
    const fi = Math.min(19, Math.max(0, Math.floor((t - t19.win) * 10)));
    KF.forEach((im, k) => { im.style.display = k === fi ? "block" : "none"; });
    S(CMASK, { o: lin(t, t19.ty - 0.1, t19.ty - 0.02) });
    const n = Math.max(0, Math.min(PROMPT.length, Math.floor((t - t19.ty) / t19.cps)));
    CTY.querySelector(".tx").textContent = PROMPT.slice(0, n); S(CTY, { o: t > t19.ty - 0.05 ? 1 : 0 });
    CTY.querySelector(".caret").style.opacity = (n < PROMPT.length || Math.floor(t * 3) % 2) ? 1 : 0;
    S(CPILL, { o: lin(t, t19.win + 0.3, t19.win + 0.5) * (1 - lin(t, T20, T20 + 0.2)) });
    const ru = spr(t, t19.think, 14, 0.7);
    S(RESP, { o: ap(ru) * (1 - lin(t, T20 + 0.35, T20 + 0.6)), y: 80 * (1 - ru) });
    S(SHIM, { o: t > t19.think && t < t19.c[0] ? 1 : 0 }); SHIM.style.backgroundPosition = `${(-200 * ((t * 1.6) % 1)).toFixed(1)}% 0`;
    COMPL.forEach((c, i) => {
      const v = spr(t, t19.c[i], 16, 0.6), fly = eio(t, t20.l[i] - 0.3, t20.l[i]);
      S(c, { o: ap(v) * (1 - fly), x: 30 * (1 - v) + 120 * fly, y: -300 * fly, s: 1 - 0.3 * fly });
    });
    const mu = spr(t, t19.mini, 15, 0.6), mgrow = eio(t, t20.grow, t20.grow + 0.45);
    S(HOLEMINI, { x: L(850, 540, mgrow), y: L(1310, 1040, mgrow), o: ap(mu) * (1 - lin(t, t20.grow + 0.3, t20.grow + 0.45)), s: (0.6 + 0.4 * mu) * L(1, 3.33, mgrow) });
    // step 2
    const og = eio(t, t20.grow + 0.2, t20.grow + 0.6), oout = eio(t, T21, T21 + 0.4);
    const snap = spr(t, t20.pas, 22, 0.35) - (t > t20.pas ? 1 : 0);
    S(OFFER, { x: L(540, 175, oout), y: L(1040, 1075, oout), o: lin(t, t20.grow + 0.2, t20.grow + 0.35) * (1 - lin(t, T22 - 0.05, T22 + 0.2)), s: (0.6 + 0.4 * og) * L(1, 0.3, oout) * (1 - 0.05 * snap), r: -8 * (1 - og) });
    OL.forEach((l, i) => { const v = spr(t, t20.l[i], 16, 0.6); S(l, { o: ap(v) * (1 - lin(t, T21, T21 + 0.2)), y: 16 * (1 - v) }); });
    OFFER.querySelector(".pzl div").style.opacity = (1 - lin(t, T21, T21 + 0.2)).toFixed(3);
    const fu = lin(t, t20.pas, t20.pas + 0.6);
    S(OFIT, { x: 540, y: 1040, o: fu > 0 && fu < 1 ? 0.9 * (1 - fu) : 0, s: 1.02 + 0.25 * eo(t, t20.pas, t20.pas + 0.6) });
    const pu = spr(t, t20.pas + 0.1, 16, 0.55); PASC.style.left = (540 - PASC.offsetWidth / 2) + "px"; S(PASC, { o: ap(pu) * (1 - lin(t, T21, T21 + 0.2)), s: 0.7 + 0.3 * pu });
    // step 3
    const ju = spr(t, t21.j, 15, 0.65); S(JARG, { o: ap(ju) * (1 - sex), x: 60 * (1 - ju) });
    JARG.querySelector(".strike").style.width = (100 * eio(t, t21.x, t21.x + 0.3)).toFixed(1) + "%";
    const xu = spr(t, t21.x + 0.1, 18, 0.55); S(JX, { o: ap(xu) * (1 - sex), s: 0.4 + 0.6 * xu });
    const plu = spr(t, t21.pl, 15, 0.65); S(PLAIN, { o: ap(plu) * (1 - sex), x: 60 * (1 - plu) });
    PLAIN.querySelector(".tx").textContent = PLAINS.slice(0, Math.max(0, Math.min(PLAINS.length, Math.floor((t - t21.pl - 0.1) / t21.cps))));
    const bu = spr(t, t21.ok, 16, 0.55); BAHASA.style.left = (620 - BAHASA.offsetWidth / 2) + "px"; S(BAHASA, { o: ap(bu) * (1 - sex), s: 0.7 + 0.3 * bu });
  }

  // ================================================================== 22 · no guarantee (mascot + stamp) · 23 value first, money after · 24 CTA
  const T23 = BS[23], T24 = BS[24];
  const NOG = mk(`<div class="stamp" style="left:640px;top:740px;font-size:34px;text-align:center;line-height:1.15">BUKAN<br>JAMINAN KAYA</div>`);
  const STACK = [0, 1, 2].map(() => mkPiece(80));
  const PLUS = mk(`<div class="pill" style="left:0;top:1520px">${ico("puzzle", "#294b77", 2.2)}<b>nilai nambah, lebih cepat</b></div>`);
  const t22 = { st: wt(187) - 0.08, gone: wt(190) - 0.1, p: [wt(193) - 0.1, wt(194) - 0.05, wt(195) - 0.05], plus: wt(195) };
  ev(t22.st, "impact", -4); ev(t22.gone, "whoosh", -8, 1.6); t22.p.forEach((x, i) => ev(x, "pop", -4, 0.9 + 0.1 * i)); ev(t22.plus, "ping", -5);
  const ROW = [0, 1, 2].map((i) => ({ b: mkBoard(230 + i * 310 - 102, 820 - 102, 3, 3, 68, [1, 1], ["heart"]), cx: 230 + i * 310, cy: 820 }));
  const RP = ROW.map(() => mkPiece(68)), RC = ROW.map(() => mkCoin(120));
  const ST1 = mk(`<div class="chip on" style="left:0;top:1010px;font-size:30px"><b style="font-size:26px;opacity:.8">1</b>nilai dulu</div>`);
  const ST2 = mk(`<div class="chip" style="left:0;top:1420px;font-size:30px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.16)"><b style="font-size:26px;opacity:.8">2</b>uang menyusul</div>`);
  const ARR = [0, 1, 2].map((i) => mk(`<svg style="position:absolute;left:${230 + i * 310 - 20}px;top:1100px;width:40px;height:130px" viewBox="0 0 40 130"><path d="M20 4 V110 M6 96 L20 118 L34 96" fill="none" stroke="#294b77" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 10"/></svg>`));
  const t23 = { in: T23 + 0.1, p: [wt(198) - 0.05, wt(199) - 0.05, wt(200) - 0.05], c: [wt(202) - 0.15, wt(203) - 0.05, wt(204) - 0.05], s1: wt(200) + 0.3, s2: wt(205) - 0.05 };
  ev(T23 + 0.05, "whoosh", -4, 1.0); t23.p.forEach((x, i) => { ev(x, "click", -2, 1 + 0.06 * i); }); t23.c.forEach((x, i) => ev(x, "ping", -5, 1 + 0.1 * i)); ev(t23.s1, "pop", -6); ev(t23.s2, "pop", -6, 1.1);
  const CTAB = mk(`<div id="ctab"><span class="ctp"></span><span>Komen NILAI</span></div>`);
  const CTP = mkPiece(34, { parent: CTAB.querySelector(".ctp") }); CTAB.querySelector(".ctp").style.cssText = "position:relative;width:56px;height:56px;display:inline-block";
  const CTPW = CTP.querySelector("path:nth-of-type(2)"); if (CTPW) { CTPW.setAttribute("fill", "#ffffff"); CTPW.setAttribute("stroke", "#ffffff"); }
  CTP.style.left = "28px"; CTP.style.top = "28px";
  const DMC = mk(`<div class="pill" style="left:0;top:1648px;font-size:28px">${ico("send", "#294b77", 2.2)}<b>lembar kerja + prompt Claude · DM</b></div>`);
  DMC.style.left = (540 - DMC.offsetWidth / 2) + "px";
  const CTPX = CTAB.offsetLeft + CTAB.querySelector(".ctp").offsetLeft + 28, CTPY = CTAB.offsetTop + CTAB.querySelector(".ctp").offsetTop + 28;
  const t24 = { pin: T24 + 0.25, pill: wt(207) - 0.05, press: wt(208) - 0.02, dm: wt(212) - 0.1 };
  ev(T24 - 0.3, "riser", -7); ev(t24.pin, "whoosh", -5, 1.2); ev(t24.pill + 0.03, "impact", -3); ev(t24.press, "click", 0); ev(t24.dm, "send", -2); ev(t24.dm + 0.1, "sparkle", -4);
  function finale(t) {
    const nu = spr(t, t22.st, 20, 0.5), ng = eio(t, t22.gone, t22.gone + 0.3);
    S(NOG, { o: t > BS[22] && t < T23 ? ap(nu) * (1 - ng) : 0, s: 1.6 - 0.6 * nu, r: -7, x: 400 * ng });
    STACK.forEach((p, i) => { const u = spr(t, t22.p[i], 15, 0.55), o = eio(t, T23 - 0.05, T23 + 0.25); S(p, { x: 850 + (i - 1) * 20, y: L(620, 980 - i * 110, Math.min(1, u)), o: t > BS[22] ? ap(u) * (1 - o) : 0, r: (i - 1) * 8 * (1 - u) + (i - 1) * 4, s: 1 - 0.3 * o }); });
    const pl = spr(t, t22.plus, 15, 0.55), plo = eio(t, T23 - 0.05, T23 + 0.25);
    PLUS.style.left = (540 - PLUS.offsetWidth / 2) + "px"; S(PLUS, { o: t > BS[22] ? ap(pl) * (1 - plo) : 0, y: 40 * (1 - pl) + 120 * plo, s: 0.8 + 0.2 * pl });
    // beat 23
    if (t < T23 - 0.05 || t > T24 + 0.4) { ROW.forEach((r) => hide(r.b.el)); RP.forEach(hide); RC.forEach(hide); [ST1, ST2].forEach(hide); ARR.forEach(hide); }
    else {
      const out = eio(t, T24 - 0.05, T24 + 0.3);
      ROW.forEach((r, i) => {
        const u = spr(t, t23.in + i * 0.08, 14, 0.7);
        S(r.b.el, { o: ap(u) * (1 - out), y: 200 * (1 - u) - 300 * out, s: 0.8 + 0.2 * u });
        const pf = eio(t, t23.p[i] - 0.32, t23.p[i]);
        S(RP[i], { x: L(r.cx + 160, r.cx, pf), y: L(660, r.cy, pf) - 300 * out, r: 120 * (1 - pf), o: lin(t, t23.p[i] - 0.32, t23.p[i] - 0.25) * (1 - out), s: 1 });
        const cu = spr(t, t23.c[i], 13, 0.6);
        S(RC[i], { x: r.cx, y: L(r.cy, 1310, Math.min(1.05, cu)) - 300 * out, o: ap(cu) * (1 - out), s: 0.4 + 0.6 * Math.min(1, cu) });
        S(ARR[i], { o: lin(t, t23.c[i] - 0.1, t23.c[i] + 0.1) * (1 - out) * 0.8, y: -300 * out });
      });
      const s1 = spr(t, t23.s1, 16, 0.6), s2 = spr(t, t23.s2, 16, 0.6);
      ST1.style.left = (540 - ST1.offsetWidth / 2) + "px"; ST2.style.left = (540 - ST2.offsetWidth / 2) + "px";
      S(ST1, { o: ap(s1) * (1 - out), s: 0.7 + 0.3 * s1, y: -300 * out }); S(ST2, { o: ap(s2) * (1 - out), s: 0.7 + 0.3 * s2, y: -300 * out });
    }
    // CTA
    if (t < T24 - 0.05) { hide(CTAB); hide(DMC); return; }
    const pu = spr(t, t24.pill, 15, 0.55), pr = lin(t, t24.press, t24.press + 0.08) * (1 - lin(t, t24.press + 0.16, t24.press + 0.26));
    const breathe = t > t24.press + 0.4 ? 0.025 * Math.sin((t - t24.press) * 5) : 0;
    S(CTAB, { o: ap(pu), y: 90 * (1 - pu), s: (0.8 + 0.2 * pu) * (1 - 0.07 * pr + breathe) });
    S(CTP, { o: lin(t, t24.pill + 0.25, t24.pill + 0.3), s: 1 });
    const du = spr(t, t24.dm, 18, 0.55); S(DMC, { o: ap(du), y: 30 * (1 - du), s: 0.8 + 0.2 * du });
  }

  // ================================================================== the through-line piece P (and the hook coin)
  const PIN = { x: 860, y: 800 };
  const LABELS = [[0, ""], [t4.snap, ""], [t7.nilai, "NILAI"], [T9 - 0.05, ""], [t11.p, ""], [t11.fit + 0.1, "beres"], [T12, ""], [BS[16], "?"], [T17 + 0.2, ""]];
  function pPose(t) {
    // hook: the coin flips into the piece
    if (t < BS[2]) {
      const f = eio(t, t0.flip, t0.flip + 0.32), c = coinP(t);
      return { x: c.x, y: c.y, s: 0.75 * (f > 0.5 ? 1 : 0), ry: -180 + 180 * f, r: 0, o: f > 0.5 ? 1 : 0 };
    }
    // into the chat avatar (shared element), stays there
    if (t < T4) {
      const m = eio(t, BS[2] + 0.02, BS[2] + 0.42), c = coinP(BS[2]);
      return { x: L(c.x, AV.x, m), y: L(c.y, AV.y, m), s: L(0.75, 0.36, m), r: -20 * Math.sin(Math.PI * m), o: 1 };
    }
    // leaves the chat, waits under the puzzle, flies in, snaps
    if (t < T7) {
      const lv = eio(t, T4, T4 + 0.5), fl = eio(t, t4.fly, t4.hover), sn = ei(t, t4.hover + 0.05, t4.snap);
      let x = L(AV.x, 900, lv), y = L(AV.y, 1440, lv) + bob(t, 1, 8) * lv * (1 - fl), s = L(0.36, 0.45, lv), r = 360 * lv;
      x = L(x, 540, fl); y = L(y, 840, fl) - 180 * Math.sin(Math.PI * fl); s = L(s, 1, fl); r = L(r, 380, fl);
      y = L(y, 990, sn); r = L(r, 360, sn);
      return { x, y, s, r, o: 1 };
    }
    // lifted out of the picture as NILAI, then the fit meter (beat 8)
    if (t < T9) {
      const m = eio(t, T7 + 0.05, T7 + 0.55);
      let x = L(540, 300, m), y = L(990, 1020, m) - 60 * Math.sin(Math.PI * m), s = L(1, 1.2, m), r = 0;
      const mis = eio(t, T8 + 0.05, T8 + 0.3), fit = eio(t, t8.pas, t8.max + 0.1);
      const off = mis * (1 - fit);
      x += 90 * off; y -= 70 * off; r += 24 * off;
      return { x, y, s, r, o: 1 };
    }
    // hidden during the mascot / notes beats, then whips into the buyer's hole and fits
    if (t < T12) {
      if (t < t11.p) { const o = 1 - lin(t, T9, T9 + 0.25); return { x: 300 - 200 * eio(t, T9, T9 + 0.3), y: 1020, s: 1.2 * (1 - 0.4 * eio(t, T9, T9 + 0.3)), r: -30 * eio(t, T9, T9 + 0.3), o }; }
      const w = eio(t, t11.p, t11.fit);
      return { x: L(1300, 540, w), y: 1110 - 30 * (1 - w), s: 1.25, r: 40 * (1 - w), o: 1 };
    }
    if (t < BS[16]) { const z = eio(t, T12, T12 + 0.4); return { x: 540, y: 1110, s: 1.25 * (1 + 1.6 * z), r: 0, o: 1 - lin(t, T12 + 0.1, T12 + 0.4) }; }
    // mascot beat 16: floats beside the head, "?" -> beat 17: flies into the first of nine puzzles
    if (t < T18) {
      const u = spr(t, BS[16] + 0.15, 14, 0.6), f = eio(t, t17.first - 0.3, t17.first), m0 = MINI[0];
      const out = eio(t, T18 - 0.32, T18 + 0.02);
      const x = L(PIN.x, m0.cx, f) + (540 - m0.cx) * 0.6 * out, y = L(PIN.y + bob(t, 0, 10), m0.cy, f) - 120 * Math.sin(Math.PI * f) + (1060 - m0.cy) * 0.6 * out;
      return { x, y, s: L(0.4 + 0.45 * Math.min(1, u), 0.34, f) * (1 - 0.6 * out), r: L(8 * Math.sin(t * 2), 0, f), o: Math.min(1, u * 3) * (1 - lin(t, T18 - 0.14, T18 + 0.02)) };
    }
    // beat 18: orbits the Claude logo
    if (t < T19) {
      const u = spr(t, t18.logo + 0.1, 13, 0.6), a = (t - t18.logo) * 2.6, ex = eio(t, T19 - 0.05, T19 + 0.25);
      return { x: 870 + 130 * Math.cos(a), y: 820 + 70 * Math.sin(a), s: 0.38 * Math.min(1, u) * (1 - ex), r: 20 * Math.sin(a), o: ap(u) * (1 - ex) };
    }
    // beats 19-21 are drawn by the step scenes (hole -> offer piece); P rests
    if (t < T22) return { o: 0 };
    // beat 22 (mascot): the three stacked pieces carry it; beat 23: pieces fly into the row
    if (t < T24) return { o: 0 };
    // CTA: flies in beside the mascot, then dives into the pill icon
    const u = spr(t, t24.pin, 13, 0.62), dv = eio(t, t24.pill - 0.05, t24.pill + 0.28);
    return { x: L(L(1150, 860, Math.min(1, u)), CTPX, dv), y: L(L(560, 800, Math.min(1, u)), CTPY, dv) - 140 * Math.sin(Math.PI * dv), s: L(0.6, 0.17, dv), r: 360 * dv, o: (1 - lin(t, t24.pill + 0.22, t24.pill + 0.3)) };
  }
  function piece(t) {
    mb(P, PG, pPose, t);
    let lab = ""; for (const [a, s] of LABELS) if (t >= a) lab = s;
    if (PL.textContent !== lab) PL.textContent = lab;
    PL.style.fontSize = lab.length > 2 ? "40px" : "84px";
    // hook coin (flips into the piece at t0.flip)
    if (t > BS[2] + 0.05) { hide(COIN); hide(CG[0]); hide(CG[1]); return; }
    const f = eio(t, t0.flip, t0.flip + 0.32);
    mb(COIN, CG, (tt) => { const c = coinP(tt); return Object.assign(c, { o: c.o * (f < 0.5 ? 1 : 0), ry: 180 * f }); }, t);
  }

  // the through-line piece and the coins ride above every card
  [CG[0], CG[1], COIN, C2G[0], C2G[1], COIN2, PG[0], PG[1], P].forEach((e) => ui.insertBefore(e, GRAIN));
  // ================================================================== render
  const LOGO = $("brandlogo"), GR = $("grain");
  function render(t) {
    t = Math.max(0, Math.min(D, t));
    particles(t); backdrop(t); headline(t);
    S(LOGO, { o: 1 }); S(GR, { x: 64 * ((t * 7.3) % 1), y: 40 * ((t * 5.1) % 1), o: 0.05 });
    chat(t); puzzle(t); seller(t); office(t); receipt(t); many(t); steps(t); finale(t); piece(t);
  }
  return render;
  }
  // ------------------------------------------------------------------ timeline + seek hooks
  let R = null, lastT = 0;
  const tl = window.__timelines["main"];
  tl.eventCallback("onUpdate", () => { lastT = tl.time(); if (R) R(lastT); });
  window.addEventListener("hf-seek", (e) => { lastT = e.detail.time; if (R) R(lastT); });
  const imgs = ["assets/logos3d/claude.png"];
  for (let k = 1; k <= 20; k++) imgs.push(`assets/rec/claude/c_${String(k).padStart(3, "0")}.jpg`);
  window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
  const fonts = ["700 24px Poppins", "400 24px Poppins", "italic 700 62px Poppins", "500 32px JBM"].map((f) => document.fonts.load(f));
  window.__hf.buildReady.ui = Promise.all(imgs.map((s) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = s; })).concat(fonts)).then(() => { R = BUILD(); window.R40_render = R; R(lastT); });
})();
