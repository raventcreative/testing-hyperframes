# R40 VO + mix check (final out/AIP_R40_NILAI.mp4, 89,9 s, 1080×1920, 30 fps, h264 + aac)
- VO = one untouched ElevenLabs take (assets/audio/vo.mp3, 88,27 s, Dakocan, eleven_v4, auto tags) at +0,3 s; no cuts, pads, splices
  or time-stretch. The picture follows the voice (beats = word times from the take's character alignment).
- Listen-check before build (whisper small + medium on the bare take 2): small 9 diffs, medium 5 diffs; no word misheard by BOTH except the
  proper name "Claude" → "Cloud" (accepted as in R20/R34/R36/R38). Small also heard "Haa," at 13,1 s = the audible sigh from the auto
  [sighs] tag on line 6 (expressive, not a word). Take 1 (95,2 s) was only rejected for length.
- whisper MEDIUM on the FINAL MP4 vs production/vo_lines.txt: 6 diffs — spelling only: "mati-matian"→"mati -matian", "sekadar"→"sekedar",
  "masing-masing"→"masing -masing", "Claude"→"cloud" (×2, proper name, pronounced correctly), plus the known whisper hallucination
  "Terima kasih telah menonton!" at 88,9 s on the music tail after the last word (probability 0,47; no speech there). No missing /
  extra / chopped words; first word "Udah" intact.
- SFX (tools/sfx.py, 187 events from vendor/r40.js ev()): whoosh-in when the mascot comes forward + soft pop when it leaves, whoosh per
  card, ticks per tile/month/receipt line, clicks + thuds on every snap, pings, typing, sparkles, riser + impact + click on the CTA.
  Fixed level, no sidechain; every hit ≥70 ms off word onsets (121 moved); SFX peak −8,8 dBFS vs VO peak ≈ −1 dBFS. Music bed
  (tools/music_bed.py) ducked under VO.
- Loudness (two-pass loudnorm, tools/remix_audio.sh): integrated **−14,3 LUFS**, LRA 2,1 LU, true peak −4,3 dBFS.
- Render: hyperframes 0.8.186 via the shared-lock script, 0 page errors; `check` 0 errors (13 warnings). Every second snapshotted and
  reviewed before render; 20 frames of the final MP4 reviewed.
