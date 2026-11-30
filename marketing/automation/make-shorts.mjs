#!/usr/bin/env node
/**
 * Makes a vendor short - the "WeddingWise - 4 Choices" quiz.
 *
 * The pipeline is: the vendor's public profile -> one Greek question with
 * four answers -> a spoken version of each -> a 9:16 video with the voice
 * over it. The video lands in RENDERED and waits for the vendor to approve
 * it, because the answer in it is their recommendation and not ours to make.
 *
 *   node automation/make-shorts.mjs --candidates
 *   node automation/make-shorts.mjs --vendor <slug>
 *   node automation/make-shorts.mjs --limit 3
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, env } from '../lib/config.mjs';
import { insertShort, closeDb } from '../lib/db.mjs';
import {
  generateQuiz,
  validateQuiz,
  buildScenes,
  roleLabel,
  SHORT_STATES,
  OPTION_LABELS,
  CTA,
} from '../lib/shorts.mjs';
import { speakAll } from '../lib/tts.mjs';
import { renderFrames, assembleNarration, assembleVideo, durationOf } from '../lib/shorts-render.mjs';
import { usesGradient } from '../lib/render.mjs';
import * as api from '../lib/ww-api.mjs';

function parseArgs(argv) {
  const args = { candidates: false, vendor: null, limit: 0 };
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--candidates') args.candidates = true;
    else if (key === '--vendor') args.vendor = argv[++i];
    else if (key === '--limit') args.limit = Number(argv[++i]);
  }
  return args;
}

/**
 * The vendors a short can be made for.
 *
 * Only claimed ones. A short states a professional opinion and names the
 * business it belongs to; a listing nobody has claimed is a listing we found,
 * not a business we can speak for.
 */
async function candidateVendors() {
  const categories = await api.getCategories();
  const vendors = [];
  for (const category of categories) {
    const listed = await api.getVendorsByCategory(category.slug);
    for (const vendor of listed) {
      if (!vendor.claimed) continue;
      vendors.push(vendor);
    }
  }
  return vendors;
}

/** The caption the vendor pastes under the video. */
function buildCaption(quiz, vendor) {
  const label = OPTION_LABELS[quiz.answerIndex] || '';
  const answer = quiz.options[quiz.answerIndex] || '';
  return [
    quiz.question,
    '',
    `Η επιλογή μας: ${label} — ${answer}`,
    '',
    CTA,
    `${env.wwSiteUrl}${vendor.url || ''}`,
    '',
  ].join('\n');
}

/**
 * The metadata a vendor profile would need to show the video. The engine
 * writes the file; uploading it to the marketplace is a separate step.
 */
function buildMetadata(short, vendor) {
  return {
    vendor_id: vendor.id,
    vendor_slug: vendor.slug,
    title: short.question,
    video_url: short.media[0]?.path || null,
    thumbnail_url: short.media.find((m) => m.path.endsWith('cover.png'))?.path || null,
    duration: short.duration,
    aspect_ratio: '9:16',
    status: 'draft',
    instagram_url: null,
    youtube_url: null,
    is_featured: false,
  };
}

/** Makes one short, all the way to the finished video. */
async function makeShort(vendor) {
  const id = `s_${vendor.slug}_${Date.now().toString(36)}`;
  const role = roleLabel(vendor.categorySlug);
  const dir = path.join(PATHS.assets, 'shorts', id);

  console.log(`\n${vendor.businessName} (${vendor.categorySlug || 'no category'})`);
  console.log('  writing the question...');
  const quiz = await generateQuiz(vendor, { roleLabel: role });

  const check = validateQuiz(quiz, vendor, { roleLabel: role });
  if (!check.ok) {
    const detail = check.findings.map((f) => `${f.code}: ${f.message}`).join('; ');
    throw new Error(`the quiz did not pass the rules - ${detail}`);
  }
  console.log(`  ${quiz.question}`);
  quiz.options.forEach((option, index) => {
    console.log(`    ${OPTION_LABELS[index]} ${option}`);
  });

  const scenes = buildScenes(quiz, vendor, { roleLabel: role, siteUrl: env.wwSiteUrl });

  console.log('  speaking...');
  const spoken = await speakAll(scenes.map((scene) => scene.voiceover), path.join(dir, 'audio'));

  console.log('  drawing the frames...');
  const gradient = usesGradient({ id });
  const frames = await renderFrames(scenes, spoken, path.join(dir, 'frames'), { gradient });

  console.log('  cutting the video...');
  const narration = await assembleNarration(spoken, frames, path.join(dir, 'narration.wav'));
  const mp4 = path.join(dir, 'short-9x16.mp4');
  await assembleVideo(frames, narration, mp4);
  fs.copyFileSync(frames[0].file, path.join(dir, 'cover.png'));
  fs.rmSync(path.join(dir, 'frames'), { recursive: true, force: true });

  const duration = await durationOf(mp4);
  const media = [
    { path: path.join('shorts', id, 'short-9x16.mp4'), alt: quiz.question },
    { path: path.join('shorts', id, 'cover.png'), alt: `${quiz.question} - cover` },
  ];

  fs.writeFileSync(path.join(dir, 'caption.txt'), buildCaption(quiz, vendor));

  const short = {
    id,
    vendorSlug: vendor.slug,
    vendorName: vendor.businessName,
    categorySlug: vendor.categorySlug,
    question: quiz.question,
    options: quiz.options,
    answerIndex: quiz.answerIndex,
    explanation: quiz.explanation,
    scenes,
    state: SHORT_STATES.RENDERED,
    media,
    duration,
    vendorSnapshot: vendor,
  };
  insertShort(short);

  fs.writeFileSync(
    path.join(dir, 'metadata.json'),
    `${JSON.stringify(buildMetadata(short, vendor), null, 2)}\n`,
  );

  console.log(`  done - ${duration.toFixed(1)}s, ${path.relative(PATHS.assets, mp4)}`);
  return short;
}

async function main() {
  const args = parseArgs(process.argv);

  if (args.candidates) {
    const vendors = await candidateVendors();
    console.log(`${vendors.length} claimed vendors can be given a short:\n`);
    for (const vendor of vendors) {
      console.log(`  ${vendor.slug.padEnd(34)} ${vendor.businessName} - ${roleLabel(vendor.categorySlug) || vendor.categorySlug}`);
    }
    return;
  }

  const targets = [];
  if (args.vendor) {
    const vendor = await api.getVendorBySlug(args.vendor);
    if (!vendor) throw new Error(`No vendor with the slug "${args.vendor}".`);
    if (!vendor.claimed) {
      throw new Error(`"${vendor.businessName}" has not claimed its listing, so it cannot be given a short.`);
    }
    targets.push(vendor);
  } else if (args.limit) {
    const candidates = await candidateVendors();
    targets.push(...candidates.slice(0, args.limit));
  } else {
    console.log('Nothing to do. Use --candidates, --vendor <slug> or --limit <n>.');
    return;
  }

  for (const vendor of targets) {
    try {
      await makeShort(vendor);
    } catch (err) {
      console.error(`  FAILED: ${err.message}`);
    }
  }
  closeDb();
}

main().catch((err) => {
  console.error(err);
  closeDb();
  process.exit(1);
});
