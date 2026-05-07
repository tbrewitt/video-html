# UI Forensics (Remotion)

Vertical 1080×1920 Remotion video (30fps, ~72s) in the style “UI / App / Website Forensics”.

## Install

```bash
cd /workspace
npm install
```

## Preview (Remotion Studio)

```bash
npm run dev
```

Open the studio and select:
- `UiForensics` (final video)
- `UiForensics_Lab` (dev composition for primitives)

## Render MP4 (H.264 + AAC)

```bash
npm run render
```

If your environment has no Chrome/Chromium installed, Remotion will download a Headless Shell on first render (requires internet).
If your environment is offline, install Chrome/Chromium and pass the executable:

```bash
npx remotion render UiForensics out/ui-forensics.mp4 --codec=h264 --audioCodec=aac --browser-executable="/absolute/path/to/chrome"
```

## Change topic / text / timing

- Content model: [cookie-banner-case.ts](file:///workspace/src/data/cookie-banner-case.ts)
  - `hook`, `sections`, `endThesis` = on-screen text
  - `timing` = scene windows in frames (uses `secondsToFrames`)
- Audio hooks: [audioConfig.ts](file:///workspace/src/config/audioConfig.ts)
  - Drop a voiceover file into `public/` (or any static path) and set `VOICEOVER_FILE`
  - Add click/woosh cues in `SFX_CUES` (frame-accurate)
- Scene implementations: [src/scenes/](file:///workspace/src/scenes)
  - Each scene is a single responsibility module and consumes the data model.
- Design tokens: [tokens.ts](file:///workspace/src/styles/tokens.ts), [global.css](file:///workspace/src/styles/global.css)
