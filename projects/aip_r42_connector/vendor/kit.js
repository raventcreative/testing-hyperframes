/* AIpreneur 2D reel kit (R41/R42, from the R40 engine): every style is a pure function of t. Scenes register with KIT.scene(fn);
   sound events with ev(); beats come from word indices of the untouched VO take (window.WORDS + OFF). */
(function () {
  const OFF = 0.3, D = window.REEL_TOTAL;
  const WT = window.WORDS.map((w) => +(w[1] + OFF).toFixed(3)), WE = window.WORDS.map((w) => +(w[2] + OFF).toFixed(3));
  const $ = (id) => document.getElementById(id);
  const ui = $("ui"), GRAIN = $("grain");
  const mk = (html, parent) => { const d = document.createElement("div"); d.innerHTML = html.trim(); const el = d.firstChild; (parent || ui).insertBefore(el, parent ? null : GRAIN); return el; };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lin = (t, a, b) => cl((t - a) / (b - a));
  const eo = (t, a, b) => 1 - Math.pow(1 - lin(t, a, b), 3);
  const ei = (t, a, b) => Math.pow(lin(t, a, b), 3);
  const eio = (t, a, b) => { const u = lin(t, a, b); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const spr = (t, t0, w = 17, z = 0.62) => { const u = t - t0; if (u <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + (z * w / wd) * Math.sin(wd * u)); };
  const L = (a, b, u) => a + (b - a) * u;
  const ap = (u) => Math.min(1, u * 3);
  const bob = (t, ph = 0, a = 10) => a * Math.sin(t * 2.1 + ph);
  function S(el, p) {
    const o = p.o === undefined ? 1 : p.o;
    if (o <= 0.002) { if (el.style.visibility !== "hidden") { el.style.visibility = "hidden"; el.style.opacity = "0"; } return; }
    el.style.visibility = "visible"; el.style.opacity = o.toFixed(3);
    const s = p.s === undefined ? 1 : p.s, sx = (p.sx === undefined ? 1 : p.sx) * s, sy = (p.sy === undefined ? 1 : p.sy) * s;
    el.style.transform = `translate(${(p.x || 0).toFixed(2)}px,${(p.y || 0).toFixed(2)}px)` + (p.ry ? ` perspective(1600px) rotateY(${p.ry.toFixed(2)}deg)` : "") + (p.rx ? ` perspective(1600px) rotateX(${p.rx.toFixed(2)}deg)` : "") + (p.r ? ` rotate(${p.r.toFixed(2)}deg)` : "") + ` scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    const b = p.b || 0; el.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "none";
  }
  const hide = (...els) => els.forEach((el) => S(el, { o: 0 }));
  const EV = []; const ev = (t, n, db = 0, rate = 1) => { EV.push([+t.toFixed(3), n, db, rate]); return t; };
  window.REEL_SFX = EV;
  function ghosts(el) { return [0, 1].map(() => { const c = el.cloneNode(true); c.removeAttribute("id"); el.parentNode.insertBefore(c, el); return c; }); }
  function mb(el, g, f, t) {
    const p = f(t); S(el, p);
    const a = f(t - 1 / 90), b = f(t + 1 / 90), sp = Math.hypot((b.x || 0) - (a.x || 0), (b.y || 0) - (a.y || 0)) * 45;
    if (sp < 500 || (p.o === undefined ? 1 : p.o) < 0.02) { hide(g[0], g[1]); return; }
    const k = cl((sp - 500) / 900) * 0.42;
    S(g[0], Object.assign({}, a, { o: (a.o === undefined ? 1 : a.o) * k })); S(g[1], Object.assign({}, b, { o: (b.o === undefined ? 1 : b.o) * k }));
  }
  const whip = (f, t) => { const x = f(t), v = Math.abs(f(t + 1 / 60) - f(t - 1 / 60)) * 30; return { x, b: Math.min(16, v / 260) }; };
  // 3D logo turntable sprite (assets/logos3d/<name>.png, 6x6, 10° per frame)
  const spr3 = (name, size, parent) => mk(`<div class="spr" style="left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;background-image:url(assets/logos3d/${name}.png)"></div>`, parent);
  function frame(el, deg) { deg = 38 * Math.sin(deg * Math.PI / 240);   /* swing ±38°: logos never show their mirrored back */ const f = ((Math.round(deg / 10) % 36) + 36) % 36; el.style.backgroundPosition = `${(f % 6) * 20}% ${Math.floor(f / 6) * 20}%`; }
  // Lucide icons (ISC)
  const ICO = {
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    volume: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    laptop: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    mouse: '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  };
  const ico = (n, c = "#fff", sw = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;
  // ------------------------------------------------------------------ beats + mascot staging
  function setup(cfg) {
    const BEATS = cfg.beats, NB = BEATS.length;
    const wt = (i) => WT[i], we = (i) => WE[i];
    const BS = BEATS.map((b, k) => (k === 0 ? 0 : wt(b[0]) - 0.12));
    const BE = BS.map((s, k) => (k < NB - 1 ? BS[k + 1] : D));
    const STAGE = [];   // consecutive explaining beats merge into one window (the mascot stays forward, no exit/re-entry)
    cfg.stage.forEach((k) => { const last = STAGE[STAGE.length - 1], end = k === NB - 1 ? 1e9 : BE[k];
      if (last && Math.abs(last[1] - BS[k]) < 0.01) last[1] = end; else STAGE.push([BS[k], end, cfg.fx || 470]); });
    window.REEL_STAGE = STAGE;
    STAGE.forEach(([a, b]) => { ev(a + 0.02, "whoosh", -4, 0.75); if (b < D) ev(b + 0.06, "pop", -5, 0.7); });
    return { BEATS, NB, BS, BE, STAGE, wt, we };
  }
  function headline(B, show = {}) {
    const HL = B.BEATS.map((b, k) => {
      const el = mk(`<div class="hl"></div>`), ws = [];
      for (let i = b[0]; i <= b[1]; i++) {
        let s = show[i] !== undefined ? show[i] : window.WORDS[i][0];
        if (i === b[0]) s = s.charAt(0).toUpperCase() + s.slice(1);
        const sp = document.createElement("span"); sp.className = "w" + (i === b[2] ? " em" : ""); sp.textContent = s;
        el.appendChild(sp); el.appendChild(document.createTextNode(" ")); ws.push([sp, i]);
      }
      if (el.offsetHeight > 72 * 2.5) el.style.fontSize = "56px";
      if (el.offsetHeight > 65 * 3.5) el.style.fontSize = "50px";
      return { el, ws };
    });
    return function (t) {
      HL.forEach((h, k) => {
        const a = B.BS[k], b = B.BE[k];
        if (t < a - 0.3 || t > b + 0.35) { hide(h.el); return; }
        S(h.el, { o: 1 });
        const out = lin(t, b - 0.1, b + 0.1);
        h.ws.forEach(([sp, i]) => {
          const t0 = Math.max(k === 0 ? 0.2 : a + 0.08, WT[i] - 0.1), u = spr(t, t0, 19, 0.7), e = eo(t, t0, t0 + 0.22);
          if (u <= 0) { hide(sp); return; }
          S(sp, { o: e * (1 - eo(out, 0, 1)), y: 34 * (1 - u) - 26 * ei(out, 0, 1), b: 8 * (1 - e) + 6 * out, s: 0.94 + 0.06 * u });
        });
      });
    };
  }
  function particles(col) {
    const PTS = []; for (let i = 0; i < 22; i++) { const r = 5 + (i * 7) % 9; PTS.push([mk(`<div class="pt" style="width:${r}px;height:${r}px;background:${col}"></div>`, $("pts")), (i * 137.5) % 1080, (i * 291.7) % 1920, 0.06 + ((i * 13) % 10) / 70, i]); }
    return (t) => { for (const [el, x0, y0, o, i] of PTS) S(el, { x: (x0 + 14 * Math.sin(t * 0.3 + i)) % 1080, y: ((y0 - t * (8 + (i % 5) * 3)) % 1920 + 1920) % 1920, o }); };
  }
  // the timeline drives one render(t) built after fonts + images load
  function boot(build, imgs = [], fonts = ["700 24px Spline", "400 24px Spline", "500 32px JBM"]) {
    let R = null, lastT = 0;
    const tl = window.__timelines["main"];
    tl.eventCallback("onUpdate", () => { lastT = tl.time(); if (R) R(lastT); });
    window.addEventListener("hf-seek", (e) => { lastT = e.detail.time; if (R) R(lastT); });
    window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
    window.__hf.buildReady.ui = Promise.all(imgs.map((s) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = s; }))
      .concat(fonts.map((f) => document.fonts.load(f)))).then(() => { R = build(); window.REEL_render = R; R(lastT); });
  }
  window.KIT = { OFF, D, WT, WE, $, ui, mk, cl, lin, eo, ei, eio, spr, L, ap, bob, S, hide, ev, ghosts, mb, whip, spr3, frame, ICO, ico, setup, headline, particles, boot };
})();
