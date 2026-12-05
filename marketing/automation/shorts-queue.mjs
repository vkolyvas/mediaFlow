#!/usr/bin/env node
/**
 * The approval queue for vendor shorts.
 *
 * A rendered short is a proposal: it says what the vendor would recommend,
 * in their name. Nothing is theirs to post until they have said yes, so the
 * queue is the gate. Approving records who approved it and when.
 *
 *   node automation/shorts-queue.mjs
 *   node automation/shorts-queue.mjs --show <id>
 *   node automation/shorts-queue.mjs --approve <id> --by "Vendor Name"
 *   node automation/shorts-queue.mjs --reject <id> --by "Vendor Name"
 */
import { listShorts, getShort, updateShort, closeDb } from '../lib/db.mjs';
import { assertShortTransition, SHORT_STATES, OPTION_LABELS } from '../lib/shorts.mjs';

function parseArgs(argv) {
  const args = { show: null, approve: null, reject: null, by: '' };
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--show') args.show = argv[++i];
    else if (key === '--approve') args.approve = argv[++i];
    else if (key === '--reject') args.reject = argv[++i];
    else if (key === '--by') args.by = argv[++i];
  }
  return args;
}

function printShort(short) {
  console.log(`${short.id}`);
  console.log(`  vendor   ${short.vendorName} (${short.vendorSlug})`);
  console.log(`  state    ${short.state}`);
  const quizzes = short.quizzes && short.quizzes.length
    ? short.quizzes
    : [{ question: short.question, options: short.options, answerIndex: short.answerIndex, explanation: short.explanation }];
  quizzes.forEach((quiz, round) => {
    console.log(`  Q${round + 1}      ${quiz.question}`);
    (quiz.options || []).forEach((option, index) => {
      const mark = index === quiz.answerIndex ? ' <- the vendor would say this' : '';
      console.log(`    ${OPTION_LABELS[index]} ${option}${mark}`);
    });
    console.log(`    because ${quiz.explanation}`);
  });
  console.log(`  video    ${(short.media || []).map((m) => m.path).join(', ')}`);
  if (short.duration) console.log(`  length   ${short.duration.toFixed(1)}s`);
  if (short.approvedBy) console.log(`  approved by ${short.approvedBy} on ${short.approvedAt}`);
  if (short.error) console.log(`  error    ${short.error}`);
}

async function main() {
  const args = parseArgs(process.argv);

  if (args.show) {
    const short = getShort(args.show);
    if (!short) throw new Error(`No short with the id "${args.show}".`);
    printShort(short);
    return;
  }

  if (args.approve || args.reject) {
    const id = args.approve || args.reject;
    const short = getShort(id);
    if (!short) throw new Error(`No short with the id "${id}".`);
    const to = args.approve ? SHORT_STATES.APPROVED : SHORT_STATES.REJECTED;
    assertShortTransition(short.state, to);
    updateShort(id, {
      state: to,
      approvedBy: args.by || null,
      approvedAt: new Date().toISOString(),
    });
    console.log(`${id} is now ${to}.`);
    return;
  }

  const shorts = listShorts();
  if (!shorts.length) {
    console.log('No shorts yet.');
    return;
  }
  console.log(`${shorts.length} shorts:\n`);
  for (const short of shorts) {
    console.log(`  ${short.state.padEnd(9)} ${short.id}`);
    console.log(`            ${short.vendorName}: ${short.question}`);
  }
  closeDb();
}

main().catch((err) => {
  console.error(err);
  closeDb();
  process.exit(1);
});
