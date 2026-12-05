/**
 * The first fifteen topics of the app reels, in English.
 *
 * The same rules as the other reels: the question is a question a couple
 * actually has, the answer is true and defensible, and the screen that
 * follows is the one that does the work the question is about.
 *
 * The answers come from our own guides, so a reel never says more than the
 * guide behind it says. Where a guide names a number (ten per cent, six to
 * eight weeks), the reel uses the same number.
 *
 * `clips` are the 9:16 recordings of the app, in order. They run into each
 * other, so a reel that shows two screens does not need two full
 * recordings.
 */
export const TOPICS_A = [
  {
    id: 'first-thing',
    hook: 'Getting married? Booking the venue first is where couples lose money.',
    question: 'What is the first thing you should do once you decide to get married?',
    options: ['Venue first, then everything else', 'Date, guests and budget first', 'Invitations as soon as possible'],
    answerIndex: 1,
    answerLine:
      'The right answer is Date, guests and budget first! The first fortnight is for these conversations, not for bookings.',
    demoLine: 'In WeddingWise the checklist turns the plan into tasks, so the first steps are written down instead of remembered.',
    caption:
      'Before any booking, talk about the date, the number of guests and the number you want to spend. The first fortnight is for conversations, not payments.\n\n' +
      'In WeddingWise the checklist gives you the steps in order, so nothing important stays in your head.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/first-things-to-do-when-you-get-engaged',
    clips: ['checklist', 'timeline'],
    guide: '/guides/planning/first-things-to-do-when-you-get-engaged',
  },
  {
    id: 'book-venue',
    hook: 'Getting married? A venue booked before the guest count sets your budget.',
    question: 'When should you book the wedding venue?',
    options: ['Right after the engagement', 'After the date and guest count', 'A few weeks before the wedding'],
    answerIndex: 1,
    answerLine:
      'The right answer is After the date and guest count! The venue decides the hours, the rules and the minimum spend.',
    demoLine: 'In WeddingWise the calendar shows your bookings and your deadlines together, so you can see what is still free.',
    caption:
      'The venue comes after the date and the guest count, because the number of guests decides what the venue costs you.\n\n' +
      'In WeddingWise the calendar holds the bookings and the deadlines side by side.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/choosing-a-venue',
    clips: ['calendar', 'checklist'],
    guide: '/guides/planning/choosing-a-venue',
  },
  {
    id: 'plan-order',
    hook: 'Getting married? Choosing the venue before the guest count sets the price.',
    question: 'What is the right order to organise a wedding?',
    options: ['Venue, then date, then guests', 'Date, guests, then venue', 'Flowers, then music, then food'],
    answerIndex: 1,
    answerLine:
      'The right answer is Date, guests, then venue! Every price and every supplier availability follows from that order.',
    demoLine: 'In WeddingWise the timeline holds the dated work in order, so nothing gets booked out of sequence.',
    caption:
      'The order is the date, then the guests, then the venue. Pick two candidate dates and test each against the guest list and the venue calendar before you commit.\n\n' +
      'In WeddingWise the timeline keeps the dated work in order, so the plan is one thing.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/choosing-a-wedding-date',
    clips: ['timeline', 'dashboard'],
    guide: '/guides/planning/choosing-a-wedding-date',
  },
  {
    id: 'budget-reserve',
    hook: 'Getting married? A budget with no reserve ends in a shortfall in the last week.',
    question: 'What is the biggest mistake in a wedding budget?',
    options: ['Spending it all on the venue', 'Not keeping a reserve for the extras', 'Choosing the cheapest caterer'],
    answerIndex: 1,
    answerLine:
      'The right answer is Not keeping a reserve for the extras! Hold back ten per cent and the small surprises stop being a problem.',
    demoLine:
      'In WeddingWise the budget shows the cost by category and what is left, so you can see the reserve before you spend it.',
    caption:
      'The biggest mistake is spending every euro you have. The venue and the catering take forty to fifty per cent, so hold back ten per cent as a reserve.\n\n' +
      'In WeddingWise the budget shows the cost by category and what is still free.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/budget/wedding-budget-breakdown',
    clips: ['budget', 'financial'],
    guide: '/guides/budget/wedding-budget-breakdown',
  },
  {
    id: 'hidden-costs',
    hook: 'Getting married? The final bill is never the quotation you signed.',
    question: 'How much should you allow for unexpected costs?',
    options: ['Nothing, the quote is the cost', 'About ten per cent', 'About half of the budget'],
    answerIndex: 1,
    answerLine:
      'The right answer is About ten per cent! The venue minimum, the service charge and the overtime are knowable if you ask.',
    demoLine: 'In WeddingWise the financial screen keeps the offers, the contracts and the invoices next to what you paid.',
    caption:
      'Keep ten per cent back for the costs nobody quotes: the venue minimum, the service charge, the overtime and the corkage.\n\n' +
      'In WeddingWise the financial screen holds the offers, the contracts and the invoices in one place.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/budget/hidden-wedding-costs',
    clips: ['financial', 'budget'],
    guide: '/guides/budget/hidden-wedding-costs',
  },
  {
    id: 'vendor-timing',
    hook: 'Getting married? Asking for quotes before the venue fixes what you need.',
    question: 'When should you start looking for wedding vendors?',
    options: ['Before the date is chosen', 'Once the venue is booked', 'A couple of months before the wedding'],
    answerIndex: 1,
    answerLine:
      'The right answer is Once the venue is booked! The venue sets the hours, the rules and what every other supplier is quoting against.',
    demoLine:
      'In WeddingWise you browse the professionals by category and by place, so you see who is available on your date.',
    caption:
      'Start looking for the rest of your suppliers once the venue is signed, because the venue decides the hours, the rules and the noise.\n\n' +
      'In WeddingWise you browse the professionals by category and by place, so you can see who is available on your date.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/vendors/finding-wedding-vendors-in-greece',
    clips: ['vendors', 'checklist'],
    guide: '/guides/vendors/finding-wedding-vendors-in-greece',
  },
  {
    id: 'compare-quotes',
    hook: 'Getting married? Two quotes with the same total hide completely different work.',
    question: 'How do you compare two photographer quotes properly?',
    options: ['Compare the total price', 'Compare what each quote includes', 'Ask for a discount'],
    answerIndex: 1,
    answerLine:
      'The right answer is Compare what each quote includes! The hours, the travel, the delivery and the payment terms are what differ.',
    demoLine: 'In WeddingWise you see the professionals of a category with their prices and their areas, so you compare them before you write.',
    caption:
      'Two quotations are not comparable until the hours, the inclusions, the travel and the payment terms match. The cheapest one is usually the one that leaves something out.\n\n' +
      'In WeddingWise you see the professionals of a category with their prices and their areas, so you compare them before you write to anyone.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/vendors/comparing-vendor-quotes',
    clips: ['vendors', 'financial'],
    guide: '/guides/vendors/comparing-vendor-quotes',
  },
  {
    id: 'contract-clauses',
    hook: 'Getting married? A contract without cancellation terms decides nothing when the date moves.',
    question: 'What are the five things a wedding vendor contract must include?',
    options: [
      'The colours and the table decorations',
      'Scope, price, payment schedule and cancellation terms',
      'The names of the caterer and the florist',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is Scope, price, payment schedule and cancellation terms! The parties and the governing law belong in it too.',
    demoLine:
      'In WeddingWise the contracts, the offers and the invoices sit together, so a clause is never lost in an email.',
    caption:
      'A usable contract says what is included, what it costs, when it is paid and what happens if the wedding is moved or cancelled. The parties and the governing law belong in it too.\n\n' +
      'In WeddingWise the contracts, the offers and the invoices sit together.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/vendors/reading-a-vendor-contract',
    clips: ['financial', 'book'],
    guide: '/guides/vendors/reading-a-vendor-contract',
  },
  {
    id: 'invitations-when',
    hook: 'Getting married? Invitations posted in the last week leave guests without travel time.',
    question: 'When should you send the wedding invitations?',
    options: ['Six to eight weeks before', 'Two weeks before', 'After the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is Six to eight weeks before! Give it two to three months if your guests have to travel.',
    demoLine: 'In WeddingWise your wedding website carries the date, the place and the schedule your guests need.',
    caption:
      'Invitations go out six to eight weeks before the day, and two to three months if your guests have to travel. The reply date is a real deadline, because it sets the final numbers.\n\n' +
      'In WeddingWise your wedding website carries the date, the place and the schedule.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/invitations-and-stationery',
    clips: ['website', 'website-settings'],
    guide: '/guides/planning/invitations-and-stationery',
  },
  {
    id: 'style-first',
    hook: 'Getting married? Flowers first and style later means every supplier quotes in the wrong place.',
    question: 'What must you decide before you choose decoration?',
    options: ['The flowers and the table linen', 'The style, the mood and the palette', 'The number of tables'],
    answerIndex: 1,
    answerLine:
      'The right answer is The style, the mood and the palette! Every supplier quotes against the concept, not against the flowers.',
    demoLine:
      'In WeddingWise you write the story of the day once, and it stays with the plan instead of being retold ten times.',
    caption:
      'Decide the style before the decoration: the mood, the palette and the one rule you will not break. Write the concept in three sentences and every supplier can price against it.\n\n' +
      'In WeddingWise you write the story of the day once and it stays with the plan.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/wedding-styles-and-concepts',
    clips: ['vision', 'book'],
    guide: '/guides/planning/wedding-styles-and-concepts',
  },
  {
    id: 'day-delays',
    hook: 'Getting married? A day without a run sheet slips twenty minutes and the ceremony waits.',
    question: 'How do you avoid delays on the wedding day?',
    options: ['Start the ceremony earlier', 'Give each block an owner and a buffer', 'Ask the guests to be on time'],
    answerIndex: 1,
    answerLine:
      'The right answer is Give each block an owner and a buffer! The ceremony is the one block that cannot slip.',
    demoLine:
      'In WeddingWise the timeline is the run sheet of the day, and the people screen says who is responsible for each part.',
    caption:
      'Write the run sheet as a table of times with a named owner for every line, and give each block a buffer. Nobody is told what time things happen except through the run sheet.\n\n' +
      'In WeddingWise the timeline is the run sheet of the day.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/day-of/wedding-day-schedule',
    clips: ['timeline', 'people'],
    guide: '/guides/day-of/wedding-day-schedule',
  },
  {
    id: 'week-before',
    hook: 'Getting married? The last week is for the numbers, the payments and the run sheet.',
    question: 'What are the most important things to check one week before the wedding?',
    options: ['The flowers and the colours', 'The numbers, the payments and the run sheet', 'The music playlist'],
    answerIndex: 1,
    answerLine:
      'The right answer is The numbers, the payments and the run sheet! These are the three that change on the day.',
    demoLine: 'In WeddingWise the checklist shows what is still open, so the last week is a short list and not a search.',
    caption:
      'The last week is for closing: the final guest numbers, the payments that are due, the seating and the run sheet with the arrival times in it.\n\n' +
      'In WeddingWise the checklist shows what is still open, so the final week is a short list.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/how-long-does-planning-a-wedding-take',
    clips: ['checklist', 'guests'],
    guide: '/guides/planning/how-long-does-planning-a-wedding-take',
  },
  {
    id: 'day-before',
    hook: 'Getting married? A missing phone number on the day before becomes a lost hour.',
    question: 'What has to happen the day before the wedding?',
    options: ['Nothing, the plan is finished', 'Confirm the timings, the payments and the contacts', 'Reprint every invitation'],
    answerIndex: 1,
    answerLine:
      'The right answer is Confirm the timings, the payments and the contacts! Any of the three left open gets solved on the day.',
    demoLine: 'In WeddingWise the emergency screen holds the contacts and the backup plans for the day.',
    caption:
      'The day before is for confirming: the timings, the payments, the arrival times and the phone numbers of everyone you will call. Work backwards from the time you leave and give the beauty team three hours.\n\n' +
      'In WeddingWise the emergency screen holds the contacts and the backup plans.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/day-of/getting-ready-timeline',
    clips: ['emergency', 'timeline'],
    guide: '/guides/day-of/getting-ready-timeline',
  },
  {
    id: 'one-plan',
    hook: 'Getting married? Three separate lists lose the one task that blocks the others.',
    question: 'How do you organise a wedding without forgetting anything?',
    options: ['Keep three separate lists', 'One plan: dated work, open tasks, money', 'Ask a friend to remember'],
    answerIndex: 1,
    answerLine:
      'The right answer is One plan: dated work, open tasks, money! The plan is one thing, not three things that drift apart.',
    demoLine:
      'In WeddingWise the book holds the dated work, the open tasks and the documents together, so nothing is left in a notebook.',
    caption:
      'A wedding runs through four phases: decide, book, fill in, close. The dated work goes in the timeline, the open work in the checklist and the money in the budget, so the plan is one thing.\n\n' +
      'In WeddingWise the book holds all three together.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
    clips: ['book', 'dashboard'],
    guide: '/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
  },
  {
    id: 'without-planner',
    hook: 'Getting married? Without a planner, the decisions end up being made on the day.',
    question: 'What is the biggest mistake when you plan a wedding without a wedding planner?',
    options: ['Paying too much for the venue', 'Trying to be the day-of coordinator as well', 'Booking too many vendors'],
    answerIndex: 1,
    answerLine:
      'The right answer is Trying to be the day-of coordinator as well! The decisions have to be made before the suppliers are booked.',
    demoLine:
      'In WeddingWise the creative plan and the day timeline hold what is filmed and when, so the couple is not asked to decide on the day.',
    caption:
      'A coordinator runs the day you have already designed. The danger without a planner is that you design it and run it on the same evening, because the decisions have to be made before the suppliers are booked.\n\n' +
      'In WeddingWise the creative plan and the day timeline hold what is filmed and when.\n\n' +
      'Start free at weddingwise.gr\n' +
      'Full guide: https://weddingwise.gr/guides/vendors/hiring-a-wedding-planner',
    clips: ['creative', 'timeline'],
    guide: '/guides/vendors/hiring-a-wedding-planner',
  },
];
