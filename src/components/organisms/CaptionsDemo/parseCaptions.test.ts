import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parseCaptions } from './parseCaptions';

// The first sentence of a file written by `npx remotion whisper transcribe`.
const WHISPER_JSON = readFileSync(
  path.join(__dirname, '__fixtures__/whisper-captions.json'),
  'utf8',
);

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

  it.each(['captions/my-recording.json', 'captions/MY-RECORDING.JSON?v=2'])(
    'parses Whisper captions from %s',
    (path) => {
      expect(parse(path, WHISPER_JSON)).toEqual([
        { text: 'Welcome', startMs: 340, endMs: 620 },
        { text: ' to', startMs: 620, endMs: 800 },
        { text: ' my', startMs: 800, endMs: 1200 },
        { text: ' video.', startMs: 1200, endMs: 1860 },
      ]);
    },
  );

  it('rejects the JSON that --raw writes', () => {
    expect(() => parseCaptions('captions/raw.json', '{"text":"Hello"}')).toThrow('without --raw');
  });
});
