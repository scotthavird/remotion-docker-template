import { parseSrt, parseVtt, type Caption } from '@remotion/captions';

/** Parses `.vtt` files as WebVTT and every other caption file as SRT. */
export const parseCaptions = (path: string, input: string): Caption[] => {
  const [pathname] = path.split('?');
  const parse = pathname.toLowerCase().endsWith('.vtt') ? parseVtt : parseSrt;
  return parse({ input }).captions;
};
