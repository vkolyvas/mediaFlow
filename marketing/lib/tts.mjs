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
  /** English: the same package's shipped English model, with a built-in voice. */
  en: {
    language: process.env.POCKET_TTS_LANGUAGE_EN || 'english',
    voice: process.env.POCKET_TTS_VOICE_EN || 'alba',
  },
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
export async function speak(text, outPath, { lang = 'el' } = {}) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const raw = `${outPath}.raw.wav`;
  // English is the shipped model of the same package, chosen with a flag
  // instead of a config file - the Greek one is a fine-tune with its own yaml.
  const args =
    lang === 'en'
      ? ['generate', '--language', TTS.en.language, '--voice', TTS.en.voice]
      : ['generate', '--config', TTS.config, '--voice', TTS.voice];
  try {
    await execFileAsync(
      TTS.bin,
      [...args, '--text', text, '--output-path', raw],
      { maxBuffer: 1024 * 1024 * 8 },
    );
  } catch (err) {
    // The model sometimes aborts while shutting down ("terminate called
    // without an active exception") after it has already written the audio.
    // The file is the thing that matters, not the exit code.
    if (!fs.existsSync(raw)) throw err;
  }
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

/**
 * Speaks every line, in order, into one directory.
 *
 * A line that has already been spoken with the same words is kept: the model
 * is loaded on every call, and a re-render of the same reel should not pay for
 * the voice again. The words are written next to the recording, so a line that
 * changed is spoken again.
 */
export async function speakAll(lines, dir, { lang = 'el' } = {}) {
  const spoken = [];
  for (const [index, line] of lines.entries()) {
    const file = path.join(dir, `line-${String(index + 1).padStart(2, '0')}.wav`);
    const said = `${file}.txt`;
    if (fs.existsSync(file) && fs.existsSync(said) && fs.readFileSync(said, 'utf8') === line) {
      spoken.push({ path: file, seconds: await durationOf(file), text: line });
      continue;
    }
    spoken.push({ ...(await speak(line, file, { lang })), text: line });
    fs.writeFileSync(said, line);
  }
  return spoken;
}
