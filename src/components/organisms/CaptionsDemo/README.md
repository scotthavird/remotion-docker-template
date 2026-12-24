# CaptionsDemo

Vertical (1080×1920) composition that fetches a caption file from `public/`, parses it by extension (`.json` as Remotion captions, `.vtt` with `parseVtt()`, anything else with `parseSrt()`), groups tokens into TikTok-style pages with `createTikTokStyleCaptions()`, and renders each page through the `CaptionPage` molecule with per-word highlighting.

## Specs

- Resolution: 1080×1920 (vertical)
- FPS: 30
- Duration: 300 frames (10s)

## Props

```ts
{
  srtPath: string; // .srt, .vtt or .json path inside public/, default "captions/sample.srt"
}
```

## Customizing the captions

Drop your own file into `public/captions/` as `<your-file>.srt`, `<your-file>.vtt` or `<your-file>.json`, then either:

- Update the `defaultProps` for `CaptionsDemo` in `src/index.tsx`
- Or pass `SRT_PATH=captions/your-file.srt` to `node render.mjs`

The `.json` format is the `Caption[]` array that `npx remotion whisper transcribe` writes. See "Caption your own recording" in the [main README](../../../../README.md#caption-your-own-recording).

## Implementation notes

- Uses `useDelayRender()` to hold the render until the caption file fetch resolves — without this the renderer would skip the captions on first paint.
- `combineTokensWithinMilliseconds` is set to `1200ms`. Lower for word-by-word; higher for full sentences per page.
- See `.claude/skills/remotion/remotion-captions/import-srt-captions.md` and `display-captions.md` for the canonical patterns.
