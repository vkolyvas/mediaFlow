import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { TTS, speakWithServer } = await import('../lib/tts.mjs');

test('the resident model is asked for the voice of the video', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ww-tts-'));
  const raw = path.join(dir, 'line.wav');
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    calls.push({ url, body: options.body });
    return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
  };
  try {
    TTS.url = 'http://localhost:8977';
    await speakWithServer('Hello there.', raw, { lang: 'en', voice: 'anna' });
  } finally {
    globalThis.fetch = realFetch;
    TTS.url = '';
  }
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'http://localhost:8977/tts');
  assert.equal(calls[0].body.get('voice_url'), 'anna');
  assert.equal(calls[0].body.get('text'), 'Hello there.');
  assert.deepEqual([...fs.readFileSync(raw)], [1, 2, 3]);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the series has more than one voice', () => {
  assert.ok(TTS.en.voices.length >= 4, `${TTS.en.voices.length} voices`);
  assert.equal(new Set(TTS.en.voices).size, TTS.en.voices.length, 'no voice twice');
});
