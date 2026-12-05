/**
 * The words of a reel that are not the topic's own.
 *
 * A topic carries the question, the answers and the lines around them; the
 * kicker, the letters on the buttons and the call to action are the same in
 * every reel of a language, so they live here.
 */
export const COPY = {
  el: {
    kicker: 'Ερώτηση',
    tag: 'Quiz',
    labels: ['Α', 'Β', 'Γ'],
    cta: {
      text: 'Μην αφήνεις την οργάνωση του γάμου σου στην τύχη. Οργάνωσε τα πάντα με το WeddingWise.',
      action: 'Ξεκίνα δωρεάν',
      site: 'weddingwise.gr',
    },
    /** The call to action, as it is spoken. */
    line: 'Μην αφήνεις την οργάνωση του γάμου σου στην τύχη. Οργάνωσε τα πάντα με το WeddingWise. Ξεκίνα δωρεάν!',
  },
  en: {
    kicker: 'Question',
    tag: 'Quiz',
    labels: ['A', 'B', 'C'],
    cta: {
      text: "Don't leave the organisation of your wedding to chance. Organise everything with WeddingWise.",
      action: 'Start free',
      site: 'weddingwise.gr',
    },
    line: "Don't leave the organisation of your wedding to chance. Organise everything with WeddingWise. Start free!",
  },
};

export const LANGS = Object.keys(COPY);
