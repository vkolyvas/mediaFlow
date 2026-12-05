import test from 'node:test';
import assert from 'node:assert/strict';

const { APP_TOPICS } = await import('../lib/app-topics.mjs');
const { APP_TOPICS_EN } = await import('../lib/app-topics.en.mjs');
const { COPY, LANGS } = await import('../lib/app-copy.mjs');
const { appFrameHtml, LOGO_SECONDS, LOGO_FADE, SECTIONS } = await import('../lib/app-shorts-render.mjs');

test('every topic is a quiz with three answers and one of them right', () => {
  for (const topic of APP_TOPICS) {
    assert.equal(topic.options.length, 3, topic.id);
    assert.ok(topic.answerIndex >= 0 && topic.answerIndex < 3, topic.id);
    for (const field of ['hook', 'question', 'answerLine', 'demoLine', 'caption']) {
      assert.ok(topic[field] && topic[field].length > 10, `${topic.id}.${field}`);
    }
    assert.ok(topic.clips.length > 0, topic.id);
  }
});

test('the answer the reel gives is one of the answers on the screen', () => {
  for (const topic of APP_TOPICS) {
    const quiz = appFrameHtml({ kind: 'quiz', text: topic.question, options: topic.options });
    for (const option of topic.options) assert.ok(quiz.includes(option), `${topic.id}: ${option}`);
    const answer = appFrameHtml({
      kind: 'answer',
      text: topic.options[topic.answerIndex],
      label: 'Α',
    });
    assert.ok(answer.includes(topic.options[topic.answerIndex]), topic.id);
    // The answer frame carries the answer and nothing else.
    assert.ok(!answer.includes(topic.question), topic.id);
  }
});

test('the logo holds the last three seconds and fades in and out of them', () => {
  assert.equal(LOGO_SECONDS, 3);
  assert.equal(LOGO_FADE, 1.1);
  assert.ok(LOGO_FADE * 2 < LOGO_SECONDS);
});

test('a reel is about fifty seconds', () => {
  const total = SECTIONS.hook + SECTIONS.quiz + SECTIONS.answer + SECTIONS.demo + SECTIONS.cta + LOGO_SECONDS;
  assert.ok(total >= 45 && total <= 60, `the reel is ${total}s`);
});

test('the English series is fifty questions, each with its own guide', () => {
  assert.equal(APP_TOPICS_EN.length, 50);
  const ids = new Set();
  for (const topic of APP_TOPICS_EN) {
    assert.ok(!ids.has(topic.id), `duplicate id ${topic.id}`);
    ids.add(topic.id);
    assert.equal(topic.options.length, 3, topic.id);
    assert.ok(topic.answerIndex >= 0 && topic.answerIndex < 3, topic.id);
    for (const field of ['hook', 'question', 'answerLine', 'demoLine', 'caption']) {
      assert.ok(topic[field] && topic[field].length > 10, `${topic.id}.${field}`);
    }
    assert.ok(topic.clips.length > 0, topic.id);
    // The answer the voice says is the answer the frame lights up.
    assert.ok(topic.answerLine.includes(topic.options[topic.answerIndex]), topic.id);
    // The caption sends the traffic to the guide the answer came from.
    assert.ok(topic.guide.startsWith('/guides/'), topic.id);
    assert.ok(topic.caption.includes(`https://weddingwise.gr${topic.guide}`), topic.id);
  }
});

test('every language has the words the frames need', () => {
  for (const lang of LANGS) {
    const copy = COPY[lang];
    assert.equal(copy.labels.length, 3, lang);
    assert.ok(copy.kicker && copy.tag, lang);
    assert.ok(copy.cta.text && copy.cta.action && copy.cta.site, lang);
    assert.ok(copy.line, lang);
  }
});

test('the quiz frame speaks the language it is asked in', () => {
  const frame = appFrameHtml(
    { kind: 'quiz', text: 'When should you book the photographer?', options: ['A', 'B', 'C'] },
    { copy: COPY.en },
  );
  assert.ok(frame.includes('Question'), 'the kicker is English');
  assert.ok(frame.includes('>A<'), 'the buttons carry the English letters');
});
