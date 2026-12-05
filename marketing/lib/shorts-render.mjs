/**
 * Renders a vendor short - the frames and the video.
 *
 * A short is a 9:16 MP4 with a Greek voice over it: three questions, each
 * with its four answers on one screen, then the answer, then the vendor's
 * card. It is drawn as a quiz game - the answers are lit buttons, not a list -
 * and the only picture in it is the vendor's own logo, which they uploaded.
 *
 * The video is cut to the voice. Every scene lasts as long as its narration
 * takes to say, plus a moment to read it, and the frames are cut together
 * with the narration laid out on the same timeline.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { PATHS } from './config.mjs';
import { pageShell, renderPng, escapeHtml } from './render.mjs';

const execFileAsync = promisify(execFile);

export const SHORT_SIZE = { width: 1080, height: 1920 };

/** How long a scene is at the very least, and how long it lingers after the voice stops. */
export const SCENE_TIMING = { min: 2.4, pad: 0.6 };

/**
 * The safe area. Instagram and YouTube cover the bottom of a 9:16 frame with
 * their own controls, so the words that matter stay clear of it.
 */
const SAFE = { top: 110, bottom: 300, side: 78 };

/**
 * The four answers are lit in four colours, so the screen reads as a game
 * board instead of a list of text.
 */
const NEON = ['#FF2E88', '#00D9FF', '#7CFF4F', '#FFC53D'];

/**
 * The WeddingWise logo, if the brand folder has one. Until it does, the
 * wordmark stands in for it.
 */
export function weddingWiseLogo() {
  const file = path.join(PATHS.brand, 'weddingwise-logo.png');
  if (!fs.existsSync(file)) return null;
  return `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;
}

/**
 * The vendor's own logo, inlined. It is the one picture a short carries: the
 * image the vendor uploaded to their profile, so it is theirs to publish.
 */
export async function vendorLogo(url) {
  if (!url) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const type = res.headers.get('content-type') || 'image/jpeg';
    return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString('base64')}`;
  } catch {
    return null;
  }
}

export function shortCss() {
  return `
body {
  background: linear-gradient(165deg, #2A1250 0%, #3E1D6B 42%, #0A1020 100%);
  color: #FFFFFF;
}
.frame { padding: ${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px; position: relative; }
.topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 54px; }
.topbar img { height: 104px; }
.topbar .vlogo { height: 104px; width: 104px; border-radius: 26px; object-fit: cover; border: 3px solid rgba(255,255,255,0.4); }
.wwmark { font-family: var(--sans); font-weight: 800; font-size: 42px; letter-spacing: -0.01em; }
.wwmark i { color: #FF2E88; font-style: normal; }
.qnum { font-family: var(--sans); font-weight: 700; font-size: 32px; letter-spacing: 0.16em; text-transform: uppercase; color: #C9A962; text-align: center; margin-bottom: 20px; }
.qtext { font-family: var(--sans); font-weight: 800; font-size: 78px; line-height: 1.06; text-align: center; letter-spacing: -0.02em; }
.kicker.big { font-family: var(--sans); font-weight: 700; font-size: 32px; letter-spacing: 0.16em; text-transform: uppercase; color: #C9A962; text-align: center; margin-bottom: 20px; }
.buttons { display: flex; flex-direction: column; gap: 24px; margin-top: 56px; }
.btn { display: flex; align-items: center; gap: 26px; padding: 24px 32px; border-radius: 34px; background: rgba(255,255,255,0.06); border: 3px solid var(--hue); box-shadow: 0 0 30px var(--hue); }
.btn .b { flex: 0 0 auto; width: 80px; height: 80px; border-radius: 50%; background: var(--hue); box-shadow: 0 0 24px var(--hue); display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 46px; font-weight: 600; }
.btn .t { font-family: var(--sans); font-weight: 700; font-size: 46px; line-height: 1.12; }
.btn.dim { opacity: 0.34; box-shadow: none; border-color: rgba(255,255,255,0.3); }
.btn.dim .b { background: rgba(255,255,255,0.3); box-shadow: none; }
.btn.hit { background: var(--hue); }
.btn.hit .b { background: #FFFFFF; color: #14121F; box-shadow: 0 0 24px #FFFFFF; }
.expl { margin-top: 44px; font-family: var(--sans); font-weight: 500; font-size: 42px; line-height: 1.3; text-align: center; color: rgba(255,255,255,0.94); }
.vcard { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; height: 100%; }
.vcard img.vbig { width: 320px; height: 320px; border-radius: 80px; object-fit: cover; border: 5px solid #FF2E88; box-shadow: 0 0 60px rgba(255,46,136,0.65); margin-bottom: 54px; }
.vcard .vinitial { width: 320px; height: 320px; border-radius: 80px; background: #FF2E88; box-shadow: 0 0 60px rgba(255,46,136,0.65); margin-bottom: 54px; display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 160px; font-weight: 600; }
.vcard .vname { font-family: var(--serif); font-weight: 600; font-size: 92px; line-height: 1.05; }
.vcard .vrole { font-family: var(--sans); font-weight: 700; font-size: 38px; letter-spacing: 0.1em; text-transform: uppercase; color: #C9A962; margin-top: 20px; }
.vcard .vdesc { font-family: var(--sans); font-weight: 400; font-size: 40px; line-height: 1.32; color: rgba(255,255,255,0.9); margin-top: 34px; max-width: 840px; }
.vcard .vlink { font-family: var(--sans); font-weight: 700; font-size: 38px; color: #FF2E88; margin-top: 40px; }
.caption { position: absolute; left: ${SAFE.side}px; right: ${SAFE.side}px; bottom: ${SAFE.bottom - 40}px; text-align: center; font-family: var(--sans); font-weight: 400; font-size: 36px; line-height: 1.3; background: rgba(0,0,0,0.42); padding: 16px 24px; border-radius: 20px; }
`;
}

/** The four answers of a question, as lit buttons. */
function buttonsHtml(options, { reveal = false } = {}) {
  if (!Array.isArray(options)) return '';
  return `<div class="buttons">${options
    .map((option, index) => {
      const hue = NEON[index % NEON.length];
      const cls = reveal ? (option.correct ? ' hit' : ' dim') : '';
      return `<div class="btn${cls}" style="--hue:${hue}">` +
        `<div class="b">${escapeHtml(option.label)}</div>` +
        `<div class="t">${escapeHtml(option.text)}</div></div>`;
    })
    .join('')}</div>`;
}

/** The frame of one scene. */
export function sceneHtml(scene, { size = SHORT_SIZE, index = 0, total = 1, logo = {} } = {}) {
  const ww = logo.ww
    ? `<img src="${logo.ww}" alt="WeddingWise">`
    : '<span class="wwmark">WeddingWise<i>.gr</i></span>';
  const vendorLogoHtml = logo.vendor ? `<img class="vlogo" src="${logo.vendor}" alt="">` : '';
  const qnum = scene.round ? `<div class="qnum">Ερώτηση ${scene.round} από ${scene.rounds}</div>` : '';

  let content;
  if (scene.kind === 'vendor') {
    const picture = logo.vendor
      ? `<img class="vbig" src="${logo.vendor}" alt="">`
      : `<div class="vinitial">${escapeHtml((scene.headline || '?').trim().charAt(0).toUpperCase())}</div>`;
    content = `
<div class="frame">
  <div class="vcard">
    ${picture}
    <div class="vname">${escapeHtml(scene.headline)}</div>
    <div class="vrole">${escapeHtml(scene.body || '')}</div>
    ${scene.description ? `<div class="vdesc" data-fit>${escapeHtml(scene.description)}</div>` : ''}
    <div class="vlink" data-fit>${escapeHtml(scene.link || '')}</div>
  </div>
  <div class="caption" data-fit>${escapeHtml(scene.caption || '')}</div>
</div>`;
  } else {
    const reveal = scene.kind === 'answer';
    // The answer is the lit button, so it is not printed twice.
    const question = reveal ? '' : `<h1 class="qtext" data-fit>${escapeHtml(scene.headline)}</h1>`;
    content = `
<div class="frame">
  <div class="topbar">${ww}${vendorLogoHtml}</div>
  ${qnum}
  ${question}
  ${buttonsHtml(scene.options, { reveal })}
  ${scene.body ? `<p class="expl" data-fit>${escapeHtml(scene.body)}</p>` : ''}
  <div class="caption" data-fit>${escapeHtml(scene.caption || '')}</div>
</div>`;
  }

  return pageShell({ size, gradient: false, body: content, extraCss: shortCss() });
}

/**
 * Renders the frames of a short and works out how long each one lasts.
 *
 * The length of a scene is the length of its narration plus a moment to read
 * it, never less than the minimum - a two-second answer is too quick to land.
 */
export async function renderFrames(scenes, spoken, dir, { logo = {} } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const frames = [];
  for (const [index, scene] of scenes.entries()) {
    const file = path.join(dir, `frame-${String(index + 1).padStart(2, '0')}.png`);
    const html = sceneHtml(scene, { index, total: scenes.length, logo });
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
