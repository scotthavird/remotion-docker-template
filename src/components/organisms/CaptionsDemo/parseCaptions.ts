import { parseSrt, parseVtt, type Caption } from '@remotion/captions';

/** Reads the `Caption[]` JSON that `npx remotion whisper transcribe` writes. */
const parseCaptionJson = (input: string): Caption[] => {
  const captions: unknown = JSON.parse(input);
  if (!Array.isArray(captions)) {
    throw new Error(
      'Expected a JSON array of captions. Run `npx remotion whisper transcribe` without --raw.',
    );
  }
  return captions as Caption[];
};

/**
 * Parses `.json` files as Remotion captions, `.vtt` files as WebVTT and every
 * other caption file as SRT.
 */
export const parseCaptions = (path: string, input: string): Caption[] => {
  const pathname = path.split('?')[0].toLowerCase();
  if (pathname.endsWith('.json')) {
    return parseCaptionJson(input);
  }
  const parse = pathname.endsWith('.vtt') ? parseVtt : parseSrt;
  return parse({ input }).captions;
};
