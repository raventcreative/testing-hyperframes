# VO + mix check (final out/AIP_R42_KONEKSI.mp4, 1080x1920, 30 fps, h264 + aac)
- VO = one untouched ElevenLabs take (Dakocan, eleven_v4, stability 0.41, [playful] [excited]) at +0.3 s; no cuts, pads or splices.
- whisper small + medium on the bare take, then whisper MEDIUM on the final MP4 vs production/vo_lines.txt: only proper-name / spelling
  diffs (Claude→"Cloud", buyer→"Bayer", lima→"5", juru bahasa→"jurubahasa", satu-satu→"satu -satu"); no missing / extra / chopped words.
- SFX from vendor/reel.js ev() (tools/sfx.py): whoosh-in when the mascot comes forward, pop when it leaves, whoosh per card, pops/clicks/typing/pings,
  riser + impact + click on the CTA; fixed level, hits moved off word onsets. Synthesised music bed ducked under the VO.
- Loudness: two-pass loudnorm, integrated ≈ -14.4 LUFS. hyperframes 0.8.186 check: passed. Every second snapshotted and reviewed; 12 frames of the final MP4 reviewed.
