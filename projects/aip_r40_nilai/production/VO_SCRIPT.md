# R40 · "Kejar nilai, bukan uang" — VO script (WHITE, CTA NILAI)

Reference: `projects/aip_remake_batch11/refs/ref1.mp4` (87.9 s, ID: chasing money vs. creating value, fishing/bait metaphor, then a
29 s affiliate plug for a third-party book). Target 84–90 s → final **89.9 s** (VO 88.27 s, ONE untouched ElevenLabs take, offset 0.3 s,
~1.3 s tail on the CTA).

## VO lines (`production/vo_lines.txt`, Dakocan, eleven_v4, auto tags) — take 2
1. Udah kerja mati-matian, tapi uangnya kayak lari terus?
2. Mungkin yang kamu kejar salah.
3. Orang nggak bayar karena kamu butuh uang.
4. Orang bayar karena hidupnya jadi lebih gampang.
5. Bayangin hidup orang itu kayak puzzle.
6. Ada satu kepingan yang hilang: waktunya habis, jualannya sepi, kerjaannya ribet.
7. Datang bawa kepingan yang pas, mereka bayar dengan senang hati.
8. Uang itu sekadar alat tukar. Yang mereka beli itu nilainya.
9. Makin pas kepingannya, makin besar nilainya.
10. Masalahnya, banyak yang bikin kepingan sesuai maunya sendiri.
11. Waktu jualan, yang pertama dihitung: aku untung berapa.
12. Padahal pembeli cuma peduli: masalahku beres nggak?
13. Di kantor juga sama. Nunggu naik gaji dulu, baru mau kasih lebih.
14. Yang bikin kamu dihargai justru kepingan tambahan yang kamu bawa.
15. Buktinya gampang. Lihat belanjaanmu minggu ini.
16. Kopi, ojek, kuota. Kamu bayar karena masing-masing beresin satu masalah.
17. Jadi, ganti pertanyaannya.
18. Masalah siapa yang bisa aku beresin? Dan gimana biar lebih banyak orang kebantu?
19. Nah, di sini AI bikin kamu gerak lebih cepat.
20. Satu, cari bentuk lubangnya. Minta Claude merangkum keluhan dari komentar, DM, dan review.
21. Dua, bikin kepingannya. Susun penawaran yang pas sama keluhan itu.
22. Tiga, jelasin pakai bahasa mereka sendiri.
23. AI nggak menjamin kamu kaya. Tapi kamu jadi lebih cepat nambah nilai.
24. Uangnya datang belakangan, sebagai balasan dari nilai yang kamu kasih.
25. Komen NILAI, aku kirim lembar kerja plus prompt Claude-nya lewat DM.
Takes: 1 = 95.2 s (too long for 84–90 s) → trimmed ~24 words; 2 = final (whisper small + medium: no word misheard by both except the
proper name "Claude" → "cloud", accepted as in R20/R34/R36/R38).

## ATM (Amati, Tiru, Modifikasi)
- Kept (universal idea): people pay for value — something that makes life easier / solves a problem; money is only the exchange;
  chase the value you add; two everyday examples (jualan: profit first vs. what the buyer needs; kerja: waiting for a raise vs. giving
  more); the reframing question. All phrased our own way — automated check: **no 4-word sequence** shared with the reference transcript.
- Changed: own hook ("kerja mati-matian, tapi uangnya kayak lari terus?"), own order (problem → idea → examples → proof → reframe → AI
  steps → CTA), **own metaphor: the puzzle piece** (people's lives are puzzles with one missing piece = their problem; your offer is the
  piece; it has to fit THEIR hole, not your wish) instead of the reference's fishing / bait / hooks.
- Added: a proof beat anyone can check on themselves (this week's receipt: coffee, ojek, data — each paid for because it solved one
  problem; no prices, no invented numbers); the Freddie / AIpreneur angle: AI as leverage to find customers' problems (Claude summarises
  complaints from comments/DM/reviews), build the offer, and explain it in the buyer's words — with an explicit "AI nggak menjamin kamu
  kaya" (no result promises).
- **Dropped**: the book plug (Brian Sher / "What Rich People Know…", "klik logo keranjang") — third-party affiliate product; the book is
  neither shown nor named.
- DM delivers exactly the CTA: `production/DM_NILAI.md` = worksheet "Cari Nilai yang Orang Mau Bayar" (10 questions + 6 Claude prompts).

## Staging (batch-10 client rule)
- Explaining beats → mascot FORWARD half-body (waist-up, cropped by the frame bottom), closed-form spring push-in + rise from the bottom-
  left corner, lip-synced, faint puzzle-piece outline turning behind it: hook (0–5.9 s), "maunya sendiri" (29.8–33.2), "ganti
  pertanyaannya" (55.1–57.1), "di sini AI" + 3D Claude logo (61.2–64.3), "nggak menjamin" + stamp (76.8–81.1), CTA (84.7 → end).
- Illustration beats → mascot fully hidden (shrinks back to the corner and sinks out; the example lands 0.24 s later; every example
  leaves before the mascot returns). No beat counter. No voxel world, no robot.

## Techniques used (skills)
- **throughline-explainer** — ONE through-line object of our own: the puzzle piece (= the value you bring). Coin runs away → flips into
  the piece → becomes the chat avatar → snaps into the missing hole of the buyer's "life puzzle" → lifted out as NILAI next to the coin
  (alat tukar) → fit meter → the wrong "maunya aku" piece bounces off the buyer's hole while ours fits ("beres") → the extra "inisiatif"
  piece for the team → mini pieces on the receipt → fills nine puzzles → orbits the Claude logo → the hole found from complaints → the
  offer card IS the piece → avatar of the plain-language message → pieces first, coins after → dives into the CTA pill's icon.
- **business-explainer-30s** structure stretched to 90 s: problem (hook) → what (value, puzzle) → examples (jualan, kantor) → proof
  (receipt) → 3 steps (cari lubang, bikin kepingan, jelasin) → name/CTA.
- **html-demo** — scripted View(t) windows: seller ↔ buyer chat with typing dots + "dibaca", the "Rencana jualan" notes window with a
  scripted cursor glide + click + typed lines + highlighter, the client's own claude.ai composer recording with a typed example prompt →
  thinking shimmer → complaint list, steps bar under the window.
- **product-launch-film** — shared-element transformations (coin → piece → avatar; complaint rows fly into the offer piece; the hole grows
  into the offer; the piece dives into the CTA pill), closed-form springs on every pop/settle, clip-path unfold of the chat window.
- **prompt-motion-techniques** (2–4 picks):
  - Slow assemble-then-reveal / process-fill: the life puzzle assembles tile by tile, then one tile drops out — inspired by
    https://prompt-motion.com/tdinh-me-815acb and https://prompt-motion.com/ror-fly-9950f1
  - Strikethrough that turns the old line into the new question ("Gimana dapat uang?" struck on "ganti") — inspired by
    https://prompt-motion.com/techhalla-90b8ec
  - Guide object carries every hand-off (never teleports) — inspired by https://prompt-motion.com/rossaxbt-94583b
- A different transition every beat: clip-path unfold, scroll-up, whip-left, tile assemble, tile drop-out, fly + snap + shockwave,
  lift-out exchange, coin whip-up, flip (rotateY), rise + rotateX fold, zoom-through, rotateX calendar flip, month roll, whip-up,
  print-from-slot, slot swallow, staggered grid fill, shrink-to-centre, lens orbit, window rise, shared-element grow, shrink-to-avatar,
  stamp, pill dive. 3-subframe ghosts + velocity blur on the fast piece/coin moves.
- SFX: whoosh-in when the mascot comes forward + soft pop when it leaves, whoosh per card, ticks per puzzle tile / month / receipt line,
  clicks + thuds on every snap, pings on "dibayar"/"beres"/"dihargai", typing on typed text, sparkles, riser + impact + click on the CTA.
