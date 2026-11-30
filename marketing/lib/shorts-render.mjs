/**
 * Renders a vendor short - the frames and the video.
 *
 * A short is a 9:16 MP4 with a Greek voice over it: the question, the four
 * answers, the answer, and the vendor's card. The frames are the brand's own
 * graphics; there is no photography anywhere in the pipeline, so nothing of
 * the vendor's is republished.
 *
 * The video is cut to the voice. Every scene lasts as long as its narration
 * takes to say, plus a moment to read it, and the frames are cut together
 * with the narration laid out on the same timeline.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { BRAND } from './config.mjs';
import { pageShell, renderPng, escapeHtml } from './render.mjs';

const execFileAsync = promisify(execFile);

export const SHORT_SIZE = { width: 1080, height: 1920 };

/** How long a scene is at the very least, and how long it lingers after the voice stops. */
export const SCENE_TIMING = { min: 2.4, pad: 0.6 };

/**
 * The safe area. Instagram and YouTube cover the bottom of a 9:16 frame with
 * their own controls, so the words that matter stay clear of it.
 */
const SAFE = { top: 230, bottom: 280, side: 100 };

function shortCss(gradient) {
  const onDark = gradient ? 'rgba(255,255,255,0.92)' : BRAND.slate600;
  const badgeBg = gradient ? 'rgba(255,255,255,0.18)' : BRAND.rose;
  const badgeFg = gradient ? '#FFFFFF' : '#FFFFFF';
  return `
.frame { padding: ${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px; }
.serif { font-family: var(--serif); font-weight: 600; letter-spacing: 0; }
.badge {
  width: 200px; height: 200px; border-radius: 44px;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--serif); font-size: 120px; font-weight: 600; line-height: 1;
  background: ${badgeBg}; color: ${badgeFg};
  margin-bottom: 48px;
}
.caption {
  font-family: var(--sans); font-weight: 400;
  font-size: 38px; line-height: 1.32;
  color: ${onDark};
  overflow-wrap: anywhere;
}
.caption { margin-bottom: 22px; }
.kicker.big { font-size: ${Math.round(SHORT_SIZE.width * 0.042)}px; }
.headline.serif { font-size: ${Math.round(SHORT_SIZE.width * 0.092)}px; line-height: 1.1; }
.headline.option { font-size: ${Math.round(SHORT_SIZE.width * 0.086)}px; }
`;
}

/** The frame of one scene. */
export function sceneHtml(scene, { size = SHORT_SIZE, gradient = false, index = 0, total = 1 } = {}) {
  const kicker = scene.kicker ? `<div class="kicker big">${escapeHtml(scene.kicker)}</div>` : '';
  const badge = scene.badge ? `<div class="badge">${escapeHtml(scene.badge)}</div>` : '';
  const body = scene.body ? `<p class="body" data-fit>${escapeHtml(scene.body)}</p>` : '';
  const link = scene.link ? `<p class="link" data-fit>${escapeHtml(scene.link)}</p>` : '';
  const serif = scene.kind === 'question' || scene.kind === 'answer' ? ' serif' : '';
  const optionClass = scene.kind === 'option' ? ' option' : '';

  const content = `
<div class="frame">
  <div class="fit" style="justify-content:center">
    ${badge}${kicker}
    <h1 class="headline${serif}${optionClass}" data-fit>${escapeHtml(scene.headline)}</h1>
    ${body}${link}
  </div>
  <div class="caption" data-fit>${escapeHtml(scene.caption || '')}</div>
  <div class="foot"><span class="mark">WeddingWise</span><span class="counter">${index + 1} / ${total}</span></div>
</div>`;

  return pageShell({ size, gradient, body: content, extraCss: shortCss(gradient) });
}

/**
 * Renders the frames of a short and works out how long each one lasts.
 *
 * The length of a scene is the length of its narration plus a moment to read
 * it, never less than the minimum - a two-second answer is too quick to land.
 */
export async function renderFrames(scenes, spoken, dir, { gradient = false } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const frames = [];
  for (const [index, scene] of scenes.entries()) {
    const file = path.join(dir, `frame-${String(index + 1).padStart(2, '0')}.png`);
    const html = sceneHtml(scene, { gradient, index, total: scenes.length });
    await renderPng(html, file, SHORT_SIZE);
    const audio = spoken[index]?.seconds || 0;
    frames.push({ file, seconds: Math.max(SCENE_TIMING.min, audio + SCENE_TIMING.pad), index });
  }
  return frames;
}

/**
 * Lays the narration out on one timeline: each line padded with silence to
 * the length of its scene, so the voice and the picture say the same thing
 * at the same moment.
 */
export async function assembleNarration(spoken, frames, outPath) {
  const args = [];
  for (const clip of spoken) args.push('-i', clip.path);
  const filters = [];
  spoken.forEach((_, i) => {
    filters.push(`[${i}:a]apad,atrim=0:${frames[i].seconds.toFixed(3)}[a${i}]`);
  });
  const chain = spoken.map((_, i) => `[a${i}]`).join('');
  filters.push(`${chain}concat=n=${spoken.length}:v=0:a=1[aout]`);

  args.push(
    '-filter_complex', filters.join(';'),
    '-map', '[aout]',
    '-c:a', 'pcm_s16le',
    '-ar', '24000',
    '-y', outPath,
  );
  await execFileAsync(process.env.FFMPEG_PATH || 'ffmpeg', args, { maxBuffer: 1024 * 1024 * 16 });
  return outPath;
}

/**
 * Cuts the frames and the narration into one MP4.
 *
 * The frames are cut hard, one after the other - a quiz reads as a sequence
 * of slides, and a cross-fade would blur the letters of the answers.
 */
export async function assembleVideo(frames, narrationPath, outPath) {
  const args = [];
  for (const frame of frames) args.push('-loop', '1', '-t', frame.seconds.toFixed(3), '-i', frame.file);
  const audioInput = frames.length;
  args.push('-i', narrationPath);

  const filters = [];
  frames.forEach((_, i) => {
    filters.push(`[${i}:v]setpts=PTS-STARTPTS,fps=30,format=yuv420p[v${i}]`);
  });
  const chain = frames.map((_, i) => `[v${i}]`).join('');
  filters.push(`${chain}concat=n=${frames.length}:v=1:a=0[vout]`);

  args.push(
    '-filter_complex', filters.join(';'),
    '-map', '[vout]',
    '-map', `${audioInput}:a`,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '23',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-ar', '44100',
    '-movflags', '+faststart',
    '-shortest',
    '-y', outPath,
  );
  await execFileAsync(process.env.FFMPEG_PATH || 'ffmpeg', args, { maxBuffer: 1024 * 1024 * 16 });
  return outPath;
}

/** How long the finished video is, in seconds. */
export async function durationOf(file) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=nw=1:nk=1',
    file,
  ]);
  return Number(String(stdout).trim());
}
