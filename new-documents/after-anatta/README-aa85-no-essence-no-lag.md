# AA85: No Essence, No Lag

The video for the owner's article *No Essence, No Lag: Radical Plasticity, Boundless Openness, and Mipham’s Union of
Appearance and Emptiness* (PDF, 17 pages, given on 2026-12-24: "Do a video for the above pdf"). The article is **not a
site page** (EBooks `Bonus Articles/no-essence-no-lag/`), so there is no video box and no server task note yet.

- Script: `aa85-no-essence-no-lag-script.md`, 2,132 words. **Built straight from the PDF at the owner's request; the
  script has not had the usual line-by-line approval.** Mipham and Tsongkhapa are paraphrased, not quoted at length.
- Narration: `aa85-no-essence-no-lag-narration.txt`, voice **Emma** (`en-US-EmmaMultilingualNeural`, the default since
  2026-12-24). No new pronunciations (Mipham, Nyingma, Tsongkhapa, svabhāva were already in the maps).
- Drawings: `tools/explainer/src/chapters/AA85.tsx` (copy: `aa85-no-essence-no-lag-scenes.tsx`), the first chapter in
  `style: cinema`. 43 scenes: the six appearances drawn as themselves (sound, scenery, fragrance, ice, fire, thought);
  a ground, a clay, a fixed "me", a knower and a ceiling on emptiness drawn only to be struck; river, candle flame,
  Tsongkhapa's reversal, the tug-of-war, the fading focus on "luminous", Mipham side by side. No image plates (none
  exist yet), so every picture is drawn in code. Subtitles `aa85-no-essence-no-lag.srt` (250 cues).
- YouTube texts: `youtube-after-anatta-aa85.md`.
- **On YouTube, 27 Dec 2026:** [`gKnPwdN7mo0`](https://youtu.be/gKnPwdN7mo0) (Unlisted, 15:30, the rebuilt video). It is a 720p upload (1280×720, 23,427,096 bytes), the owner's choice ("Keep the 720p upload", 2026-12-27); the 1080p file (163,297,809 bytes) stays in Drive *Large Video*. In playlists *Post Anatta Insights* and *Bonus Articles* (added by the owner). Texts from `youtube-after-anatta-aa85.md` entry 1 applied by the server on 27 Dec 2026. Not on the site until thusness-website `TASK-no-essence-no-lag.md` (31 Dec 2026).
- Built 2026-12-24 on the owner's Windows desktop (not a cloud session): `aa85-no-essence-no-lag.mp4`, **13:51**
  (831.0 s), **147463174 bytes**, 1080p, 24 fps, -16.2 LUFS. Given to the owner to upload (Unlisted).
- Speed note: one Remotion render used only about 40% of the 12 cores (about 6–7 frames a second). Four parallel
  renders of frame ranges (`--frames`, `--muted`, 4 workers each), joined with `ffmpeg -f concat -c:v copy` and the
  cinema mix, took 33 minutes instead of about 50. The cinema audio mix (`aevalsrc` ambient bed) is single-core and
  takes about 7 minutes for a 14-minute video.
- Fault found by the owner on the first build: two voices at the start. In `build_cinema_mix` the delay sat after
  `loudnorm` (with `apad` + `atrim`), where ffmpeg 9.1 loses it, so the title and the narration both started at 0 and
  the narration ran 12.6 s ahead of the pictures. Fixed in `tools/build.py` (delay first); audio rebuilt and re-attached,
  pictures not re-rendered. Any other `style: cinema` or ambient video built before this fix has the same fault.
- **Rebuilt 2026-12-24, late evening (owner: "Add the meditation section to the video"; "Use Unobstructed Plasticity and
  Mipham's Union of Appearances and Emptiness").** New title *No Essence, No Lag: Unobstructed Plasticity and Mipham’s
  Union of Appearance and Emptiness* ("Appearance" kept singular, as in the article). New act after "dropping even
  luminous": *Unobstructed plasticity and non-meditation* (scenes S44 to S47), and a fifth *Try it* step. Now 2,391
  words, **15:30** (929.8 s), **163297809 bytes**, 283 subtitle cues. This replaces the 13:51 build; the owner's first
  YouTube upload (`PfIeBa14QBU`, a 720p copy of the 13:51 build) is out of date.
