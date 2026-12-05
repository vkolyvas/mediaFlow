#!/usr/bin/env node
/**
 * Makes an app reel - the quiz that turns into a demonstration.
 *
 * A reel asks a question a couple actually has, gives the answer, and then
 * shows the part of the app that does the work. The logo holds the last three
 * seconds. The clips are our own interface, which is the one place our
 * interface belongs on the feed.
 *
 *   node automation/make-app-shorts.mjs --list
 *   node automation/make-app-shorts.mjs --topic <id>
 *   node automation/make-app-shorts.mjs --all
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS } from '../lib/config.mjs';
import { APP_TOPICS } from '../lib/app-topics.mjs';
import { APP_TOPICS_EN } from '../lib/app-topics.en.mjs';
import { COPY, LANGS } from '../lib/app-copy.mjs';
import { speakAll, TTS } from '../lib/tts.mjs';
import {
  renderAppFrames,
  assembleAppNarration,
  assembleAppVideo,
  logoDataUrl,
  DEMO_CLIPS_DIR,
  SECTIONS,
  LOGO_SECONDS,
} from '../lib/app-shorts-render.mjs';
import { durationOf } from '../lib/shorts-render.mjs';

/** The logo: the brand mark that ends the reel. */
const LOGO_FILE = process.env.WW_LOGO || path.join(PATHS.root, '..', 'logo.png');

function parseArgs(argv) {
  const args = { list: false, all: false, topic: null, lang: 'el' };
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--list') args.list = true;
    else if (key === '--all') args.all = true;
    else if (key === '--topic') args.topic = argv[++i];
    else if (key === '--lang') args.lang = argv[++i];
  }
  return args;
}

/** The lines of the reel, in the order they are spoken. */
function linesFor(topic, copy) {
  // The voice reads the question and the answers, not the letters.
  const options = topic.options.join(', ');
  return [
    topic.hook,
    `${topic.question} ${options}.`,
    topic.answerLine,
    topic.demoLine,
    copy.line,
  ];
}

/**
 * The demonstration: the recordings of the app, cut to the length of the
 * section. The clips run into each other, so a reel that needs sixteen
 * seconds takes them from two screens. If they are not long enough, the last
 * screen stays on while the voice finishes.
 */
async function demoSections(topic, wanted) {
  const sections = [];
  let left = wanted;
  for (const name of topic.clips) {
    if (left <= 0.05) break;
    const file = path.join(DEMO_CLIPS_DIR, `${name}.mp4`);
    if (!fs.existsSync(file)) throw new Error(`No recording of the app at ${file}`);
    const seconds = Math.min(left, await durationOf(file));
    sections.push({ kind: 'clip', file, seconds });
    left -= seconds;
  }
  const last = sections[sections.length - 1];
  while (last && left > 0.05) {
    const seconds = Math.min(left, await durationOf(last.file));
    sections.push({ kind: 'clip', file: last.file, seconds });
    left -= seconds;
  }
  return sections;
}

async function makeReel(topic, copy, lang, voice) {
  const dir = path.join(PATHS.assets, lang === 'el' ? 'app-shorts' : `app-shorts-${lang}`, topic.id);
  console.log(`\n${topic.id}`);
  console.log(`  ${topic.question}`);
  if (voice) console.log(`  voice: ${voice}`);

  console.log('  speaking...');
  const spoken = await speakAll(linesFor(topic, copy), path.join(dir, 'audio'), { lang, voice });

  // A section lasts as long as its section, unless the voice needs longer.
  const grow = (target, line) => Math.max(target, (line?.seconds || 0) + 0.4);
  const demo = await demoSections(topic, grow(SECTIONS.demo, spoken[3]));

  console.log('  drawing the frames...');
  const logo = { ww: logoDataUrl(LOGO_FILE) };
  if (!logo.ww) console.log('    no logo file - the frames use the wordmark');
  const frames = await renderAppFrames(topic, path.join(dir, 'frames'), {
    logo,
    copy,
    durations: [
      grow(SECTIONS.hook, spoken[0]),
      grow(SECTIONS.quiz, spoken[1]),
      grow(SECTIONS.answer, spoken[2]),
      grow(SECTIONS.cta, spoken[4]),
      LOGO_SECONDS,
    ],
  });

  // The frames are the hook, the question, the answer, the call to action and
  // the logo; the demonstration goes between the answer and the call.
  const [hook, quiz, answer, cta, logoFrame] = frames;

  const sections = [hook, quiz, answer, ...demo, cta, logoFrame];

  console.log('  cutting the video...');
  const narration = await assembleAppNarration(
    spoken,
    [
      hook.seconds,
      quiz.seconds,
      answer.seconds,
      demo.reduce((sum, section) => sum + section.seconds, 0),
      cta.seconds + logoFrame.seconds,
    ],
    path.join(dir, 'narration.wav'),
  );
  const mp4 = path.join(dir, 'reel-9x16.mp4');
  await assembleAppVideo(sections, narration, mp4);
  fs.copyFileSync(hook.file, path.join(dir, 'cover.png'));
  fs.rmSync(path.join(dir, 'frames'), { recursive: true, force: true });

  fs.writeFileSync(path.join(dir, 'caption.txt'), `${topic.caption}\n`);

  const duration = await durationOf(mp4);
  console.log(`  done - ${duration.toFixed(1)}s, ${path.relative(PATHS.assets, mp4)}`);
  return { topic, mp4, duration };
}

async function main() {
  const args = parseArgs(process.argv);
  const lang = args.lang;
  if (!LANGS.includes(lang)) {
    console.log(`Unknown language "${lang}". Use one of: ${LANGS.join(', ')}.`);
    return;
  }
  const copy = COPY[lang];
  const topics = lang === 'en' ? APP_TOPICS_EN : APP_TOPICS;

  if (args.list) {
    for (const topic of topics) console.log(`  ${topic.id.padEnd(22)} ${topic.question}`);
    return;
  }

  const targets = args.all
    ? topics
    : args.topic
      ? topics.filter((topic) => topic.id === args.topic)
      : [];
  if (!targets.length) {
    console.log('Nothing to do. Use --list, --topic <id> or --all.');
    return;
  }
  if (!fs.existsSync(LOGO_FILE)) console.log(`No logo at ${LOGO_FILE} - the frames use the wordmark.`);

  for (const topic of targets) {
    // Every video of the series gets its own voice, so fifty reels do not read
    // as one machine. The voice follows the place of the topic in the series,
    // so a reel is the same whether it is made alone or with the rest.
    const voice =
      lang === 'en'
        ? TTS.en.voices[topics.indexOf(topic) % TTS.en.voices.length]
        : undefined;
    try {
      await makeReel(topic, copy, lang, voice);
    } catch (err) {
      console.error(`  FAILED: ${err.message}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
