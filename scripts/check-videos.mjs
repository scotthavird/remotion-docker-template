// Checks that ./out holds a good MP4 for every composition in src/index.tsx:
// H.264, with the composition's size, frame rate, frame count and duration.
// Runs inside the render image, which has the browser and Remotion's own ffprobe:
//
//   docker run --rm -v "$PWD/output:/usr/src/app/out" \
//     -v "$PWD/scripts/check-videos.mjs:/usr/src/app/check-videos.mjs:ro" \
//     <image> node check-videos.mjs
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { getCompositions } from '@remotion/renderer';
import { enableTailwind } from '@remotion/tailwind-v4';

const probe = (file) => {
  // -count_frames decodes the whole video, so a truncated file is caught too.
  const output = execFileSync(
    'npx',
    [
      'remotion', 'ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0',
      '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_read_frames:format=duration',
      '-of', 'json', file,
    ],
    { encoding: 'utf8' },
  );
  const { streams, format } = JSON.parse(output);
  if (!streams?.length) {
    throw new Error('no video stream');
  }
  const [frames, seconds] = streams[0].r_frame_rate.split('/').map(Number);
  return {
    codec: streams[0].codec_name,
    size: `${streams[0].width}x${streams[0].height}`,
    fps: frames / seconds,
    frames: Number(streams[0].nb_read_frames),
    duration: Number(format.duration),
  };
};

const serveUrl = await bundle({
  entryPoint: path.resolve('src/index.tsx'),
  webpackOverride: (config) => enableTailwind(config),
  publicDir: path.resolve('public'),
});
const compositions = await getCompositions(serveUrl, {
  chromiumOptions: { enableMultiProcessOnLinux: true },
});

let failed = compositions.length === 0;
for (const { id, width, height, fps, durationInFrames } of compositions) {
  const expected = {
    codec: 'h264',
    size: `${width}x${height}`,
    fps,
    frames: durationInFrames,
    duration: durationInFrames / fps,
  };
  try {
    const actual = probe(path.join('out', `${id}.mp4`));
    const problems = Object.keys(expected).filter((key) =>
      // The container may round the duration, or pad it for audio, by a few frames.
      key === 'duration'
        ? !(Math.abs(actual.duration - expected.duration) <= 0.1)
        : actual[key] !== expected[key],
    );
    if (problems.length > 0) {
      throw new Error(
        problems.map((key) => `${key} is ${actual[key]}, expected ${expected[key]}`).join('; '),
      );
    }
    console.log(`ok   ${id}: ${JSON.stringify(actual)}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${id}: ${error.message}`);
  }
}

process.exit(failed ? 1 : 0);
