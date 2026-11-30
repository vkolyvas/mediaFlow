/**
 * Greek narration with Pocket TTS.
 *
 * The model is the Greek fine-tune of Kyutai's Pocket TTS: 110M parameters,
 * CPU inference, and a voice file per speaker. The Greek question mark has to
 * survive into the text - the model was trained with it, and a plain "?" is
 * read as a pause.
 *
 * Each call loads the model, so a seven-scene short pays the load seven
 * times. That is fine at pilot volume; if it ever is not, `pocket-tts serve`
 * keeps the model resident and this module is the only thing that changes.
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';

const execFileAsync = promisify(execFile);

export const TTS = {
  bin: process.env.POCKET_TTS_BIN || 'pocket-tts',
  config: process.env.POCKET_TTS_CONFIG || 'hf://myned-ai/pocket-tts-greek/greek.yaml',
  /** One voice for every short. */
  voice: process.env.POCKET_TTS_VOICE || 'hf://myned-ai/pocket-tts-greek/voices/katerina.wav',
};

/** How long a line of audio is, in seconds. */
export async function durationOf(file) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=nw=1:nk=1',
    file,
  ]);
  const seconds = Number(String(stdout).trim());
  if (!Number.isFinite(seconds)) throw new Error(`Could not read the duration of ${file}`);
  return seconds;
}

/**
 * Speaks one line and writes it to a wav.
 *
 * The model pads its output with a moment of silence at the front and the end.
 * The video is cut to the voice, so that padding would leave every scene
 * waiting on nothing - the silence is trimmed off before the length is
 * measured.
 *
 * Returns the file and how long it is, because the video is cut to the voice:
 * a frame stays on screen for as long as it is being spoken.
 */
export async function speak(text, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const raw = `${outPath}.raw.wav`;
  await execFileAsync(
    TTS.bin,
    [
      'generate',
      '--config', TTS.config,
      '--voice', TTS.voice,
      '--text', text,
      '--output-path', raw,
    ],
    { maxBuffer: 1024 * 1024 * 8 },
  );
  if (!fs.existsSync(raw)) throw new Error(`Pocket TTS produced no audio for "${text}"`);
  await trimSilence(raw, outPath);
  fs.rmSync(raw, { force: true });
  return { path: outPath, seconds: await durationOf(outPath) };
}

/** Cuts the silence off the front and the back of a recording. */
export async function trimSilence(inPath, outPath) {
  const trim =
    'silenceremove=start_periods=1:start_duration=0.05:start_threshold=-50dB:detection=peak,' +
    'areverse,' +
    'silenceremove=start_periods=1:start_duration=0.05:start_threshold=-50dB:detection=peak,' +
    'areverse';
  await execFileAsync(
    process.env.FFMPEG_PATH || 'ffmpeg',
    ['-v', 'error', '-i', inPath, '-af', trim, '-y', outPath],
    { maxBuffer: 1024 * 1024 * 8 },
  );
  return outPath;
}

/** Speaks every line, in order, into one directory. */
export async function speakAll(lines, dir) {
  const spoken = [];
  for (const [index, line] of lines.entries()) {
    const file = path.join(dir, `line-${String(index + 1).padStart(2, '0')}.wav`);
    spoken.push({ ...(await speak(line, file)), text: line });
  }
  return spoken;
}
