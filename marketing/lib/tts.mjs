/**
 * Greek narration with Pocket TTS.
 *
 * The model is the Greek fine-tune of Kyutai's Pocket TTS: 110M parameters,
 * CPU inference, and a voice file per speaker. The Greek question mark has to
 * survive into the text - the model was trained with it, and a plain "?" is
 * read as a pause.
 *
 * Each call loads the model, so a seven-scene short pays the load seven
 * times. That is fine at pilot volume; for a series, `pocket-tts serve` keeps
 * the model resident and `POCKET_TTS_URL` points this module at it.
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
    /**
     * The voices the English series uses. One voice for fifty videos reads as
     * one machine, so every video gets its own - the built-in voices of the
     * model, which the server loads from their own prompt.
     */
    voices: (process.env.POCKET_TTS_VOICES_EN ||
      'alba,anna,mary,jane,eve,jean,paul,michael').split(','),
  },
  /**
   * A resident model. `pocket-tts serve --language english --default-voice alba`
   * keeps the model in memory, and the CLI then costs only the time of the
   * sentence instead of a model load per line. The server holds one language,
   * so it has to be the one the caller wants.
   */
  url: process.env.POCKET_TTS_URL || '',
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
export async function speak(text, outPath, { lang = 'el', voice } = {}) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const raw = `${outPath}.raw.wav`;
  const name = voice || (lang === 'en' ? TTS.en.voice : TTS.voice);
  if (TTS.url) {
    await speakWithServer(text, raw, { lang, voice: name });
  } else {
    // English is the shipped model of the same package, chosen with a flag
    // instead of a config file - the Greek one is a fine-tune with its own yaml.
    const args =
      lang === 'en'
        ? ['generate', '--language', TTS.en.language, '--voice', name]
        : ['generate', '--config', TTS.config, '--voice', name];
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
  }
  if (!fs.existsSync(raw)) throw new Error(`Pocket TTS produced no audio for "${text}"`);
  await trimSilence(raw, outPath);
  fs.rmSync(raw, { force: true });
  return { path: outPath, seconds: await durationOf(outPath) };
}

/** Speaks through a resident `pocket-tts serve`, which answers with the wav. */
export async function speakWithServer(text, raw, { lang, voice }) {
  const form = new FormData();
  form.set('text', text);
  form.set('voice_url', voice || (lang === 'en' ? TTS.en.voice : TTS.voice));
  const response = await fetch(`${TTS.url}/tts`, { method: 'POST', body: form });
  if (!response.ok) throw new Error(`Pocket TTS server answered ${response.status}`);
  fs.writeFileSync(raw, Buffer.from(await response.arrayBuffer()));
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
 * A line that has already been spoken with the same words and the same voice
 * is kept: the model is loaded on every call, and a re-render of the same reel
 * should not pay for the voice again. What was said is written next to the
 * recording, so a line that changed - or a video that gets another voice - is
 * spoken again.
 */
export async function speakAll(lines, dir, { lang = 'el', voice } = {}) {
  const spoken = [];
  for (const [index, line] of lines.entries()) {
    const file = path.join(dir, `line-${String(index + 1).padStart(2, '0')}.wav`);
    const said = `${file}.txt`;
    const key = JSON.stringify({ voice: voice || '', text: line });
    if (fs.existsSync(file) && fs.existsSync(said) && fs.readFileSync(said, 'utf8') === key) {
      spoken.push({ path: file, seconds: await durationOf(file), text: line });
      continue;
    }
    spoken.push({ ...(await speak(line, file, { lang, voice })), text: line });
    fs.writeFileSync(said, key);
  }
  return spoken;
}
