/* R41 · Cicada, juru bahasa di laptop (AI PRENEUR, NAVY). 2D motion graphics on the navy plate; the client's 3D mascot comes forward
   half-body on the explaining beats (hook, "nggak ada bot", "Mac chip Apple", CTA) and is fully hidden on the example beats.
   THROUGH-LINE OBJECT (throughline-explainer): ONE cyan subtitle pill = the translated line. It appears as the hook's translation,
   dives into the Cicada icon, rides the laptop's sound into the app, becomes the subtitle bar of the call, turns into the talk key,
   becomes the outgoing Korean voice bubble, sits beside the mascot as "2 peserta", becomes the first to-do of the notes, lights the
   original transcript line, turns into the "gratis" tag and finally dives into the CTA button.
   Real product facts only (github.com/wquguru/cicada README, Apache-2.0); call content is a SIMULASI. */
(function () {
  const K = window.KIT, { mk, S, hide, lin, eo, ei, eio, spr, L, ap, bob, ev, ghosts, mb, whip, spr3, frame, ico, D } = K;
  const NW = window.WORDS.length;
  const kIdx = window.WORDS.findIndex((w) => /^komen$/i.test(w[0]));
  const BEATS = [[0, 12, 6], [13, 26, 19], [27, 40, 28], [41, 52, 49], [53, 64, 58], [65, 78, 74], [79, 92, 81], [93, 106, 97], [107, 115, 112], [116, 132, 126], [133, NW - 1, kIdx + 1]];
  const B = K.setup({ beats: BEATS, stage: [0, 6, 9, 10], fx: 470 });
  const { BS, BE, wt, we } = B;
  const AFTER = 0.24;

  function BUILD() {
    const show = {}; if (kIdx >= 0) show[kIdx + 1] = window.WORDS[kIdx + 1][0].toUpperCase();
    const headline = K.headline(B, show), particles = K.particles("#01ccf7");
    // faint rings behind the mascot on explaining beats
    const RINGS = [0, 1, 2].map((i) => mk(`<div style="position:absolute;left:0;top:0;width:${520 + i * 220}px;height:${520 + i * 220}px;margin:${-(260 + i * 110)}px 0 0 ${-(260 + i * 110)}px;border-radius:50%;border:2px solid rgba(1,204,247,${0.22 - i * 0.06})"></div>`, K.$("back")));
    function backdrop(t) {
      let w = 0, cx = 470;
      for (const [a, b, fx] of B.STAGE) { const k = eo(t, a + 0.1, a + 0.6) * (1 - lin(t, b - 0.05, b + 0.25)); if (k > w) { w = k; cx = fx; } }
      RINGS.forEach((r, i) => S(r, { x: cx, y: 1260, s: 0.9 + 0.1 * w + 0.03 * Math.sin(t * 1.4 + i), o: w }));
    }

    // =========================================================== the through-line pill (TP)
    const TP = mk(`<div class="chip on" style="left:0;top:0;font-size:34px;padding:16px 26px"><span class="tpi" style="display:inline-grid;width:34px;height:34px"></span><span class="tpt"></span></div>`);
    const TPG = ghosts(TP), TPI = TP.querySelector(".tpi"), TPT = TP.querySelector(".tpt");

    // =========================================================== B0 hook: a Korean line floats beside the mascot -> its translation
    const t0 = { ko: wt(4) - 0.05, id: wt(11) - 0.05 };
    const KO = mk(`<div class="bub" style="left:0;top:0;font-size:36px"><small>buyer</small>안녕하세요! 견적서 있나요?</div>`);
    ev(t0.ko, "pop", -3); ev(t0.id, "whoosh", -6, 1.6); ev(t0.id + 0.12, "ping", -5);
    function hook(t) {
      if (t > BE[0] + 0.4) { hide(KO); return; }
      const u = spr(t, t0.ko, 15, 0.6), out = eio(t, t0.id, t0.id + 0.3);
      S(KO, { x: 470, y: 1380 - 40 * out + bob(t, 0, 6), o: ap(u) * (1 - out), s: 0.8 + 0.2 * u, r: -3 });
    }

    // =========================================================== B1 Cicada card (iris-in from the icon)
    const T1 = BS[1] + AFTER;
    const CARD1 = mk(`<div class="card" style="left:150px;top:720px;width:780px;height:640px;overflow:hidden">
      <div class="demo" style="left:34px;top:30px">OPEN SOURCE</div><div class="demo" style="right:34px;top:30px">APACHE-2.0</div>
      <img src="assets/img/cicada.png" style="position:absolute;left:280px;top:96px;width:220px;height:220px;border-radius:48px">
      <div style="position:absolute;left:0;top:340px;width:780px;text-align:center;font:700 60px/1 Spline">Cicada · 知了</div>
      <div style="position:absolute;left:0;top:420px;width:780px;text-align:center;font:500 30px/1.3 Spline;color:#b8f1ff">juru bahasa + catatan meeting</div>
      <div class="mono" style="position:absolute;left:0;top:520px;width:780px;text-align:center;font-size:26px;color:#01ccf7">github.com/wquguru/cicada</div></div>`);
    const LAP1 = mk(`<div class="chip" style="left:0;top:1470px">${ico("laptop", "#01ccf7", 2.2)}jalan di laptop kamu</div>`);
    const t1 = { ic: T1 + 0.1, gh: wt(19) - 0.05, lap: wt(25) - 0.05 };
    ev(T1 - 0.05, "whoosh", -3, 1.0); ev(t1.ic + 0.2, "pop", -2); ev(t1.gh, "ping", -4); ev(t1.lap, "pop", -4, 1.1);
    function cicada(t) {
      const T2 = BS[2];
      if (t < T1 - 0.05 || t > T2 + 0.6) { hide(CARD1, LAP1); return; }
      const ir = eio(t, T1, T1 + 0.45), go = eio(t, T2, T2 + 0.5);
      CARD1.style.clipPath = `circle(${(8 + 92 * ir).toFixed(2)}% at 50% 32%)`;
      S(CARD1, { o: 1 - lin(t, T2 + 0.35, T2 + 0.55), y: -120 * go, s: 1.12 - 0.6 * go });
      const lu = spr(t, t1.lap, 15, 0.6); LAP1.style.left = (540 - LAP1.offsetWidth / 2) + "px";
      S(LAP1, { o: ap(lu) * (1 - lin(t, T2, T2 + 0.2)), y: 30 * (1 - lu), s: 0.8 + 0.2 * lu });
    }

    // =========================================================== B2 laptop: system sound -> Cicada; works with Zoom / Meet / Teams
    const T2 = BS[2];
    const LAPTOP = mk(`<div style="position:absolute;left:190px;top:760px;width:700px;height:520px">
      <div style="position:absolute;left:40px;top:0;width:620px;height:400px;border-radius:26px;background:#0a0d2c;box-shadow:0 0 0 10px #22305f,0 0 0 12px rgba(1,204,247,.3)">
        <img src="assets/img/cicada.png" style="position:absolute;left:250px;top:110px;width:120px;height:120px;border-radius:28px">
        <div style="position:absolute;left:0;top:260px;width:620px;text-align:center;font:700 30px/1 Spline;color:#b8f1ff">mendengarkan audio laptop…</div></div>
      <div style="position:absolute;left:0;top:410px;width:700px;height:36px;border-radius:0 0 30px 30px;background:linear-gradient(#2a3a72,#151d45)"></div></div>`);
    const BARS = Array.from({ length: 9 }, (_, i) => mk(`<div class="bar" style="left:${290 + i * 60}px;top:0"></div>`));
    const LG = [["zoom", 250], ["googlemeet", 540]].map(([n, x]) => { const w = mk(`<div style="position:absolute;left:${x}px;top:1500px;width:0;height:0"></div>`); spr3(n, 190, w); return w; });
    const TEAMS = mk(`<div class="chip" style="left:740px;top:1466px;font-size:34px">Teams</div>`);
    const LGL = mk(`<div class="lbl" style="left:0;top:1620px;width:1080px;text-align:center">semua yang bunyi di laptop</div>`);
    const t2 = { zoom: wt(36) - 0.05, meet: wt(37) - 0.05, teams: wt(40) - 0.05 };
    ev(T2 + 0.05, "whoosh", -4, 0.9); ev(t2.zoom, "pop", -3); ev(t2.meet, "pop", -3, 1.08); ev(t2.teams, "pop", -3, 1.16); for (let k = 0; k < 6; k++) ev(T2 + 0.6 + k * 0.32, "tick", -9, 1 + 0.05 * k);
    function laptop(t) {
      const T3 = BS[3];
      if (t < T2 - 0.05 || t > T3 + 0.5) { hide(LAPTOP, TEAMS, LGL); BARS.forEach((b) => hide(b)); LG.forEach((l) => hide(l)); return; }
      const u = spr(t, T2 + 0.1, 12, 0.75), out = eio(t, T3, T3 + 0.4);
      S(LAPTOP, { o: ap(u) * (1 - out), s: (0.75 + 0.5 * u) * (1 + 0.6 * out), y: 60 * (1 - u) - 80 * out, b: 10 * out });
      BARS.forEach((b, i) => { const h = 30 + 60 * Math.abs(Math.sin(t * 7 + i * 0.8)) * (0.5 + 0.5 * Math.sin(t * 2.3 + i)); b.style.height = h.toFixed(1) + "px"; S(b, { y: 640 - h / 2, o: (0.25 + 0.6 * (i % 2)) * ap(u) * (1 - out) * (1 - Math.abs(i - 4) / 6) }); });
      LG.forEach((l, i) => { const v = spr(t, i ? t2.meet : t2.zoom, 14, 0.55); S(l, { o: ap(v) * (1 - out), s: 0.4 + 0.6 * v, y: 40 * (1 - v) + bob(t, i, 6) }); frame(l.firstChild, (t - T2) * 120 + i * 60); });
      const tv = spr(t, t2.teams, 14, 0.55); S(TEAMS, { o: ap(tv) * (1 - out), s: 0.6 + 0.4 * tv, y: 30 * (1 - tv) });
      S(LGL, { o: lin(t, t2.zoom + 0.2, t2.zoom + 0.5) * (1 - out) });
    }

    // =========================================================== B3-B5 the call (html-demo scripted window)
    const T3 = BS[3], T4 = BS[4], T5 = BS[5], T6 = BS[6];
    const CALL = mk(`<div class="card" style="left:90px;top:640px;width:900px;height:700px;overflow:hidden">
      <div style="position:absolute;left:0;top:0;width:900px;height:86px;background:rgba(255,255,255,.05);border-bottom:2px solid rgba(1,204,247,.18)"></div>
      <div style="position:absolute;left:30px;top:34px;display:flex;gap:12px"><i class="wd"></i><i class="wd"></i><i class="wd"></i></div>
      <div style="position:absolute;left:150px;top:26px;font:700 32px/1 Spline">Meeting · Buyer, Seoul</div><div class="demo" style="right:28px;top:26px">SIMULASI</div>
      <div class="tile" style="position:absolute;left:40px;top:120px;width:400px;height:300px;border-radius:24px;background:#17255a"><span class="icn" style="position:absolute;left:150px;top:70px;width:100px;height:100px;border-radius:50%">${ico("user", "#0a0d2c", 2.2)}</span><div style="position:absolute;left:24px;top:250px;font:600 24px/1 Spline;color:#b8f1ff">Buyer · Korea</div></div>
      <div style="position:absolute;left:460px;top:120px;width:400px;height:300px;border-radius:24px;background:#17255a"><span class="icn" style="position:absolute;left:150px;top:70px;width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,#fff,#b8f1ff)">${ico("user", "#0a0d2c", 2.2)}</span><div style="position:absolute;left:24px;top:250px;font:600 24px/1 Spline;color:#b8f1ff">Kamu</div></div>
      <div class="ko" style="position:absolute;left:40px;top:450px;width:820px;font:600 38px/1.3 sans-serif;color:#fff"></div>
      <div class="lbl" style="left:40px;top:620px;font-size:18px">subtitle cicada</div></div>`);
    const TILE = CALL.querySelector(".tile"), KOL = CALL.querySelector(".ko");
    const SPK = mk(`<div style="position:absolute;left:130px;top:760px;width:400px;height:300px;border-radius:24px;box-shadow:0 0 0 6px #01ccf7"></div>`);
    const KO3 = "금요일까지 견적서 보내주실 수 있나요?", ID3 = "Bisa kirim penawaran harga sebelum Jumat?";
    const t3 = { ko: T3 + 0.5, sub: wt(45) - 0.1, cps: 0.04 };
    ev(T3 - 0.05, "whoosh", -3, 1.2); ev(t3.ko, "type", -8); ev(t3.sub, "type", -6); ev(t3.sub + 0.6, "type", -7); ev(t3.sub + 1.4, "ping", -6);
    // B4: the talk key + my line in Indonesian
    const KEY = mk(`<div style="position:absolute;left:0;top:0;width:250px;height:230px;margin:-115px 0 0 -125px">
      <div style="position:absolute;left:0;top:26px;width:250px;height:204px;border-radius:40px;background:#08102e"></div>
      <div class="kc" style="position:absolute;left:0;top:0;width:250px;height:204px;border-radius:40px;background:linear-gradient(160deg,#ffffff,#cfe9f7);display:grid;place-items:center;color:#0a0d2c">
        <div style="text-align:center"><div style="font:700 92px/1 sans-serif">⌥</div><div style="font:700 26px/1 Spline;margin-top:10px">kanan</div></div></div></div>`);
    const KC = KEY.querySelector(".kc");
    const HOLD = mk(`<div class="chip on" style="left:0;top:0;font-size:30px">${ico("mic", "#0a0d2c", 2.4)}tahan + ngomong</div>`);
    const MINE = mk(`<div class="bub me" style="left:0;top:0;font-size:36px"><small>kamu · bahasa Indonesia</small>Bisa, aku kirim hari Kamis.</div>`);
    const t4 = { key: wt(56) - 0.1, press: wt(57) - 0.05, mine: wt(60) - 0.05 };
    ev(T4 - 0.02, "whoosh", -4, 0.8); ev(t4.key, "pop", -3); ev(t4.press, "click", 0); ev(t4.press + 0.03, "thud", -6); ev(t4.mine, "pop", -3, 1.1);
    // B5: release -> Korean voice into the call
    const OUTB = mk(`<div class="bub" style="left:0;top:0;font:600 36px/1.3 sans-serif"><small style="font-family:Spline">terdengar di call · bahasa Korea</small>네, 목요일에 보내드릴게요.</div>`);
    const INCALL = mk(`<div class="chip on" style="left:0;top:0">${ico("volume", "#0a0d2c", 2.4)}langsung di dalam call</div>`);
    const t5 = { rel: T5 + 0.05, fly: wt(70) - 0.1, land: wt(74) - 0.05, chip: wt(75) - 0.05 };
    ev(t5.rel, "click", -2, 0.8); ev(t5.fly, "whoosh", -4, 1.5); ev(t5.land, "ping", -3); ev(t5.land + 0.08, "sparkle", -6); ev(t5.chip, "pop", -4);
    function call(t) {
      if (t < T3 - 0.05 || t > T6 + 0.45) { hide(CALL, SPK, KEY, HOLD, MINE, OUTB, INCALL); return; }
      const w = whip((tt) => 1250 * (1 - eio(tt, T3, T3 + 0.42)) - 1250 * ei(tt, T6, T6 + 0.36), t);
      const tilt = eio(t, T4, T4 + 0.4) * (1 - eio(t, T5, T5 + 0.4));
      S(CALL, { o: 1, x: w.x, b: w.b, rx: 24 * tilt, y: -150 * tilt, s: 1 - 0.1 * tilt });
      // Korean line typed into the call, then the subtitle (the pill sits under it)
      const n = Math.max(0, Math.min(KO3.length, Math.floor((t - t3.ko) / 0.06)));
      KOL.textContent = t < T4 ? KO3.slice(0, n) : "";
      const sp = t > t3.ko && t < T4 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) : 0;
      S(SPK, { o: sp * (1 - tilt) * (w.b < 1 ? 1 : 0), x: w.x });
      // key
      const ku = spr(t, t4.key, 13, 0.7), ko = eio(t, T6, T6 + 0.3), kx = eio(t, t5.rel + 0.15, t5.rel + 0.5);
      const press = lin(t, t4.press, t4.press + 0.08) * (1 - lin(t, t5.rel, t5.rel + 0.1));
      S(KEY, { x: 300, y: L(1900, 1250, ku) + 700 * kx, o: t > t4.key ? ap(ku) * (1 - kx) : 0 }); S(KC, { y: 24 * press });
      const hu = spr(t, t4.press + 0.1, 15, 0.6); HOLD.style.left = "500px"; HOLD.style.top = "1160px";
      S(HOLD, { o: t > T4 && t < T5 + 0.3 ? ap(hu) * (1 - lin(t, T5, T5 + 0.25)) : 0, s: 0.8 + 0.2 * hu });
      const mu = spr(t, t4.mine, 15, 0.6), fly = eio(t, t5.fly, t5.land);
      S(MINE, { x: L(L(460, 420, mu), 300, fly), y: L(1330, 1310, mu) - 250 * fly, o: t > T4 ? ap(mu) * (1 - lin(t, t5.fly, t5.fly + 0.2)) : 0, s: (0.85 + 0.15 * mu) * (1 - 0.3 * fly) });
      const ou = eio(t, t5.fly, t5.land);
      S(OUTB, { x: L(420, 130, ou), y: L(1310, 1060, ou), o: t > t5.fly ? lin(t, t5.fly + 0.05, t5.fly + 0.25) * (1 - ko) : 0, s: 0.8 + 0.2 * ou, b: 6 * Math.sin(Math.PI * ou) });
      const cu = spr(t, t5.chip, 15, 0.6); INCALL.style.left = (540 - INCALL.offsetWidth / 2) + "px"; INCALL.style.top = "1440px";
      S(INCALL, { o: t > T5 ? ap(cu) * (1 - ko) : 0, y: 30 * (1 - cu) });
      TILE.style.boxShadow = t > t5.land && t < T6 ? `0 0 0 ${(4 + 3 * Math.abs(Math.sin(t * 6))).toFixed(1)}px #01ccf7` : "none";
    }

    // =========================================================== B6 mascot: no bot in the meeting
    const BOTX = mk(`<div class="chip" style="left:0;top:0;font-size:30px">${ico("bot", "#b8f1ff", 2.2)}bot ikut meeting</div>`);
    const STRK = mk(`<div style="position:absolute;left:0;top:0;height:6px;border-radius:3px;background:#01ccf7"></div>`);
    const t6 = { bot: wt(81) - 0.1, x: wt(85) - 0.05 };
    ev(t6.bot, "pop", -3); ev(t6.x, "whoosh", -6, 2); ev(t6.x + 0.05, "impact", -7);
    function nobot(t) {
      const T7 = BS[7];
      if (t < BS[6] || t > T7 + 0.3) { hide(BOTX, STRK); return; }
      const u = spr(t, t6.bot, 14, 0.6), o = eio(t, T7 - 0.2, T7 + 0.1);
      S(BOTX, { x: 560, y: 1400 + bob(t, 1, 8), o: ap(u) * (1 - o) * (1 - 0.45 * lin(t, t6.x + 0.2, t6.x + 0.5)), s: 0.8 + 0.2 * u, r: 3 });
      STRK.style.width = (BOTX.offsetWidth * eio(t, t6.x, t6.x + 0.25) + 20).toFixed(1) + "px";
      S(STRK, { x: 550, y: 1400 + bob(t, 1, 8) + BOTX.offsetHeight / 2 - 3, o: lin(t, t6.x, t6.x + 0.05) * (1 - o), r: 3 });
    }

    // =========================================================== B7 live notes (sheet rises + rotateX unfold)
    const T7 = BS[7], T8 = BS[8], T9 = BS[9];
    const NOTES = mk(`<div class="card" style="left:110px;top:640px;width:860px;height:760px;overflow:hidden">
      <div style="position:absolute;left:36px;top:30px;font:700 36px/1 Spline">Catatan meeting</div>
      <div class="chip" style="right:28px;top:22px;font-size:22px;padding:10px 16px">${ico("key", "#01ccf7", 2.4)}pakai kunci AI</div>
      <div class="lbl" style="left:36px;top:130px">ringkasan</div><div class="nl" style="position:absolute;left:36px;top:172px;width:790px;font:600 36px/1.35 Spline;color:#e6f6ff"></div>
      <div class="lbl" style="left:36px;top:330px">keputusan</div><div class="nl" style="position:absolute;left:36px;top:372px;width:790px;font:600 36px/1.35 Spline;color:#e6f6ff"></div>
      <div class="lbl" style="left:36px;top:480px">daftar tugas</div>
      <div class="todo" style="position:absolute;left:36px;top:524px;width:790px;height:100px;border-radius:20px;background:rgba(1,204,247,.12);display:flex;align-items:center;gap:16px;padding:0 22px">
        <span style="width:36px;height:36px;border-radius:10px;border:3px solid #01ccf7;flex:none"></span><span style="font:700 36px/1 Spline">Kirim penawaran harga</span><span style="margin-left:auto;font:700 24px/1 Spline;color:#01ccf7">Kamis</span></div>
      <div class="lbl" style="left:36px;top:680px;font-size:18px;color:#b8f1ff">contoh catatan · simulasi</div></div>`);
    const NLS = [...NOTES.querySelectorAll(".nl")], TODO = NOTES.querySelector(".todo");
    const NT = ["Buyer minta penawaran harga sebelum Jumat.", "Penawaran dikirim hari Kamis."];
    const t7 = { l: [wt(102) - 0.1, wt(103) - 0.1], todo: wt(105) - 0.1 };
    ev(T7 + 0.02, "whoosh", -3, 0.85); t7.l.forEach((x, i) => { ev(x, "type", -6 - i); ev(x + 0.5, "type", -7); }); ev(t7.todo, "pop", -2);
    // B8 click the to-do -> the transcript jumps to the original line
    const TR = mk(`<div class="card" style="left:110px;top:640px;width:860px;height:760px;overflow:hidden">
      <div style="position:absolute;left:36px;top:30px;font:700 36px/1 Spline">Transkrip</div><div class="demo" style="right:28px;top:28px">SIMULASI</div>
      <div style="position:absolute;left:0;top:100px;width:860px;height:640px;overflow:hidden;-webkit-mask-image:linear-gradient(transparent 0,#000 40px,#000 600px,transparent 640px)"><div class="rows" style="position:absolute;left:0;top:10px;width:860px"></div></div></div>`);
    const ROWS = TR.querySelector(".rows");
    const LINES = [["12:44", "Kamu", "Halo, terima kasih sudah datang."], ["12:45", "Buyer", "네, 반갑습니다."], ["12:46", "Buyer", "가격표를 보고 싶어요."], ["12:47", "Buyer", "금요일까지 견적서 보내주실 수 있나요?"], ["12:47", "Kamu", "Bisa, aku kirim hari Kamis."], ["12:48", "Buyer", "감사합니다!"], ["12:49", "Kamu", "Sama-sama, sampai jumpa."]];
    const RW = LINES.map(([tm, who, tx], i) => mk(`<div style="position:absolute;left:24px;top:${i * 104}px;width:812px;height:94px;border-radius:20px;padding:16px 20px;display:flex;gap:18px;align-items:flex-start">
      <span class="mono" style="font-size:24px;color:#01ccf7;margin-top:4px">${tm}</span><div><div style="font:700 22px/1 Spline;color:#b8f1ff;letter-spacing:1px">${who}</div><div style="font:600 30px/1.3 sans-serif;margin-top:8px;white-space:nowrap">${tx}</div></div></div>`, ROWS));
    const CUR = mk(`<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#ffffff" stroke="#0a0d2c" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
    const t8 = { cur: T8 + 0.05, click: wt(108) - 0.05, swap: wt(110) - 0.05, hi: wt(112) };
    ev(t8.click, "click", 0); ev(t8.swap, "whoosh", -4, 1.3); ev(t8.hi, "ping", -3); ev(t8.hi + 0.06, "sparkle", -7);
    function notes(t) {
      if (t < T7 - 0.05 || t > T9 + 0.5) { hide(NOTES, TR, CUR); return; }
      const u = spr(t, T7 + 0.04, 12, 0.78), sw = eio(t, t8.swap, t8.swap + 0.42), ex = eio(t, T9, T9 + 0.4);
      S(NOTES, { o: ap(u) * (1 - lin(t, t8.swap + 0.15, t8.swap + 0.42)), y: 700 * (1 - u), rx: -30 * (1 - Math.min(1, u)), x: -1000 * sw, s: 1 - 0.08 * sw });
      NLS.forEach((el, i) => { const n = Math.max(0, Math.min(NT[i].length, Math.floor((t - t7.l[i]) / 0.032))); el.textContent = NT[i].slice(0, n); });
      const tu = spr(t, t7.todo, 16, 0.6); S(TODO, { o: ap(tu), s: 0.9 + 0.1 * tu, x: 40 * (1 - tu) });
      const pr = lin(t, t8.click, t8.click + 0.06) * (1 - lin(t, t8.click + 0.12, t8.click + 0.2));
      TODO.style.background = t > t8.click ? "rgba(1,204,247,.32)" : "rgba(1,204,247,.12)";
      const cg = eio(t, t8.cur, t8.click - 0.05);
      S(CUR, { o: lin(t, t8.cur, t8.cur + 0.1) * (1 - lin(t, t8.swap + 0.1, t8.swap + 0.3)), x: L(980, 560, cg) - 1000 * sw, y: L(1560, 1220, cg), s: 1.2 - 0.25 * pr });
      S(TR, { o: lin(t, t8.swap, t8.swap + 0.1) * (1 - lin(t, T9 - 0.1, T9 + 0.15)), x: 1000 * (1 - sw), s: (0.92 + 0.08 * sw) * (1 - 0.3 * ex), y: 500 * ei(t, T9, T9 + 0.4) });
      const sc = eio(t, t8.swap + 0.2, t8.hi);   // scroll so line 3 (the question) sits in the middle
      S(ROWS, { y: -104 * sc });
      RW.forEach((r, i) => { const h = i === 3 ? eo(t, t8.hi, t8.hi + 0.25) : 0; r.style.background = `rgba(1,204,247,${(0.04 + 0.3 * h).toFixed(3)})`; r.style.boxShadow = h > 0.05 ? `0 0 0 ${(3 * h).toFixed(1)}px #01ccf7` : "none"; });
    }

    // =========================================================== B9 mascot: free on Apple-silicon Macs, on-device recognition
    const APL = mk(`<div style="position:absolute;left:0;top:0;width:0;height:0"></div>`); spr3("apple", 170, APL);
    const FREE = mk(`<div class="chip" style="left:0;top:0">${ico("laptop", "#01ccf7", 2.2)}diproses di laptop</div>`);
    const t9 = { apl: wt(117) - 0.1, free: wt(126) - 0.08, dev: wt(129) - 0.08 };
    ev(t9.apl, "pop", -3); ev(t9.free, "impact", -6); ev(t9.free + 0.05, "sparkle", -5); ev(t9.dev, "pop", -4, 1.1);
    function mac(t) {
      const T10 = BS[10];
      if (t < BS[9] || t > T10 + 0.3) { hide(APL, FREE); return; }
      const o = eio(t, T10 - 0.2, T10 + 0.1), u = spr(t, t9.apl, 13, 0.6), fu = spr(t, t9.dev, 15, 0.6);
      S(APL, { x: 900, y: 1290 + bob(t, 2, 10), o: ap(u) * (1 - o), s: 0.4 + 0.6 * u }); frame(APL.firstChild, (t - t9.apl) * 90);
      S(FREE, { x: 520, y: 1500 + bob(t, 0.5, 6), o: ap(fu) * (1 - o), s: 0.8 + 0.2 * fu, r: -3 });
    }

    // =========================================================== CTA
    const T10 = BS[10];
    const kw = kIdx >= 0 ? window.WORDS[kIdx + 1][0].replace(/[^A-Za-z0-9]/g, "").toUpperCase() : "KOMEN";
    const CTAB = mk(`<div id="ctab"><span class="ctp" style="position:relative;width:58px;height:58px;display:inline-grid;place-items:center">${ico("msg", "#0a0d2c", 2.4)}</span><span>Komen ${kw}</span></div>`);
    const t10 = { pin: T10 + 0.2, pill: kIdx >= 0 ? wt(kIdx) - 0.05 : T10 + 0.5, press: kIdx >= 0 ? wt(kIdx + 1) - 0.02 : T10 + 0.8, dm: wt(NW - 1) - 0.3 };
    ev(T10 - 0.3, "riser", -7); ev(t10.pill + 0.03, "impact", -3); ev(t10.press, "click", 0); ev(t10.dm, "send", -2); ev(t10.dm + 0.1, "sparkle", -4);
    function finale(t) {
      if (t < T10 - 0.05) { hide(CTAB); return; }
      CTAB.style.left = (540 - CTAB.offsetWidth / 2) + "px";
      const pu = spr(t, t10.pill, 15, 0.55), pr = lin(t, t10.press, t10.press + 0.08) * (1 - lin(t, t10.press + 0.16, t10.press + 0.26));
      const br = t > t10.press + 0.4 ? 0.025 * Math.sin((t - t10.press) * 5) : 0;
      S(CTAB, { o: ap(pu), y: 90 * (1 - pu), s: (0.8 + 0.2 * pu) * (1 - 0.07 * pr + br) });
    }

    // =========================================================== the through-line pill: pose + label per beat
    const callX = 90, callY = 640;
    function tpPose(t) {
      // hook: the translation of the Korean line
      if (t < BS[1] + AFTER) {
        const u = spr(t, t0.id, 15, 0.6), dv = eio(t, BS[1], BS[1] + AFTER + 0.1);
        return { lab: "Halo! Ada penawaran harga?", ic: "msg", x: L(690, 540, dv), y: L(1440, 905, dv), s: L(0.8 + 0.2 * Math.min(1, u), 0.2, dv), o: t < t0.id ? 0 : ap(u) * (1 - lin(t, BS[1] + 0.1, BS[1] + AFTER + 0.1)), r: -2 + 360 * dv };
      }
      // B1/B2: hidden while the app is introduced; rides the sound into the laptop at the end of B2
      if (t < BS[3]) return { o: 0 };
      // B3: becomes the subtitle bar under the Korean line
      if (t < BS[4]) {
        const u = spr(t, t3.sub, 15, 0.62);
        return { lab: "sub", ic: "msg", x: callX + 40, y: callY + 560, s: 0.85 + 0.15 * Math.min(1, u), o: t < t3.sub ? 0 : ap(u) * (1 - lin(t, BS[4] - 0.05, BS[4] + 0.15)), anchor: "left" };
      }
      // B4-B8: other elements carry the idea; B9 the "gratis" tag
      if (t < BS[9]) return { o: 0 };
      if (t < BS[10]) { const u = spr(t, t9.free, 15, 0.55), o = eio(t, BS[10] - 0.2, BS[10] + 0.1); return { lab: "gratis", ic: "check", x: 700, y: 1420 + bob(t, 1, 6), s: 0.6 + 0.4 * Math.min(1, u), o: t < t9.free ? 0 : ap(u) * (1 - o), r: 4 }; }
      // CTA: dives into the button icon
      const u = spr(t, t10.pin, 13, 0.62), dv = eio(t, t10.pill - 0.05, t10.pill + 0.28);
      return { lab: "DM", ic: "send", x: L(L(1150, 820, Math.min(1, u)), 540 - CTAB.offsetWidth / 2 + 60, dv), y: L(L(700, 860, Math.min(1, u)), 1558, dv) - 120 * Math.sin(Math.PI * dv), s: L(0.9, 0.3, dv), o: ap(u) * (1 - lin(t, t10.pill + 0.2, t10.pill + 0.3)), r: 360 * dv };
    }
    let lastLab = null;
    function tp(t) {
      const p = tpPose(t);
      if (p.o > 0.002) {
        let lab = p.lab;
        if (lab === "sub") { const n = Math.max(0, Math.min(ID3.length, Math.floor((t - t3.sub) / t3.cps))); lab = ID3.slice(0, n) || " "; }
        const key = lab + "|" + p.ic;
        if (key !== lastLab) { TPT.textContent = lab; TPI.innerHTML = ico(p.ic, "#0a0d2c", 2.6); lastLab = key; }
      }
      const f = (tt) => { const q = tpPose(tt); const w = TP.offsetWidth, h = TP.offsetHeight; return { x: q.x - (q.anchor === "left" ? 0 : w / 2), y: q.y - h / 2, s: q.s, o: q.o, r: q.r }; };
      mb(TP, TPG, f, t);
    }
    [TPG[0], TPG[1], TP].forEach((e) => K.ui.insertBefore(e, K.$("grain")));

    const LOGO = K.$("brandlogo"), GR = K.$("grain");
    return function render(t) {
      t = Math.max(0, Math.min(D, t));
      particles(t); backdrop(t); headline(t);
      S(LOGO, { o: 1 }); S(GR, { x: 64 * ((t * 7.3) % 1), y: 40 * ((t * 5.1) % 1), o: 0.05 });
      hook(t); cicada(t); laptop(t); call(t); nobot(t); notes(t); mac(t); finale(t); tp(t);
    };
  }
  K.boot(BUILD, ["assets/img/cicada.png", "assets/logos3d/zoom.png", "assets/logos3d/googlemeet.png", "assets/logos3d/apple.png"]);
})();
