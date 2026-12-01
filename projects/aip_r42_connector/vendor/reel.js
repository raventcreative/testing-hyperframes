/* R42 · 5 connector buat Claude (AI PRENEUR, WHITE). 2D motion graphics on the client's new white plate; the 3D mascot comes forward
   half-body on the explaining beats (hook, "ingat", CTA) and is hidden on every example beat.
   THROUGH-LINE OBJECT (throughline-explainer): ONE hub = Claude with five empty sockets. It is born big on beat 1, then shrinks to a
   mini hub under each example; at the end of every connector beat that connector's logo flies out of the example (shared element)
   and plugs into its socket. Fully lit after Composio, the hub carries the caution beat and dives into the CTA button.
   Facts: official repos/READMEs (firecrawl/firecrawl-mcp-server MIT, perplexityai/modelcontextprotocol MIT, microsoft/playwright-mcp
   Apache-2.0, PostHog MCP (PostHog/posthog services/mcp) MIT, ComposioHQ/composio MIT). Example data = SIMULASI / ilustrasi. */
(function () {
  const K = window.KIT, { mk, S, hide, lin, eo, ei, eio, spr, L, ap, bob, ev, ghosts, mb, whip, spr3, frame, ico, D } = K;
  const NW = window.WORDS.length;
  const kIdx = window.WORDS.findIndex((w) => /^komen$/i.test(w[0]));
  const BEATS = [[0, 13, 5], [14, 28, 16], [29, 45, 30], [46, 59, 47], [60, 78, 64], [79, 98, 94], [99, 114, 101], [115, 126, 125], [127, NW - 1, kIdx + 1]];
  const B = K.setup({ beats: BEATS, stage: [0, 7, 8], fx: 470 });
  const { BS, BE, wt } = B;
  const AFTER = 0.24;
  const flat = (n, sz) => { const g = window.LOGOS[n]; return `<svg viewBox="0 0 24 24" style="width:${sz}px;height:${sz}px"><path d="${g.path}" fill="${g.hex}"/></svg>`; };
  const tile = (n, sz) => mk(`<div style="position:absolute;left:${-sz / 2}px;top:${-sz / 2}px;width:${sz}px;height:${sz}px;border-radius:${sz * 0.26}px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.12),0 14px 28px rgba(19,48,126,.14);display:grid;place-items:center">${flat(n, sz * 0.62)}</div>`);

  function BUILD() {
    const show = {}; if (kIdx >= 0) show[kIdx + 1] = window.WORDS[kIdx + 1][0].toUpperCase();
    const headline = K.headline(B, show), particles = K.particles("#294b77");
    const RINGS = [0, 1, 2].map((i) => mk(`<div style="position:absolute;left:0;top:0;width:${520 + i * 220}px;height:${520 + i * 220}px;margin:${-(260 + i * 110)}px 0 0 ${-(260 + i * 110)}px;border-radius:50%;border:2px dashed rgba(41,75,119,${0.2 - i * 0.05})"></div>`, K.$("back")));
    function backdrop(t) {
      let w = 0, cx = 470;
      for (const [a, b, fx] of B.STAGE) { const k = eo(t, a + 0.1, a + 0.6) * (1 - lin(t, b - 0.05, b + 0.25)); if (k > w) { w = k; cx = fx; } }
      RINGS.forEach((r, i) => S(r, { x: cx, y: 1260, s: 0.9 + 0.1 * w, r: t * (i % 2 ? -6 : 6), o: w }));
    }

    // =========================================================== the hub (through-line)
    const NAMES = ["Firecrawl", "Perplexity", "Playwright", "PostHog", "Composio"];
    const HUB = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`);
    const HR = 300;
    const CABLES = mk(`<svg style="position:absolute;left:-400px;top:-400px;width:800px;height:800px;overflow:visible" viewBox="-400 -400 800 800">${NAMES.map((_, k) => { const a = (-90 + k * 72) * Math.PI / 180; return `<line x1="0" y1="0" x2="${(HR * Math.cos(a)).toFixed(1)}" y2="${(HR * Math.sin(a)).toFixed(1)}" stroke="#294b77" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/><line class="lit" x1="0" y1="0" x2="${(HR * Math.cos(a)).toFixed(1)}" y2="${(HR * Math.sin(a)).toFixed(1)}" stroke="url(#hg)" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`; }).join("")}<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#13307e"/><stop offset="1" stop-color="#2f6bff"/></linearGradient></defs></svg>`, HUB);
    const LIT = [...CABLES.querySelectorAll(".lit")];
    const CORE = mk(`<div style="position:absolute;left:-130px;top:-130px;width:260px;height:260px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px rgba(41,75,119,.14),0 26px 50px rgba(19,48,126,.18)"></div>`, HUB);
    const CL = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`, HUB); spr3("claude", 220, CL);
    const SOCK = NAMES.map((n, k) => {
      const a = (-90 + k * 72) * Math.PI / 180, x = HR * Math.cos(a), y = HR * Math.sin(a);
      const el = mk(`<div style="position:absolute;left:${(x - 70).toFixed(1)}px;top:${(y - 70).toFixed(1)}px;width:140px;height:140px;border-radius:50%;background:#fff;border:4px dashed rgba(41,75,119,.45);display:grid;place-items:center"><div class="in" style="width:96px;height:96px;display:grid;place-items:center;position:relative"></div></div>`, HUB);
      return { el, in: el.querySelector(".in"), x, y };
    });
    const logoHTML = (k, sz) => k === 0 ? `<img src="assets/img/firecrawl.png" style="width:${sz}px;height:${sz}px">` : k === 2 ? `<img src="assets/img/playwright.svg" style="width:${sz}px;height:${sz}px">` : k === 4 ? `<img src="assets/img/composio.svg" style="width:${sz * 0.9}px;height:${sz * 0.9}px">` : "";
    SOCK.forEach((s, k) => { s.in.innerHTML = k === 1 ? flat("perplexity", 84) : k === 3 ? flat("posthog", 84) : logoHTML(k, 88); });
    const CHIPS1 = [["search", "riset", 150, 1440], ["globe", "buka web", 410, 1440], ["mouse", "ngecek website", 670, 1440]].map(([ic, tx, x, y]) => mk(`<div class="chip" style="left:${x}px;top:${y}px">${ico(ic, "#294b77", 2.4)}${tx}</div>`));
    const t1 = { in: BS[1] + AFTER, c: [wt(21) - 0.05, wt(24) - 0.05, wt(26) - 0.05] };
    ev(t1.in - 0.05, "whoosh", -3, 0.9); ev(t1.in + 0.3, "pop", -2); for (let k = 0; k < 5; k++) ev(t1.in + 0.45 + k * 0.09, "tick", -5, 1 + 0.06 * k); t1.c.forEach((x, i) => ev(x, "pop", -4, 1 + 0.08 * i));
    // plug times: the logo of beat k plugs in at the end of beat k (k = 0..4 -> beats 2..6)
    const PLUG = [0, 1, 2, 3, 4].map((k) => BE[2 + k] - 0.42);
    PLUG.forEach((x) => { ev(x, "whoosh", -6, 1.6); ev(x + 0.34, "click", -1); ev(x + 0.36, "thud", -7); });
    // hub pose: big (beat 1) -> mini under the examples (beats 2-6) -> beside the mascot (beat 7) -> dives into the CTA
    const MINI = { x: 540, y: 1560, s: 0.26 };
    function hubPose(t) {
      if (t < BS[1] + AFTER - 0.05) return { o: 0 };
      const u = spr(t, t1.in, 12, 0.72), m = eio(t, BS[2], BS[2] + 0.5);
      let x = L(540, MINI.x, m), y = L(990, MINI.y, m), s = L(0.5 + 0.5 * Math.min(1, u), MINI.s, m);
      if (t > BS[7] - 0.1) { const v = eio(t, BS[7], BS[7] + 0.5); x = L(x, 900, v); y = L(y, 1440, v); s = L(s, 0.34, v); }
      let o = ap(u);
      if (t > BS[8]) { const dv = eio(t, cta.pill - 0.1, cta.pill + 0.3); x = L(x, ctaIcon().x, dv); y = L(y, ctaIcon().y, dv) - 120 * Math.sin(Math.PI * dv); s = L(s, 0.12, dv); o *= 1 - lin(t, cta.pill + 0.2, cta.pill + 0.3); }
      return { x, y, s, o, r: 0 };
    }
    const HUBG = ghosts(HUB);
    function hub(t) {
      mb(HUB, HUBG, hubPose, t);
      CHIPS1.forEach((c, i) => { const u = spr(t, t1.c[i], 15, 0.6), o = eio(t, BS[2], BS[2] + 0.25); S(c, { o: t > BS[1] && t < BS[2] + 0.3 ? ap(u) * (1 - o) : 0, y: 30 * (1 - u) + 60 * o, s: 0.8 + 0.2 * u }); });
      const p = hubPose(t); if (p.o <= 0.002) return;
      frame(CL.firstChild, (t - t1.in) * 40);
      SOCK.forEach((s, k) => {
        const lit = eo(t, PLUG[k] + 0.34, PLUG[k] + 0.5);
        s.in.style.opacity = lit.toFixed(3); s.in.style.transform = `scale(${(0.6 + 0.4 * spr(t, PLUG[k] + 0.34, 16, 0.5)).toFixed(3)})`;
        s.el.style.border = lit > 0.5 ? "4px solid #2f6bff" : "4px dashed rgba(41,75,119,.45)";
        s.el.style.boxShadow = lit > 0.5 ? `0 0 0 ${(10 * (1 - lin(t, PLUG[k] + 0.4, PLUG[k] + 1))).toFixed(1)}px rgba(47,107,255,.25)` : "none";
        if (s.spr) frame(s.spr, (t - PLUG[k]) * 60);
        LIT[k].setAttribute("stroke-dashoffset", (100 * (1 - eio(t, PLUG[k] + 0.3, PLUG[k] + 0.6))).toFixed(1));
        const ap0 = spr(t, t1.in + 0.4 + k * 0.09, 14, 0.6); S(s.el, { o: ap(ap0), s: 0.6 + 0.4 * Math.min(1.05, ap0) });
      });
    }
    // flying logo from the example into its socket (shared element)
    const FLY = NAMES.map((n, k) => { const el = mk(`<div style="position:absolute;left:-60px;top:-60px;width:120px;height:120px;display:grid;place-items:center"></div>`); el.innerHTML = k === 1 ? flat("perplexity", 100) : k === 3 ? flat("posthog", 100) : logoHTML(k, 110); return el; });
    const FLYG = FLY.map((f) => ghosts(f));
    const SRC = [[146, 1412], [920, 1400], [154, 1424], [900, 1400], [540, 1000]];   // logo position inside each example card
    function fly(t) {
      FLY.forEach((f, k) => {
        mb(f, FLYG[k], (tt) => {
          const a = PLUG[k] - 0.02, u = 1, pg = eio(tt, PLUG[k], PLUG[k] + 0.34);
          if (tt < a || tt > PLUG[k] + 0.36) return { o: 0 };
          const sk = SOCK[k], tx = MINI.x + sk.x * MINI.s, ty = MINI.y + sk.y * MINI.s;
          return { x: L(SRC[k][0], tx, pg), y: L(SRC[k][1], ty, pg) - 160 * Math.sin(Math.PI * pg), s: L(k === 4 ? 1 : 0.55, 0.3, pg), o: 1, r: 360 * pg };
        }, t);
        if (f.sp) frame(f.sp, (t - BS[2 + k]) * 90);
      });
    }

    // =========================================================== B0 hook: Claude alone, cable unplugged
    const HOOKC = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`); spr3("claude", 200, HOOKC);
    const UNPL = mk(`<div class="chip" style="left:0;top:0">${ico("plug", "#294b77", 2.4)}belum tersambung</div>`);
    const t0 = { cl: wt(0) + 0.1, un: wt(5) - 0.1 };
    ev(t0.cl, "pop", -3); ev(t0.un, "pop", -4, 0.8);
    function hook(t) {
      if (t > BE[0] + 0.4) { hide(HOOKC, UNPL); return; }
      const u = spr(t, t0.cl, 13, 0.6), o = eio(t, BE[0] - 0.15, BE[0] + 0.2), uu = spr(t, t0.un, 15, 0.6);
      S(HOOKC, { x: L(880, 540, o), y: L(1250 + bob(t, 0, 10), 990, o), o: ap(u) * (1 - lin(t, BE[0] + 0.1, BE[0] + 0.3)), s: 0.5 + 0.5 * Math.min(1, u) });
      frame(HOOKC.firstChild, t * 50);
      S(UNPL, { x: 520, y: 1420 + bob(t, 1, 6), o: ap(uu) * (1 - o), s: 0.8 + 0.2 * uu, r: -3 });
    }

    // =========================================================== B2 Firecrawl: read a competitor page -> clean text
    const T2 = BS[2] + AFTER;
    const FC = mk(`<div class="card" style="left:90px;top:620px;width:900px;height:740px;overflow:hidden">
      <div style="position:absolute;left:0;top:0;width:900px;height:76px;background:#f2f5fb;border-bottom:2px solid rgba(41,75,119,.08)"></div>
      <div style="position:absolute;left:26px;top:29px;display:flex;gap:10px"><i class="wd"></i><i class="wd"></i><i class="wd"></i></div>
      <div class="mono" style="position:absolute;left:130px;top:20px;width:520px;height:38px;border-radius:19px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.1);font-size:20px;line-height:38px;padding-left:18px;color:#294b77">kompetitor-kamu.com/harga</div>
      <div class="demo" style="right:24px;top:20px">CONTOH</div>
      <div class="pg" style="position:absolute;left:40px;top:110px;width:420px">
        <div style="height:34px;width:300px;border-radius:10px;background:#d7e2f3"></div>
        ${[0, 1, 2].map((i) => `<div style="margin-top:26px;height:120px;border-radius:18px;background:#eef3fb;box-shadow:0 0 0 2px rgba(41,75,119,.06);padding:18px"><div style="height:22px;width:${180 - i * 20}px;border-radius:8px;background:#c3d1e8"></div><div style="margin-top:14px;height:16px;width:340px;border-radius:8px;background:#dfe7f4"></div><div style="margin-top:10px;height:16px;width:260px;border-radius:8px;background:#dfe7f4"></div></div>`).join("")}</div>
      <div class="scan" style="position:absolute;left:30px;top:100px;width:440px;height:6px;border-radius:3px;background:#2f6bff;box-shadow:0 0 18px #2f6bff"></div>
      <div class="md mono" style="position:absolute;left:490px;top:110px;width:380px;height:560px;border-radius:20px;background:#0a0d2c;color:#cfe3ff;font-size:22px;line-height:1.55;padding:22px;white-space:pre"></div></div>`);
    const FLOGO = mk(`<div class="chip" style="left:0;top:0;font-size:28px"><img src="assets/img/firecrawl.png" style="width:40px;height:40px">Firecrawl</div>`);
    const SCAN = FC.querySelector(".scan"), MD = FC.querySelector(".md");
    const MDT = "# Paket harga\n\n- Basic: Rp...\n- Pro: Rp...\n- Bonus: ...\n\n# Promo\n- ...\n\n# Kontak\n- WhatsApp ...";
    const t2 = { scan: wt(33) - 0.1, md: wt(39) - 0.1, comp: wt(44) - 0.1 };
    ev(T2 - 0.05, "whoosh", -3, 1.1); ev(t2.scan, "whoosh", -10, 0.7); ev(t2.md, "type", -6); ev(t2.md + 0.6, "type", -7); ev(t2.comp, "pop", -4);
    function fire(t) {
      const T3 = BS[3];
      if (t < T2 - 0.05 || t > T3 + 0.5) { hide(FC, FLOGO); return; }
      const u = eio(t, T2, T2 + 0.45), w = whip((tt) => -1250 * ei(tt, T3, T3 + 0.36), t);
      S(FC, { o: 1, x: w.x, b: w.b, s: 0.94 + 0.06 * u, y: 40 * (1 - u) }); FC.style.clipPath = `inset(${(50 * (1 - u)).toFixed(2)}% 0 ${(50 * (1 - u)).toFixed(2)}% 0 round 34px)`;
      const sc = (t - t2.scan) / 1.6; S(SCAN, { y: 520 * (((sc % 1) + 1) % 1), o: t > t2.scan && t < t2.md + 1.4 ? 0.9 : 0 });
      const n = Math.max(0, Math.min(MDT.length, Math.floor((t - t2.md) / 0.025))); MD.textContent = MDT.slice(0, n);
      const fu = spr(t, T2 + 0.2, 15, 0.6); FLOGO.style.left = "100px"; FLOGO.style.top = "1384px";
      S(FLOGO, { o: ap(fu) * (1 - lin(t, PLUG[0] - 0.1, PLUG[0])), x: w.x, s: 0.8 + 0.2 * fu });
    }

    // =========================================================== B3 Perplexity: a fresh question -> answer with sources
    const T3 = BS[3] + AFTER;
    const PX = mk(`<div class="card" style="left:90px;top:620px;width:900px;height:740px;overflow:hidden">
      <div class="demo" style="right:24px;top:24px">CONTOH PERTANYAAN</div>
      <div style="position:absolute;left:40px;top:90px;width:820px;height:96px;border-radius:48px;background:#f2f5fb;box-shadow:0 0 0 2px rgba(41,75,119,.12);display:flex;align-items:center;gap:18px;padding:0 30px">${ico("search", "#294b77", 2.4).replace("<svg", '<svg style="width:40px;height:40px;flex:none"')}<span class="q" style="font:600 32px/1 Spline;color:#0a0d2c;white-space:nowrap"></span></div>
      <div class="ans" style="position:absolute;left:40px;top:230px;width:820px">
        ${["Ringkasan jawaban dari web", "Poin penting yang terbaru", "Bandingkan sebelum ambil keputusan"].map((s, i) => `<div class="al" style="height:96px;margin-bottom:18px;border-radius:22px;background:#eef3fb;display:flex;align-items:center;gap:18px;padding:0 24px"><span class="icn" style="width:56px;height:56px;border-radius:16px">${ico("check", "#fff", 3)}</span><span style="font:600 30px/1.2 Spline">${s}</span></div>`).join("")}
        <div class="src" style="display:flex;gap:14px;margin-top:10px">${[1, 2, 3].map((i) => `<span class="chip" style="position:relative;font-size:24px;padding:10px 16px">${ico("link", "#294b77", 2.4).replace("<svg", '<svg style="width:24px;height:24px"')}sumber ${i}</span>`).join("")}</div></div></div>`);
    const PQ = PX.querySelector(".q"), PAL = [...PX.querySelectorAll(".al")], PSRC = PX.querySelector(".src");
    const PLOGO = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`); PLOGO.appendChild(tile("perplexity", 130));
    const NEW = mk(`<div class="chip on" style="left:0;top:0">${ico("clock", "#fff", 2.4)}info terbaru</div>`);
    const Q3 = "harga sewa ruko terbaru di Bandung";
    const t3 = { q: T3 + 0.2, a: [wt(51) - 0.1, wt(53) - 0.1, wt(55) - 0.1], src: wt(56) - 0.1, nw: wt(52) - 0.05 };
    ev(T3 - 0.05, "whoosh", -3, 0.85); ev(t3.q, "type", -6); ev(t3.q + 0.6, "type", -7); t3.a.forEach((x, i) => ev(x, "pop", -4, 1 + 0.07 * i)); ev(t3.src, "ping", -5); ev(t3.nw, "pop", -3);
    function perp(t) {
      const T4 = BS[4];
      if (t < T3 - 0.05 || t > T4 + 0.5) { hide(PX, PLOGO, NEW); return; }
      const u = spr(t, T3, 12, 0.75), ex = eio(t, T4, T4 + 0.4);
      S(PX, { o: ap(u) * (1 - lin(t, T4 + 0.2, T4 + 0.4)), y: 900 * (1 - u), r: -4 * (1 - Math.min(1, u)), s: 1 - 0.25 * ex, b: 8 * ex });
      const n = Math.max(0, Math.min(Q3.length, Math.floor((t - t3.q) / 0.04))); PQ.textContent = Q3.slice(0, n);
      PAL.forEach((el, i) => { const v = spr(t, t3.a[i], 15, 0.65); S(el, { o: ap(v), x: 60 * (1 - v) }); });
      const sv = spr(t, t3.src, 15, 0.6); S(PSRC, { o: ap(sv), y: 20 * (1 - sv) });
      const lu = spr(t, T3 + 0.25, 14, 0.6); S(PLOGO, { x: 920, y: 1400, o: t < PLUG[1] ? ap(lu) * (1 - ex) : 0, s: 0.5 + 0.5 * Math.min(1, lu) }); PLOGO.firstChild.style.transform = `rotate(${(6 * Math.sin(t * 2)).toFixed(2)}deg)`;
      const nu = spr(t, t3.nw, 15, 0.6); S(NEW, { x: 110, y: 1384, o: ap(nu) * (1 - ex), s: 0.8 + 0.2 * nu, r: 3 });
    }

    // =========================================================== B4 Playwright: its own browser on YOUR website (client's recording)
    const T4 = BS[4] + AFTER;
    const PW = mk(`<div class="card" style="left:110px;top:640px;width:860px;height:730px;overflow:hidden">
      <div style="position:absolute;left:0;top:0;width:860px;height:70px;background:#f2f5fb;border-bottom:2px solid rgba(41,75,119,.08)"></div>
      <div style="position:absolute;left:24px;top:26px;display:flex;gap:10px"><i class="wd"></i><i class="wd"></i><i class="wd"></i></div>
      <div class="mono" style="position:absolute;left:120px;top:16px;width:500px;height:38px;border-radius:19px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.1);font-size:20px;line-height:38px;padding-left:18px;color:#294b77">marketing.aipreneur.co.id</div>
      <div class="demo" style="right:20px;top:16px">SIMULASI</div>
      <div class="rec" style="left:20px;top:80px;width:820px;height:630px;border-radius:20px"><img class="rf" src="assets/rec/web/w_001.jpg" style="position:absolute;left:0;top:0;width:820px;height:668px"></div></div>`);
    const RF = PW.querySelector(".rf");
    const FORM = mk(`<div class="card" style="left:240px;top:860px;width:600px;height:420px">
      <div style="position:absolute;left:36px;top:30px;font:700 34px/1 Spline">Daftar</div>
      ${["Nama", "Email"].map((l, i) => `<div style="position:absolute;left:36px;top:${96 + i * 104}px;font:600 20px/1 Spline;color:#294b77">${l}</div><div class="fi" style="position:absolute;left:36px;top:${124 + i * 104}px;width:528px;height:58px;border-radius:14px;background:#f2f5fb;box-shadow:0 0 0 2px rgba(41,75,119,.14);font:600 26px/58px Spline;padding-left:18px;color:#0a0d2c"></div>`).join("")}
      <div class="sb" style="position:absolute;left:36px;top:330px;width:528px;height:62px;border-radius:31px;background:linear-gradient(100deg,#13307e,#2f6bff);color:#fff;font:700 28px/62px Spline;text-align:center">Kirim</div></div>`);
    const FI = [...FORM.querySelectorAll(".fi")], SB = FORM.querySelector(".sb");
    const PWL = mk(`<div class="chip" style="left:0;top:0;font-size:28px"><img src="assets/img/playwright.svg" style="width:42px;height:42px">Playwright</div>`);
    const CK = ["tombol jalan", "form terkirim"].map((s) => mk(`<div class="chip on" style="left:0;top:0;font-size:28px">${ico("check", "#fff", 3)}${s}</div>`));
    const CUR = mk(`<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#0a0d2c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
    const BTN = { x: 110 + 20 + 576, y: 640 + 80 + 23 };   // "Daftar Sekarang" in the recording frame
    const t4 = { cur: T4 + 0.2, click: wt(68) - 0.05, form: wt(69) + 0.05, f: [wt(70) - 0.05, wt(71) - 0.05], send: wt(73) - 0.1, ok: [wt(74) - 0.05, wt(77) - 0.05] };
    ev(T4 - 0.05, "whoosh", -3, 1.3); ev(t4.click, "click", 0); ev(t4.form, "pop", -3); t4.f.forEach((x) => ev(x, "type", -6)); ev(t4.send, "click", -1); t4.ok.forEach((x, i) => ev(x, "ping", -4, 1 + 0.1 * i));
    function play(t) {
      const T5 = BS[5];
      if (t < T4 - 0.05 || t > T5 + 0.5) { hide(PW, FORM, PWL, CUR, ...CK); return; }
      const u = spr(t, T4, 12, 0.78), ex = eio(t, T5, T5 + 0.4);
      S(PW, { o: ap(u) * (1 - lin(t, T5 + 0.2, T5 + 0.4)), ry: 30 * (1 - Math.min(1, u)) - 25 * ex, s: (0.86 + 0.14 * Math.min(1, u)) * (1 - 0.2 * ex), x: -600 * ei(t, T5, T5 + 0.4) });
      const fi = Math.max(1, Math.min(80, 1 + Math.floor((t - T4) * 10))); const src = `assets/rec/web/w_${String(fi).padStart(3, "0")}.jpg`; if (!RF.src.endsWith(src)) RF.src = src;
      const lu = spr(t, T4 + 0.25, 15, 0.6); PWL.style.left = "110px"; PWL.style.top = "1396px"; S(PWL, { o: ap(lu) * (1 - lin(t, PLUG[2] - 0.1, PLUG[2])), s: 0.8 + 0.2 * lu });
      const cg = eio(t, t4.cur, t4.click - 0.05), pr = lin(t, t4.click, t4.click + 0.06) * (1 - lin(t, t4.click + 0.12, t4.click + 0.2));
      const cg2 = eio(t, t4.send - 0.4, t4.send - 0.05), pr2 = lin(t, t4.send, t4.send + 0.06) * (1 - lin(t, t4.send + 0.12, t4.send + 0.2));
      S(CUR, { o: lin(t, t4.cur, t4.cur + 0.1) * (1 - ex), x: L(L(960, BTN.x, cg), 540, cg2), y: L(L(1500, BTN.y, cg), 1220, cg2), s: 1.2 - 0.25 * (pr + pr2) });
      const fu = spr(t, t4.form, 14, 0.72), fo = eio(t, t4.ok[1] + 0.3, t4.ok[1] + 0.6);
      S(FORM, { o: ap(fu) * (1 - fo) * (1 - ex), s: 0.85 + 0.15 * Math.min(1, fu), y: 60 * (1 - fu) });
      FI.forEach((el, i) => { const s = ["Budi", "budi@contoh.id"][i], n = Math.max(0, Math.min(s.length, Math.floor((t - t4.f[i]) / 0.06))); el.textContent = s.slice(0, n); });
      SB.style.filter = pr2 > 0 ? "brightness(1.25)" : "none";
      CK.forEach((c, i) => { const v = spr(t, t4.ok[i], 15, 0.6); S(c, { x: 400 + i * 300, y: 1396, o: ap(v) * (1 - ex), s: 0.8 + 0.2 * v }); });
    }

    // =========================================================== B5 PostHog: who signed up, what broke (illustrative numbers)
    const T5 = BS[5] + AFTER;
    const PH = mk(`<div class="card" style="left:90px;top:620px;width:900px;height:760px;overflow:hidden">
      <div style="position:absolute;left:40px;top:34px;font:700 34px/1 Spline">Website kamu · minggu ini</div><div class="demo" style="right:24px;top:30px">ANGKA ILUSTRASI</div>
      ${[["Pengunjung", 1000, 640], ["Klik daftar", 300, 192], ["Selesai daftar", 120, 77]].map(([l, n, w], i) => `<div style="position:absolute;left:40px;top:${120 + i * 110}px;font:600 26px/1 Spline;color:#294b77">${l}</div><div class="fb" data-w="${w}" style="position:absolute;left:40px;top:${154 + i * 110}px;height:44px;width:0;border-radius:22px;background:linear-gradient(100deg,#13307e,#2f6bff)"></div><div class="fn" data-n="${n}" style="position:absolute;left:${60 + w}px;top:${154 + i * 110}px;font:700 32px/44px Spline"></div>`).join("")}
      <div class="lbl" style="left:40px;top:480px">error yang dialami pengunjung</div>
      ${["Tombol bayar tidak merespons", "Form gagal dikirim di HP"].map((s, i) => `<div class="er" style="position:absolute;left:40px;top:${520 + i * 104}px;width:820px;height:88px;border-radius:20px;background:#eef3fb;display:flex;align-items:center;gap:18px;padding:0 22px"><span class="icn" style="width:52px;height:52px;border-radius:14px">${ico("alert", "#fff", 2.4)}</span><span style="font:600 28px/1 Spline">${s}</span></div>`).join("")}</div>`);
    const FB = [...PH.querySelectorAll(".fb")], FN = [...PH.querySelectorAll(".fn")], ER = [...PH.querySelectorAll(".er")];
    const HLOGO = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`); HLOGO.appendChild(tile("posthog", 130));
    const t5 = { f: [wt(89) - 0.15, wt(90) - 0.1, wt(92) - 0.1], e: [wt(94) - 0.08, wt(97) - 0.08] };
    ev(T5 - 0.05, "whoosh", -3, 0.8); t5.f.forEach((x, i) => { ev(x, "whoosh", -10, 2 + 0.2 * i); ev(x + 0.45, "tick", -5); }); t5.e.forEach((x, i) => ev(x, "pop", -3, 0.9 + 0.1 * i));
    function hog(t) {
      const T6 = BS[6];
      if (t < T5 - 0.05 || t > T6 + 0.5) { hide(PH, HLOGO); return; }
      const u = spr(t, T5, 12, 0.75), ex = eio(t, T6, T6 + 0.4);
      S(PH, { o: ap(u) * (1 - lin(t, T6 + 0.2, T6 + 0.4)), rx: 70 * (1 - Math.min(1, u)) - 60 * ex, y: 200 * (1 - u) });
      FB.forEach((el, i) => { const g = eio(t, t5.f[i], t5.f[i] + 0.5); el.style.width = (+el.dataset.w * g).toFixed(1) + "px"; FN[i].textContent = g > 0 ? Math.round(+FN[i].dataset.n * g).toLocaleString("id-ID") : ""; });
      ER.forEach((el, i) => { const v = spr(t, t5.e[i], 15, 0.6); S(el, { o: ap(v), x: 60 * (1 - v), s: 0.95 + 0.05 * v }); });
      const lu = spr(t, T5 + 0.25, 14, 0.6); S(HLOGO, { x: 900, y: 1400, o: t < PLUG[3] ? ap(lu) * (1 - ex) : 0, s: 0.5 + 0.5 * Math.min(1, lu) }); HLOGO.firstChild.style.transform = `rotate(${(6 * Math.sin(t * 2)).toFixed(2)}deg)`;
    }

    // =========================================================== B6 Composio: one connector, many apps (orbit)
    const T6 = BS[6] + AFTER;
    const CP = mk(`<div style="position:absolute;left:540px;top:1000px;width:0;height:0">
      <div style="position:absolute;left:-120px;top:-120px;width:240px;height:240px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px rgba(41,75,119,.14),0 26px 50px rgba(19,48,126,.18);display:grid;place-items:center"><img src="assets/img/composio.svg" style="width:120px;height:120px"></div></div>`);
    const APPS = ["gmail", "googledrive", "notion", "github", "googlecalendar", "slack"].map((n) => { const w = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`); if (n === "slack") mk(`<div class="chip" style="left:-58px;top:-32px;font-size:28px">Slack</div>`, w); else { const c = mk(`<div style="position:absolute;left:-62px;top:-62px;width:124px;height:124px;border-radius:30px;background:#fff;box-shadow:0 0 0 2px rgba(41,75,119,.12),0 14px 28px rgba(19,48,126,.14)"></div>`, w); spr3(n, 110, w); } return w; });
    const WIRES = mk(`<svg style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible" viewBox="0 0 1080 1920">${APPS.map(() => `<line x1="540" y1="1000" x2="540" y2="1000" stroke="#294b77" stroke-width="4" stroke-dasharray="8 10" stroke-linecap="round"/>`).join("")}</svg>`);
    const WL = [...WIRES.querySelectorAll("line")];
    const NOSET = mk(`<div class="chip on" style="left:0;top:0">${ico("link", "#fff", 2.4)}sekali sambung</div>`);
    const t6 = { a: APPS.map((_, i) => T6 + 0.35 + i * 0.16), gm: wt(107) - 0.05, sl: wt(109) - 0.05, ns: wt(111) - 0.05 };
    ev(T6 - 0.05, "whoosh", -3, 1.0); ev(T6 + 0.1, "pop", -2); t6.a.forEach((x, i) => ev(x + 0.2, "tick", -4, 1 + 0.05 * i)); ev(t6.gm, "ping", -6); ev(t6.sl, "ping", -6, 1.1); ev(t6.ns, "pop", -3);
    function comp(t) {
      const T7 = BS[7];
      if (t < T6 - 0.05 || t > T7 + 0.5) { hide(CP, WIRES, NOSET, ...APPS); return; }
      const u = spr(t, T6, 13, 0.62), ex = eio(t, T7, T7 + 0.3);
      S(CP, { o: ap(u) * (1 - lin(t, PLUG[4] - 0.05, PLUG[4] + 0.05)), s: 0.5 + 0.5 * Math.min(1, u) });
      S(WIRES, { o: 1 - ex });
      APPS.forEach((a, i) => {
        const v = spr(t, t6.a[i], 14, 0.62), ang = (-90 + i * 60) * Math.PI / 180 + (t - T6) * 0.25, r = 330 * Math.min(1, v) * (1 - 0.6 * ex);
        const x = 540 + r * Math.cos(ang), y = 1000 + r * Math.sin(ang) * 0.84;
        S(a, { x, y, o: ap(v) * (1 - ex), s: 0.5 + 0.5 * Math.min(1, v) });
        if (a.querySelector(".spr")) frame(a.querySelector(".spr"), (t - T6) * 60 + i * 40);
        WL[i].setAttribute("x2", x.toFixed(1)); WL[i].setAttribute("y2", y.toFixed(1)); WL[i].setAttribute("opacity", (ap(v) * 0.7).toFixed(2));
      });
      const nu = spr(t, t6.ns, 15, 0.6); NOSET.style.left = (540 - NOSET.offsetWidth / 2) + "px"; NOSET.style.top = "1372px";
      S(NOSET, { o: ap(nu) * (1 - ex), y: 30 * (1 - nu) });
    }

    // =========================================================== B7 mascot: caution chips
    const CAU = [["key", "akun / API key"], ["shield", "akses secukupnya"]].map(([ic, s]) => mk(`<div class="chip" style="left:0;top:0">${ico(ic, "#294b77", 2.4)}${s}</div>`));
    const t7 = { c: [wt(118) - 0.1, wt(124) - 0.1] };
    t7.c.forEach((x, i) => ev(x, "pop", -3, 1 + 0.1 * i));
    function caution(t) {
      if (t < BS[7] || t > BS[8] + 0.3) { hide(...CAU); return; }
      const o = eio(t, BS[8] - 0.2, BS[8] + 0.1);
      CAU.forEach((c, i) => { const v = spr(t, t7.c[i], 15, 0.6); S(c, { x: 470 + 40 * i, y: 1420 + i * 110 + bob(t, i, 6), o: ap(v) * (1 - o), s: 0.8 + 0.2 * v, r: i ? 2 : -2 }); });
    }

    // =========================================================== CTA
    const T8 = BS[8];
    const kw = kIdx >= 0 ? window.WORDS[kIdx + 1][0].replace(/[^A-Za-z0-9]/g, "").toUpperCase() : "KOMEN";
    const CTAB = mk(`<div id="ctab"><span class="ctp" style="position:relative;width:58px;height:58px;display:inline-grid;place-items:center">${ico("plug", "#fff", 2.4)}</span><span>Komen ${kw}</span></div>`);
    const cta = { pill: kIdx >= 0 ? wt(kIdx) - 0.05 : T8 + 0.5, press: kIdx >= 0 ? wt(kIdx + 1) - 0.02 : T8 + 0.8, dm: wt(NW - 1) - 0.3 };
    const ctaIcon = () => ({ x: 540 - CTAB.offsetWidth / 2 + 36 + 29, y: 1500 + 58 });
    ev(T8 - 0.3, "riser", -7); ev(cta.pill + 0.03, "impact", -3); ev(cta.press, "click", 0); ev(cta.dm, "send", -2); ev(cta.dm + 0.1, "sparkle", -4);
    function finale(t) {
      if (t < T8 - 0.05) { hide(CTAB); return; }
      CTAB.style.left = (540 - CTAB.offsetWidth / 2) + "px";
      const pu = spr(t, cta.pill, 15, 0.55), pr = lin(t, cta.press, cta.press + 0.08) * (1 - lin(t, cta.press + 0.16, cta.press + 0.26));
      const br = t > cta.press + 0.4 ? 0.025 * Math.sin((t - cta.press) * 5) : 0;
      S(CTAB, { o: ap(pu), y: 90 * (1 - pu), s: (0.8 + 0.2 * pu) * (1 - 0.07 * pr + br) });
    }

    [...HUBG, HUB, ...FLYG.flat(), ...FLY].forEach((e) => K.ui.insertBefore(e, K.$("grain")));
    const LOGO = K.$("brandlogo"), GR = K.$("grain");
    return function render(t) {
      t = Math.max(0, Math.min(D, t));
      particles(t); backdrop(t); headline(t);
      S(LOGO, { o: 1 }); S(GR, { x: 64 * ((t * 7.3) % 1), y: 40 * ((t * 5.1) % 1), o: 0.05 });
      hook(t); fire(t); perp(t); play(t); hog(t); comp(t); caution(t); finale(t); hub(t); fly(t);
    };
  }
  const imgs = ["assets/img/firecrawl.png", "assets/img/composio.svg", "assets/img/playwright.svg"].concat(["claude", "perplexity", "posthog", "gmail", "googledrive", "notion", "github", "googlecalendar"].map((n) => `assets/logos3d/${n}.png`));
  for (let k = 1; k <= 80; k++) imgs.push(`assets/rec/web/w_${String(k).padStart(3, "0")}.jpg`);
  K.boot(BUILD, imgs);
})();
