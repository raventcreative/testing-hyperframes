# AI PRENEUR · R40 "kejar nilai, bukan uang" — build brief (2026-11-30)

Client: "remake ini ya pakai background warna putih … skill-nya kamu terapin … jangan dunia voxel".
Folder `projects/aip_r40_nilai/` · theme **WHITE** · reference `projects/aip_remake_batch11/refs/ref1.mp4` (87.9 s, Indonesian,
720×1280), transcript `refs/ref1.txt`, contact sheet `refs/ref1_sheet.jpg` · target **84–90 s** · CTA keyword **NILAI**.

## Format = batch 10 exactly
Follow `projects/aip_remake_batch10/BRIEF.md` (and what it points to: batch 9/8 briefs, CLAUDE.md, aipreneur-reels-studio skill +
references/client_rules.md, html-demo, product-launch-film, prompt-motion-techniques, throughline-explainer, business-explainer-30s):
- 2D motion graphic on the WHITE brand plate only, NO voxel world, no robot, NO beat counter.
- Explaining beats → the client's 3D mascot comes forward half-body (waist-up, cropped by the frame bottom), lip-synced, under the
  spoken headline (word-for-word VO, one emphasised word italic + accent #294b77 / gradient #0a0d2c→#294b77).
- Example / illustration beats → mascot fully hidden; the illustration fills the frame.
- Skills to APPLY and name in VO_SCRIPT.md: one through-line object (throughline-explainer) that transforms beat to beat and
  ends as the CTA; shared-element transitions + closed-form springs (product-launch-film); scripted UI windows where a UI is
  shown (html-demo); problem → idea → example → proof → CTA structure (business-explainer-30s); 2–4 techniques from
  prompt-motion-techniques. A different transition every beat, motion blur on fast moves, rich SFX.
Base kit: `projects/aip_r38_wifisensing/` (white, half-body staging already built) — copy; never copy out/ or assets/rec/.

## Content (ATM: own hook, own order, own metaphors; ≤3 consecutive words of the reference; Indonesian, "kamu")
- Core idea (universal): people pay for value — something that helps, makes easier, or solves a problem — money is the
  exchange; chase the value you add, not the money; ask "masalah apa yang bisa aku bantu selesaikan, dan gimana biar makin
  banyak orang terbantu?". Keep the two everyday examples (jualan: mikirin untung dulu vs kebutuhan pembeli; kerja: nunggu naik
  gaji vs apa yang bisa dikasih lebih) but phrase them our way.
- **Use our OWN metaphor** — NOT fishing/bait/hooks (the reference's). e.g. a key that fits a lock, a bridge across a gap, a
  plug into a socket, a puzzle piece that completes someone's picture — pick one and make it the through-line object.
- **Freddie / AIpreneur angle** (practitioner, business owner): AI as leverage to create MORE value faster — find customers'
  problems (riset komentar/DM/review), build the solution, explain it clearly — without promising results. No invented numbers.
- **Drop the book plug** (Brian Sher / "What Rich People Know…", "klik logo keranjang") — it is a third-party affiliate product,
  not ours. Do not show or name the book.
- DM_NILAI.md must deliver exactly what the CTA promises, e.g. a worksheet "Cari Nilai yang Orang Mau Bayar": 10 questions to find
  customer problems + ready-to-paste Claude prompts to research problems from comments/reviews and turn them into an offer.
- Cover (cover-topik, white theme): mascot + ONE topic object in 3D above the head (the through-line object, unbranded — no
  logo needed for a mindset topic). No "GRATIS" unless the DM delivers exactly that.

## VO / QA / render / deliver — exactly as batch 8–10
ElevenLabs `tools/el_tts_ts.py` (Dakocan, eleven_v4), ONE untouched take (reword + regenerate the whole take when whisper small
AND medium mishear), whisper-medium diff on the FINAL mp4, −14 LUFS two-pass, rich SFX (≈8–10 dB under VO peaks, none on word
onsets, no sidechain on SFX; whoosh-in when the mascot comes forward, pop-out when it leaves). `npx --yes hyperframes@0.8.186
check .` 0 errors; snapshot every second and look at every frame. Shared-lock render script (batch-8 command; skips under
2200 MB free — disk ~2.5 GB: keep footprint small, hard-link big assets, delete your own out/video.mp4 after the final remix).
`.gitignore` must contain `out/` and `assets/rec/`. Deliver `out/AIP_R40_NILAI.mp4`, covers 1080×1920 + HD, DM_NILAI.md,
CAPTION.md (#aipreneur #skoolcommunity #aimarketing), VO_SCRIPT.md, VO_CHECK.md, asset_credits.json. Do NOT commit/push.
