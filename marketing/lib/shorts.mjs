/**
 * Vendor shorts - the "WeddingWise - 4 Choices" quiz.
 *
 * A short asks a wedding question, offers four answers, and ends on the one
 * the vendor recommends. The text is what the viewer reads; a Greek voice
 * reads it out. There is no photography: the frames are the brand's own
 * graphics, so nothing of the vendor's is republished.
 *
 * The vendor's answer is the vendor's opinion, so the model never gets the
 * last word. The script lands in DRAFT and only an approval turns it into
 * something a vendor can post.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PATHS } from './config.mjs';
import { generateJson } from './llm.mjs';
import { superlativesNearVendor, endorsementClaims, ratingClaims } from './validate.mjs';

/** The letters the options are labelled with, in Greek. */
export const OPTION_LABELS = ['Α', 'Β', 'Γ', 'Δ'];

/** How the options are counted out loud. */
const ORDINALS = ['Πρώτη', 'Δεύτερη', 'Τρίτη', 'Τέταρτη'];

const GREEK_CHAR = /[\u0370-\u03ff]/;

/** The question the viewer is asked, before the answers. */
export const QUESTION_KICKER = 'Επιλέξτε μία απάντηση';

/** The call to action every short ends on. */
export const CTA = 'Βρείτε επαγγελματίες γάμου στο WeddingWise';

/**
 * The lifecycle of a short.
 *
 *   DRAFT -> RENDERED -> APPROVED
 *
 * RENDERED means the video exists and is waiting for the vendor to say yes.
 * Only an APPROVED short is one a vendor may post: the answer in it is their
 * recommendation, and until they have confirmed it, it is a proposal.
 */
export const SHORT_STATES = {
  DRAFT: 'DRAFT',
  RENDERED: 'RENDERED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  FAILED: 'FAILED',
};

const SHORT_TRANSITIONS = {
  DRAFT: ['RENDERED', 'FAILED', 'REJECTED'],
  RENDERED: ['APPROVED', 'REJECTED', 'DRAFT', 'FAILED'],
  APPROVED: ['REJECTED'],
  REJECTED: ['DRAFT'],
  FAILED: ['DRAFT'],
};

export function assertShortTransition(from, to) {
  if (from === to) throw new Error(`The short is already ${to}.`);
  if (!SHORT_TRANSITIONS[from]?.includes(to)) {
    throw new Error(`Illegal short state transition: ${from} -> ${to}`);
  }
  return to;
}

const locales = JSON.parse(fs.readFileSync(path.join(PATHS.strategy, 'locales.json'), 'utf8'));

/** The Greek name of the vendor's trade, e.g. "Φωτογράφοι γάμου". */
export function roleLabel(categorySlug) {
  return locales.categoryNames?.[categorySlug] || '';
}

const SYSTEM_PROMPT = `You write the questions and answers for short vertical videos for wedding vendors in Greece.

You write in Greek. Every word of the output is Greek, except proper names and words that are genuinely used in English in Greece (golden hour, drone, wedding dress).

The video format is "four choices":
1. a question a real couple would ask about this trade
2. four short answers, one letter each (Α, Β, Γ, Δ)
3. the one answer that is professionally correct for this trade
4. a short explanation of why that answer is the right one
5. the vendor's name, their trade, and WeddingWise

Rules:
- The question must be about the vendor's trade and answerable by a couple planning a wedding. It must be specific enough that one answer is clearly better than the others.
- The four answers must be plausible alternatives a couple might actually choose between. They must not be jokes, filler, or two ways of saying the same thing.
- Exactly one answer is correct, and it must be the answer a professional in this trade would give. Never invent a professional opinion the trade does not hold.
- The explanation is one short sentence of practical advice. It teaches; it does not sell.
- Never write a superlative about a business ("the best", "κορυφαίο", "νούμερο 1"). "What is the best time to photograph a wedding" is a question; "we are the best photographers" is a claim, and claims are forbidden.
- Never write a rating, a review count, a price, or a number of clients. You do not know them.
- Never imply a partnership with WeddingWise or that the vendor is endorsed by it.

The video is spoken out loud in Greek, so the words have to be short:
- The question is a neutral, third-person question about the trade - "Ποια ώρα δίνει το πιο όμορφο φως;" - never "Μπορείτε να..." and never a question to the vendor.
- The question is under 8 words, each answer is a phrase of one to three words, the explanation is under 15 words. A long answer is spoken for five seconds and the video stops being short.

Example:
{
  "question": "Ποια ώρα δίνει το πιο όμορφο φως;",
  "options": ["Πρωί", "Μεσημέρι", "Golden hour", "Μετά τη δύση"],
  "answerIndex": 2,
  "explanation": "Το φυσικό φως λίγο πριν τη δύση δημιουργεί ζεστές, απαλές αποχρώσεις."
}

Return JSON only, no prose, no code fence:
{
  "question": "the question",
  "options": ["answer Α", "answer Β", "answer Γ", "answer Δ"],
  "answerIndex": 0,
  "explanation": "why that answer is right"
}`;

/**
 * The data the model is allowed to use. Everything the question may be about
 * comes from the vendor's public profile - nothing is invented about them.
 */
function dataBlock(vendor, { roleLabel }) {
  return {
    vendor_name: vendor.businessName || '',
    trade: roleLabel || vendor.categoryName || vendor.categorySlug || '',
    municipality: vendor.municipality || null,
    services: vendor.services || [],
    style_tags: vendor.styleTags || [],
    description: vendor.description || '',
    profile_url: vendor.url || null,
  };
}

/**
 * Asks the model for one quiz. The result is a proposal, not a verdict - it
 * goes through validateQuiz before anything is rendered.
 */
export async function generateQuiz(vendor, { roleLabel } = {}) {
  const prompt = [
    'Write one four-choices video for this wedding vendor.',
    '',
    'DATA',
    JSON.stringify(dataBlock(vendor, { roleLabel }), null, 2),
    '',
    'Write a question a couple planning a wedding would ask this vendor, four answers, the correct one, and why.',
    'Return JSON only.',
  ].join('\n');

  const quiz = await generateJson(prompt, { system: SYSTEM_PROMPT });
  return normaliseQuiz(quiz);
}

/** Coerces the model's answer into the shape the renderer expects. */
export function normaliseQuiz(raw) {
  const options = Array.isArray(raw?.options) ? raw.options.map((o) => String(o ?? '').trim()) : [];
  const answerIndex = Number(raw?.answerIndex);
  return {
    question: String(raw?.question ?? '').trim(),
    options,
    answerIndex: Number.isInteger(answerIndex) ? answerIndex : -1,
    explanation: String(raw?.explanation ?? '').trim(),
  };
}

/**
 * Checks the quiz against the same rules the acquisition engine applies to a
 * caption, plus the rules a quiz has of its own.
 *
 * The checks run per scene, not over the whole script at once: a superlative
 * in a question is advice ("what is the best time to..."), while the same
 * word next to the vendor's name is a claim about them.
 */
export function validateQuiz(quiz, vendor, { roleLabel } = {}) {
  const findings = [];
  const add = (level, code, message) => findings.push({ level, code, message });

  if (!quiz.question) add('error', 'missing_question', 'The quiz has no question.');
  if (quiz.options.length !== 4) {
    add('error', 'wrong_option_count', `A quiz needs exactly four options, got ${quiz.options.length}.`);
  }
  if (quiz.options.some((o) => !o)) {
    add('error', 'empty_option', 'One of the options is empty.');
  }
  if (quiz.answerIndex < 0 || quiz.answerIndex > 3) {
    add('error', 'bad_answer_index', `The answer index ${quiz.answerIndex} is not one of the four options.`);
  }
  if (!quiz.explanation) add('error', 'missing_explanation', 'The quiz has no explanation.');

  const vendorName = vendor?.businessName || '';
  const vendorRefs = [{ businessName: vendorName, claimed: true, ratingAverage: vendor?.ratingAverage, ratingCount: vendor?.ratingCount }];

  // The question and the explanation are prose, so they have to be in Greek.
  // The options are labels, and a label may be a word Greece uses in English
  // ("golden hour"), so they are judged with the quiz as a whole instead.
  for (const [label, text] of [['the question', quiz.question], ['the explanation', quiz.explanation]]) {
    if (text && !GREEK_CHAR.test(text)) {
      add('error', 'not_greek', `${label} is not in Greek: "${text}".`);
    }
  }

  const whole = [quiz.question, ...quiz.options, quiz.explanation].join(' ');
  const letters = whole.replace(/\s/g, '').length || 1;
  const greek = (whole.match(/[\u0370-\u03ff]/g) || []).length;
  if (greek / letters < 0.2) {
    add('error', 'not_greek', `The quiz is only ${Math.round((greek / letters) * 100)}% Greek.`);
  }

  for (const text of [quiz.question, ...quiz.options, quiz.explanation]) {
    if (!text) continue;
    for (const hit of superlativesNearVendor(text, [vendorName])) {
      add('error', 'superlative_claim', hit);
    }
    for (const hit of endorsementClaims(text, vendorRefs)) {
      add('error', 'endorsement_claim', hit);
    }
    for (const hit of ratingClaims(text, vendorRefs)) {
      add('error', 'fabricated_rating', hit);
    }
  }

  const errors = findings.filter((f) => f.level === 'error');
  return { ok: errors.length === 0, findings };
}

/**
 * Builds the scenes of the video from a quiz and the vendor it is for.
 *
 * The narration is derived here rather than asked for: the model writes the
 * question, the options and the explanation, and the words that are spoken are
 * assembled from them. That keeps the voice consistent and the numbers right.
 */
export function buildScenes(quiz, vendor, { roleLabel = '', siteUrl = 'https://weddingwise.gr' } = {}) {
  const name = vendor.businessName || '';
  const role = roleLabel || vendor.categoryName || vendor.categorySlug || '';
  const profileUrl = `${siteUrl}${vendor.url || ''}`;

  const scenes = [
    {
      kind: 'question',
      kicker: QUESTION_KICKER,
      headline: quiz.question,
      body: '',
      caption: quiz.question,
      voiceover: quiz.question,
    },
  ];

  quiz.options.forEach((text, index) => {
    const spoken = `${ORDINALS[index]} επιλογή: ${text}.`;
    scenes.push({
      kind: 'option',
      badge: OPTION_LABELS[index],
      headline: text,
      body: '',
      caption: spoken,
      voiceover: spoken,
    });
  });

  const answerText = quiz.options[quiz.answerIndex] || '';
  const answerLabel = OPTION_LABELS[quiz.answerIndex] || '';
  scenes.push({
    kind: 'answer',
    kicker: 'Η επιλογή μας',
    headline: answerText ? `${answerLabel} — ${answerText}` : answerLabel,
    body: quiz.explanation,
    caption: `Η επιλογή μας είναι ${answerText}. ${quiz.explanation}`,
    voiceover: `Η επιλογή μας είναι ${answerText}. ${quiz.explanation}`,
  });

  scenes.push({
    kind: 'cta',
    headline: name,
    body: role,
    link: profileUrl,
    caption: `${name}. ${CTA}`,
    voiceover: `${name}. ${CTA}`,
  });

  return scenes;
}

/** The on-screen text of a scene, as one string - what the rules are checked against. */
export function sceneText(scene) {
  return [scene.kicker, scene.headline, scene.body, scene.caption].filter(Boolean).join(' ');
}
