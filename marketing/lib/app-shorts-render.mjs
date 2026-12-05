/**
 * Renders an app reel - the frames, the product demonstration and the video.
 *
 * A reel is a quiz that turns into a demonstration: the hook, the question
 * with its answers, the answer alone, the app doing the work, the call to
 * action, and the logo. The frames are drawn the same way as a vendor short
 * - the answers are lit buttons, not a list - and the demonstration is our
 * own interface, which is the one place our interface belongs on the feed.
 *
 * The logo sits on the last three seconds. It fades in over 1.1 seconds and
 * fades out over the last 1.1 of them, so the video ends softly instead of
 * stopping.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { PATHS } from './config.mjs';
import { pageShell, renderPng, escapeHtml } from './render.mjs';
import { SHORT_SIZE, shortCss } from './shorts-render.mjs';
import { COPY } from './app-copy.mjs';

const execFileAsync = promisify(execFile);

/** The logo holds the last three seconds, and it fades in and out of them. */
export const LOGO_SECONDS = 3;
export const LOGO_FADE = 1.1;

/** The shape of the reel, in seconds. The voice may make a section longer. */
export const SECTIONS = { hook: 5, quiz: 10, answer: 8, demo: 16, cta: 9 };

/** The recordings of the app, in the order a reel shows them. They are the
 *  mobile view - a reel is watched on a phone. */
export const DEMO_CLIPS_DIR = process.env.WW_APP_CLIPS || path.join(PATHS.assets, 'app-clips');

/** The logo, inlined so the page can render it from a file: URL. */
export function logoDataUrl(file) {
  if (!file || !fs.existsSync(file)) return null;
  const type = file.endsWith('.jpg') || file.endsWith('.jpeg') ? 'image/jpeg' : 'image/png';
  return `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
}

function appCss() {
  return `
.hook { display: flex; flex-direction: column; justify-content: center; height: 100%; text-align: center; }
.hook .tag { font-family: var(--sans); font-weight: 700; font-size: 34px; letter-spacing: 0.24em; text-transform: uppercase; color: #C9A962; margin-bottom: 40px; }
.hook h1 { font-family: var(--serif); font-weight: 600; font-size: 88px; line-height: 1.1; letter-spacing: -0.01em; }
.hook .glow { position: absolute; left: 50%; top: 50%; width: 760px; height: 760px; margin: -380px 0 0 -380px; border-radius: 50%; background: radial-gradient(circle, rgba(255,46,136,0.28) 0%, rgba(255,46,136,0) 70%); }
.answerbox { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; }
.answerbox .b { width: 200px; height: 200px; border-radius: 50%; background: var(--hue); color: #14121F; display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 120px; font-weight: 600; box-shadow: 0 0 70px var(--hue); margin-bottom: 56px; }
.answerbox .t { font-family: var(--sans); font-weight: 800; font-size: 86px; line-height: 1.08; letter-spacing: -0.02em; max-width: 880px; }
.ctabox { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; }
.ctabox h1 { font-family: var(--serif); font-weight: 600; font-size: 82px; line-height: 1.12; margin-bottom: 44px; }
.ctabox .go { font-family: var(--sans); font-weight: 800; font-size: 46px; color: #14121F; background: #C9A962; border-radius: 999px; padding: 26px 54px; box-shadow: 0 0 40px rgba(201,169,98,0.6); }
.ctabox .site { font-family: var(--sans); font-weight: 700; font-size: 40px; color: rgba(255,255,255,0.9); margin-top: 40px; }
.logocard { display: flex; align-items: center; justify-content: center; height: 100%; }
.logocard img { width: 900px; }
`;
}

/** The three answers of a question, as lit buttons. */
function buttonsHtml(options, labels) {
  return `<div class="buttons">${options
    .map((text, index) => {
      const hue = ['#FF2E88', '#00D9FF', '#7CFF4F', '#FFC53D'][index % 4];
      return `<div class="btn" style="--hue:${hue}">` +
        `<div class="b">${escapeHtml(labels[index])}</div>` +
        `<div class="t">${escapeHtml(text)}</div></div>`;
    })
    .join('')}</div>`;
}

/** The frame of one section of the reel. */
export function appFrameHtml(section, { size = SHORT_SIZE, logo = {}, copy = COPY.el } = {}) {
  const ww = '<span class="wwmark">WeddingWise<i>.gr</i></span>';
  const topbar = `<div class="topbar">${ww}<span></span></div>`;
  let content;

  if (section.kind === 'hook') {
    content = `
<div class="frame">
  <div class="glow"></div>
  <div class="hook">
    <div class="tag">${escapeHtml(copy.tag)}</div>
    <h1 data-fit>${escapeHtml(section.text)}</h1>
  </div>
</div>`;
  } else if (section.kind === 'quiz') {
    content = `
<div class="frame">
  ${topbar}
  <div class="kicker big">${escapeHtml(copy.kicker)}</div>
  <h1 class="qtext" data-fit>${escapeHtml(section.text)}</h1>
  ${buttonsHtml(section.options, copy.labels)}
</div>`;
  } else if (section.kind === 'answer') {
    content = `
<div class="frame">
  ${topbar}
  <div class="answerbox" style="--hue:#7CFF4F">
    <div class="b">${escapeHtml(section.label)}</div>
    <div class="t" data-fit>${escapeHtml(section.text)}</div>
  </div>
</div>`;
  } else if (section.kind === 'cta') {
    content = `
<div class="frame">
  ${topbar}
  <div class="ctabox">
    <h1 data-fit>${escapeHtml(section.text)}</h1>
    <div class="go">${escapeHtml(section.action)}</div>
    <div class="site">${escapeHtml(section.site)}</div>
  </div>
</div>`;
  } else {
    content = `
<div class="frame">
  <div class="logocard"><img src="${logo.ww || ''}" alt="WeddingWise"></div>
</div>`;
  }

  // The logo file is a dark mark on a white canvas, so the card it ends on is
  // white and the mark sits on it without a plate around it.
  const extraCss = `${shortCss()}${appCss()}${section.kind === 'logo' ? 'body { background: #FFFFFF; }' : ''}`;
  return pageShell({ size, gradient: false, body: content, extraCss });
}

/**
 * Draws the frames of a reel.
 *
 * The demonstration is not a frame - it is a recording of the app - so the
 * frames are the hook, the question, the answer, the call to action and the
 * logo, and each one lasts as long as its section.
 */
export async function renderAppFrames(topic, dir, { logo = {}, durations = [], copy = COPY.el } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const answer = topic.options[topic.answerIndex] || '';
  const sections = [
    { kind: 'hook', text: topic.hook },
    { kind: 'quiz', text: topic.question, options: topic.options },
    { kind: 'answer', text: answer, label: copy.labels[topic.answerIndex] },
    { kind: 'cta', text: copy.cta.text, action: copy.cta.action, site: copy.cta.site },
    { kind: 'logo' },
  ];
  const frames = [];
  for (const [index, section] of sections.entries()) {
    const file = path.join(dir, `frame-${String(index + 1).padStart(2, '0')}.png`);
    await renderPng(appFrameHtml(section, { logo, copy }), file, SHORT_SIZE);
    frames.push({ file, seconds: durations[index] || 0, index, kind: section.kind });
  }
  return frames;
}

/**
 * Lays the narration out on the timeline of the sections.
 *
 * Every line is padded with silence to the length of the section it belongs
 * to, so the voice and the picture say the same thing at the same moment.
 * The last length also covers the silent logo at the end.
 */
export async function assembleAppNarration(spoken, lengths, outPath) {
  const args = [];
  for (const clip of spoken) args.push('-i', clip.path);
  const filters = [];
  spoken.forEach((_, i) => {
    filters.push(`[${i}:a]apad,atrim=0:${lengths[i].toFixed(3)}[a${i}]`);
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
 * Cuts the frames, the demonstration and the narration into one MP4.
 *
 * The logo fades: in over 1.1 seconds, out over the last 1.1 of its three.
 */
export async function assembleAppVideo(sections, narrationPath, outPath) {
  const args = [];
  for (const section of sections) {
    if (section.kind === 'clip') {
      args.push('-ss', String(section.start || 0), '-t', section.seconds.toFixed(3), '-i', section.file);
    } else {
      args.push('-loop', '1', '-t', section.seconds.toFixed(3), '-i', section.file);
    }
  }
  const audioInput = sections.length;
  args.push('-i', narrationPath);

  const filters = [];
  sections.forEach((section, i) => {
    const fade =
      section.kind === 'logo'
        ? `,fade=t=in:st=0:d=${LOGO_FADE},fade=t=out:st=${(LOGO_SECONDS - LOGO_FADE).toFixed(2)}:d=${LOGO_FADE}`
        : '';
    filters.push(
      `[${i}:v]setpts=PTS-STARTPTS,fps=30,setsar=1${fade},format=yuv420p[v${i}]`,
    );
  });
  const chain = sections.map((_, i) => `[v${i}]`).join('');
  filters.push(`${chain}concat=n=${sections.length}:v=1:a=0[vout]`);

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
