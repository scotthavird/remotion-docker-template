import { parseCaptions } from './parseCaptions';

const SRT = `1
00:00:00,000 --> 00:00:01,200
Hello world

2
00:00:01,200 --> 00:00:02,400
Second cue
`;

// No cue numbers and no hours, which parseSrt() can't read.
const VTT = `WEBVTT

00:00.000 --> 00:01.200
Hello world

00:01.200 --> 00:02.400
Second cue
`;

const EXPECTED = [
  { text: 'Hello world', startMs: 0, endMs: 1200 },
  { text: 'Second cue', startMs: 1200, endMs: 2400 },
];

const parse = (path: string, input: string) =>
  parseCaptions(path, input).map(({ text, startMs, endMs }) => ({ text, startMs, endMs }));

describe('parseCaptions', () => {
  it.each([
    ['captions/sample.srt', SRT],
    ['captions/sample.vtt', VTT],
    ['captions/SAMPLE.VTT', VTT],
    ['captions/sample.vtt?v=2', VTT],
    ['captions/sample.srt?from=old.vtt', SRT],
    ['captions/sample', SRT],
  ])('parses %s', (path, input) => {
    expect(parse(path, input)).toEqual(EXPECTED);
  });
});
