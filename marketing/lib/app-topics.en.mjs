/**
 * The topics of the app reels, in English - the fifty of the series.
 *
 * The series is in five sections: the organisation from the start (A), the
 * guests and the day (B), the style (C), the planners (D) and the vendors
 * (E). The topics live in five files so each one is readable on its own.
 *
 * The rules from the guides apply here as they do to a caption: no superlative
 * about a business, no rating we cannot defend, no urgency that is not real.
 * The last line of the caption is the guide the answer comes from.
 */
import { TOPICS_A } from './app-topics.part-a.mjs';
import { TOPICS_B } from './app-topics.part-b.mjs';
import { TOPICS_C } from './app-topics.part-c.mjs';
import { TOPICS_D } from './app-topics.part-d.mjs';
import { TOPICS_E } from './app-topics.part-e.mjs';

export const APP_TOPICS_EN = [
  ...TOPICS_A,
  ...TOPICS_B,
  ...TOPICS_C,
  ...TOPICS_D,
  ...TOPICS_E,
];
