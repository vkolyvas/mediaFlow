/**
 * The topics of the app reels, in English.
 *
 * The same eight questions as the Greek reels, for the international couples
 * - the app is in English, so the recording of it needs no translation.
 *
 * The rules from the guides apply here as they do to a caption: no superlative
 * about a business, no rating we cannot defend, no urgency that is not real.
 */
export const APP_TOPICS_EN = [
  {
    id: 'photographer-booking',
    hook: 'Getting married? If you book the photographer last, the price goes up.',
    question: 'When should you book the photographer?',
    options: ['12 months ahead', '3 months ahead', '1 month ahead'],
    answerIndex: 0,
    answerLine: 'The right answer is 12 months ahead! The popular photographers book up quite early.',
    clips: ['checklist', 'messages'],
    demoLine: 'In WeddingWise you have the professionals, the quotes and your wedding schedule in one place.',
    caption:
      'When do you book the photographer? The right answer is 12 months ahead - the summers fill up early.\n\n' +
      'In WeddingWise you keep the professionals, the quotes and your wedding schedule in one place.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'first-budget',
    hook: 'Getting married? Without a first budget, the cost surprises you.',
    question: 'When should you make your first budget?',
    options: ['As soon as you send the invitations', '6 months before', 'In the month of the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is as soon as you send the invitations! The first budget is made together with the invitations.',
    clips: ['budget', 'dashboard'],
    demoLine: 'In WeddingWise you see the budget by category and how much is left.',
    caption:
      'The first budget is made together with the invitations, not in the month of the wedding.\n\n' +
      'In WeddingWise you see the cost by category and how much is left.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'date-and-venue',
    hook: 'Getting married? If you wait until August, the best Saturdays are gone.',
    question: 'When should the date and the venue be booked?',
    options: ['12 to 18 months ahead', '6 months ahead', '3 months ahead'],
    answerIndex: 0,
    answerLine: 'The right answer is 12 to 18 months ahead! The summer fills up quite early.',
    clips: ['calendar', 'guests'],
    demoLine: 'In WeddingWise you see your wedding schedule next to the dates of your guests.',
    caption:
      'The date and the venue are booked 12 to 18 months ahead - the summers fill up early.\n\n' +
      'In WeddingWise you see your wedding schedule next to the dates of your guests.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'guest-list',
    hook: 'Getting married? A guest list in the last week is chaos.',
    question: 'When should you gather the guests?',
    options: ['After the wedding', '3 to 4 months before', 'The day before'],
    answerIndex: 1,
    answerLine:
      'The right answer is 3 to 4 months before! The list needs time, because most people have not decided yet.',
    clips: ['guests', 'seating'],
    demoLine: 'In WeddingWise you keep the guests, their answers and their table.',
    caption:
      'The guest list starts 3 to 4 months before, because most people have not decided yet whether they come.\n\n' +
      'In WeddingWise you see who accepted, who did not answer and who sits where.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'timeline',
    hook: 'Getting married? Without a schedule, the wedding becomes "do not forget the ring".',
    question: 'When should you start the schedule of the wedding?',
    options: ['Right away, from the start', 'One month before', 'On the morning of the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is right away, from the start! The schedule is built month by month, not in the last week.',
    clips: ['timeline', 'checklist'],
    demoLine: 'In WeddingWise the schedule shows what you have done and what is still ahead.',
    caption:
      'The schedule is built month by month. A list that starts in the last week is not a list.\n\n' +
      'In WeddingWise you see what you have done and what is still ahead of you.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'seating',
    hook: 'Getting married? Seating in the last week puts half the wedding at the wrong table.',
    question: 'When should you seat the guests?',
    options: ['4 to 6 weeks before', '10 days before', 'On the morning of the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is 4 to 6 weeks before! After a month the arrangements change and so do the guests.',
    clips: ['seating', 'guests'],
    demoLine: 'In WeddingWise you see the seating before the wedding and change it when you need to.',
    caption:
      'The seating closes 4 to 6 weeks before. After a month everything changes.\n\n' +
      'In WeddingWise you see the seating and change it as much as you like.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'tax',
    hook: 'Getting married? The tax starts from the day of the wedding.',
    question: 'When should you find out about the tax?',
    options: ['After the wedding', 'Before the wedding', 'After your salary month'],
    answerIndex: 1,
    answerLine: 'The right answer is before the wedding! The process starts before the wedding.',
    clips: ['checklist', 'messages'],
    demoLine: 'In WeddingWise your task list tells you what you still have to do.',
    caption:
      'The tax starts before the wedding, not after.\n\n' +
      'In WeddingWise your task list tells you what you still have to do.\n\n' +
      'Start free at weddingwise.gr',
  },
  {
    id: 'offers',
    hook: 'Getting married? Two quotes with the same price hide very different things.',
    question: 'When do you ask the professionals for quotes?',
    options: ['Before you book the venue', 'After you book the venue', 'In the week of the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is before you book the venue! The quotes have an expiry date, and the cost of the wedding is much bigger than the venue.',
    clips: ['messages', 'budget', 'financial'],
    demoLine: 'In WeddingWise you send the request from the messages and see the price next to the cost.',
    caption:
      'You ask for quotes before you book the venue - the quotes have an expiry date.\n\n' +
      'In WeddingWise you send the request from the messages and see the price next to the cost.\n\n' +
      'Start free at weddingwise.gr',
  },
];
