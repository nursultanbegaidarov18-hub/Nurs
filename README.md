# АЛАШОРДА — ҰЛТТЫҚ МЕМЛЕКЕТТІЛІК ИДЕЯСЫ

Vertical (1080×1920, 30 fps) historical motion-graphics video built with Remotion.

```bash
npm install
npm run studio   # preview
npx remotion render src/index.ts Alashorda out/Alashorda_9x16.mp4 --codec=h264 --crf=16
```

## Timing
- Duration = `Math.ceil(audioDuration * 30)`, measured from `public/audio/voice.mp3` in `calculateMetadata`.
- `public/captions.json` – word timings: Whisper large-v3 (faster-whisper) word timestamps,
  with the recognised text corrected to proper Kazakh and re-aligned (`scripts/`).
- Every scene start and keyword animation is looked up from `captions.json` (`src/timeline.ts`).

## Optional assets (drop in and re-render)
| File | Used in |
|---|---|
| `public/images/three_figures.jpg/png` | Scenes 01, 05, 13 – archival photo of the three Alash figures |
| `public/images/petition.jpg/png` | Scene 03 – Karkaraly petition manuscript |
| `public/images/revolution.jpg/png` | Scene 06 – February Revolution photo |
| `public/images/emblem.png/svg` | Scene 14 – ВТШ Актобе emblem |
| `public/audio/music.mp3` | Licensed instrumental music (replaces the generated ambient pad) |

## Image provenance
- `kazak_newspaper_1913.jpg` – authentic scan («Қазақ», №7, 1913), labelled as original.
- `group_collage_a/b.png`, `newspaper_still_life.png` – AI-generated, labelled «Көркем реконструкция».
- `portrait_bokeikhan.png` – processed/stylised portrait, labelled «Өңделген портрет».
- `flag_kz.svg` – from the `flag-icons` npm package (MIT).
- Sound effects and the ambient pad are synthesised with ffmpeg (no third-party licences).
