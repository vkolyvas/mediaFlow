import test from 'node:test';
import assert from 'node:assert/strict';
import { useTempDb } from './helpers.mjs';

useTempDb();

const { validateQuiz, validateCard, buildScenes, roleLabel, normaliseQuiz, assertShortTransition, SHORT_STATES, CTA } =
  await import('../lib/shorts.mjs');
const { insertShort, getShort, listShorts, updateShort, closeDb } = await import('../lib/db.mjs');

const VENDOR = {
  slug: 'aegean-photography',
  businessName: 'Aegean Photography',
  categorySlug: 'wedding_photographer',
  municipality: 'athina',
  description: 'Φωτογράφιση γάμων στην Αθήνα και στα νησιά.',
  services: ['Γάμος', 'Engagement'],
  styleTags: ['editorial'],
  ratingAverage: 4.8,
  ratingCount: 42,
  url: '/vendors/aegean-photography',
  claimed: true,
};

const GOOD_QUIZ = {
  question: 'Ποια ώρα δίνει το πιο όμορφο φως;',
  options: ['Πρωί', 'Μεσημέρι', 'Golden hour', 'Μετά τη δύση'],
  answerIndex: 2,
  explanation: 'Το φυσικό φως λίγο πριν τη δύση δημιουργεί ζεστές, απαλές αποχρώσεις.',
};

function codes(findings) {
  return findings.map((f) => f.code);
}

test('a clean quiz passes', () => {
  const result = validateQuiz(GOOD_QUIZ, VENDOR);
  assert.equal(result.ok, true, JSON.stringify(result.findings));
});

test('a quiz needs exactly four options', () => {
  const result = validateQuiz({ ...GOOD_QUIZ, options: ['Α', 'Β', 'Γ'] }, VENDOR);
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('wrong_option_count'));
});

test('the answer has to be one of the options', () => {
  const result = validateQuiz({ ...GOOD_QUIZ, answerIndex: 4 }, VENDOR);
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('bad_answer_index'));
});

test('a quiz that is not in Greek is rejected', () => {
  const result = validateQuiz(
    { ...GOOD_QUIZ, question: 'What is the best time of day to photograph a wedding?' },
    VENDOR,
  );
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('not_greek'));
});

test('a quiz written entirely in English is rejected', () => {
  const result = validateQuiz(
    {
      question: 'What is the best time of day to photograph a wedding?',
      options: ['Morning', 'Midday', 'Golden hour', 'After sunset'],
      answerIndex: 2,
      explanation: 'The natural light before sunset gives warm, soft tones.',
    },
    VENDOR,
  );
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('not_greek'));
});

test('an English word Greece uses is allowed in an option', () => {
  const result = validateQuiz(GOOD_QUIZ, VENDOR);
  assert.equal(result.ok, true, JSON.stringify(result.findings));
});

test('a superlative next to the vendor is a claim and is rejected', () => {
  const result = validateQuiz(
    { ...GOOD_QUIZ, explanation: 'Η Aegean Photography είναι η καλύτερη φωτογράφος στην Αθήνα.' },
    VENDOR,
  );
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('superlative_claim'));
});

test('a superlative in the question is advice, not a claim', () => {
  const result = validateQuiz(
    { ...GOOD_QUIZ, question: 'Ποια είναι η καλύτερη ώρα για φωτογράφιση γάμου;' },
    VENDOR,
  );
  assert.equal(result.ok, true, JSON.stringify(result.findings));
});

test('a rating the vendor does not have is rejected', () => {
  const result = validateQuiz(
    { ...GOOD_QUIZ, explanation: 'Η επιλογή μας είναι το golden hour, με βαθμολογία 4.9 από 500 κριτικές.' },
    VENDOR,
  );
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('fabricated_rating'));
});

test('the card line has to be in Greek', () => {
  const result = validateCard('Wedding photography in Athens and the islands.', VENDOR);
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('not_greek'));
});

test('a superlative on the card is a claim and is rejected', () => {
  const result = validateCard('Η Aegean Photography είναι η καλύτερη φωτογράφος στην Αθήνα.', VENDOR);
  assert.equal(result.ok, false);
  assert.ok(codes(result.findings).includes('superlative_claim'));
});

test('a plain Greek card line passes', () => {
  const result = validateCard('Φωτογράφιση γάμων στην Αθήνα και στα νησιά.', VENDOR);
  assert.equal(result.ok, true, JSON.stringify(result.findings));
});

test('the model answer is coerced into the shape the renderer needs', () => {
  const quiz = normaliseQuiz({
    question: '  Ποια ώρα;  ',
    options: ['Α', 'Β', 'Γ', 'Δ'],
    answerIndex: '1',
    explanation: ' Το πρωί. ',
  });
  assert.equal(quiz.question, 'Ποια ώρα;');
  assert.equal(quiz.answerIndex, 1);
  assert.equal(quiz.explanation, 'Το πρωί.');
  assert.equal(normaliseQuiz({}).answerIndex, -1);
});

test('a letter the model wrote on its own option is taken off', () => {
  const quiz = normaliseQuiz({
    question: 'Ποιο;',
    options: ['Α. Μακιγιάζ νύφης', 'Β) Μακιγιάζ αδελφών', 'Νύφης', 'Δ. Δοκιμαστικό'],
    answerIndex: 0,
    explanation: 'Το πρώτο.',
  });
  assert.deepEqual(quiz.options, ['Μακιγιάζ νύφης', 'Μακιγιάζ αδελφών', 'Νύφης', 'Δοκιμαστικό']);
});

test('each question is one frame with its four answers, and the answer comes next', () => {
  const scenes = buildScenes([GOOD_QUIZ], VENDOR, { roleLabel: 'Φωτογράφοι γάμου' });
  assert.equal(scenes.length, 3);
  assert.equal(scenes[0].kind, 'question');
  assert.equal(scenes[0].headline, GOOD_QUIZ.question);
  assert.deepEqual(scenes[0].options.map((o) => o.label), ['Α', 'Β', 'Γ', 'Δ']);
  assert.deepEqual(scenes[0].options.map((o) => o.text), GOOD_QUIZ.options);
  assert.deepEqual(scenes[0].options.map((o) => o.correct), [false, false, true, false]);
  assert.equal(scenes[1].kind, 'answer');
  assert.match(scenes[1].headline, /^Γ — Golden hour$/);
  assert.equal(scenes[1].body, GOOD_QUIZ.explanation);
  assert.equal(scenes[2].kind, 'vendor');
  assert.equal(scenes[2].headline, VENDOR.businessName);
  assert.match(scenes[2].link, /\/vendors\/aegean-photography$/);
});

test('three questions make seven frames and close on the vendor', () => {
  const scenes = buildScenes([GOOD_QUIZ, GOOD_QUIZ, GOOD_QUIZ], VENDOR);
  assert.equal(scenes.length, 7);
  assert.deepEqual(scenes.map((s) => s.kind), [
    'question', 'answer', 'question', 'answer', 'question', 'answer', 'vendor',
  ]);
  assert.deepEqual(scenes.filter((s) => s.kind === 'question').map((s) => s.round), [1, 2, 3]);
  assert.deepEqual(scenes.filter((s) => s.kind === 'question').map((s) => s.rounds), [3, 3, 3]);
  assert.equal(scenes[6].kind, 'vendor');
});

test('the spoken answer names the answer the vendor would give', () => {
  const scenes = buildScenes([GOOD_QUIZ], VENDOR);
  assert.match(scenes[1].voiceover, /^Η επιλογή μας είναι Golden hour\./);
});

test('the vendor card carries the vendor name, the trade and the profile', () => {
  const scenes = buildScenes([GOOD_QUIZ], VENDOR, { roleLabel: 'Φωτογράφοι γάμου' });
  assert.equal(scenes[2].body, 'Φωτογράφοι γάμου');
  assert.equal(scenes[2].description, VENDOR.description);
  assert.equal(scenes[2].voiceover, `${VENDOR.businessName}. Φωτογράφοι γάμου. ${CTA}`);
});

test('the trade has a Greek name', () => {
  assert.equal(roleLabel('wedding_photographer'), 'Φωτογράφοι γάμου');
  assert.equal(roleLabel('not_a_category'), '');
});

test('a short cannot be approved before it has been rendered', () => {
  assert.throws(() => assertShortTransition(SHORT_STATES.DRAFT, SHORT_STATES.APPROVED));
  assert.equal(assertShortTransition(SHORT_STATES.RENDERED, SHORT_STATES.APPROVED), 'APPROVED');
});

test('a short is stored, listed and moved through the queue', () => {
  insertShort({
    id: 's_test_1',
    vendorSlug: VENDOR.slug,
    vendorName: VENDOR.businessName,
    categorySlug: VENDOR.categorySlug,
    question: GOOD_QUIZ.question,
    options: GOOD_QUIZ.options,
    answerIndex: GOOD_QUIZ.answerIndex,
    explanation: GOOD_QUIZ.explanation,
    scenes: [],
    state: SHORT_STATES.RENDERED,
    media: [{ path: 'shorts/s_test_1/short-9x16.mp4' }],
    duration: 27.4,
    vendorSnapshot: VENDOR,
  });

  const short = getShort('s_test_1');
  assert.equal(short.vendorName, VENDOR.businessName);
  assert.equal(short.vendorSlug, VENDOR.slug);
  assert.deepEqual(short.options, GOOD_QUIZ.options);
  assert.equal(short.duration, 27.4);

  assert.equal(listShorts({ vendor_slug: VENDOR.slug }).length, 1);
  assert.equal(listShorts({ state: SHORT_STATES.RENDERED }).length, 1);
  assert.equal(listShorts({ state: SHORT_STATES.APPROVED }).length, 0);

  updateShort('s_test_1', { state: SHORT_STATES.APPROVED, approvedBy: 'Aegean Photography' });
  const approved = getShort('s_test_1');
  assert.equal(approved.state, SHORT_STATES.APPROVED);
  assert.equal(approved.approvedBy, 'Aegean Photography');
  assert.equal(listShorts({ state: SHORT_STATES.RENDERED }).length, 0);

  closeDb();
});
