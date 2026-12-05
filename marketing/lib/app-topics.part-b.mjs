/**
 * The topics of the app reels, part B: questions 16 to 25.
 *
 * The same rules as the first fifteen: the question is a question a couple
 * actually has, the answer is true and defensible, and the screen that
 * follows is the one that does the work the question is about.
 *
 * The answers come from our own guides, so a reel never says more than the
 * guide behind it says. The guide is the last line of the caption, and the
 * link is a real page of the corpus.
 *
 * `clips` are the 9:16 recordings of the app, in order. They run into each
 * other, so a reel that shows two screens does not need two full recordings.
 */
export const TOPICS_B = [
  {
    id: 'guest-list-when',
    hook: 'Getting married? A guest list you finish in the last week is chaos.',
    question: 'When should you finalise the guest list?',
    options: ['Before the invitations go out', 'Two weeks before the wedding', 'On the morning of the wedding'],
    answerIndex: 0,
    answerLine:
      'The right answer is Before the invitations go out! The list is a rule you both follow, and its number is what the venue and the caterer work from.',
    demoLine:
      'In WeddingWise the guest list shows who accepted and who has not answered, so you close the list on a date instead of by panic.',
    caption:
      'Finalise the guest list before the invitations go out. The list is a rule you both follow, and its number is what the venue and the caterer work from.\n\nIn WeddingWise the guest list shows who accepted and who has not answered, and every deadline you set sits on the same calendar.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/building-a-guest-list',
    clips: ['guests', 'calendar'],
    guide: '/guides/planning/building-a-guest-list',
  },
  {
    id: 'guest-count',
    hook: 'Getting married? A guest count you guess at sets the venue and the bill.',
    question: 'How do you work out the right number of guests?',
    options: ['The number you can host and pay for', 'The biggest number the venue fits', 'Everyone you would like to invite'],
    answerIndex: 0,
    answerLine:
      'The right answer is The number you can host and pay for! Every other number, from the seating to the menu, is worked out from that one.',
    demoLine:
      'In WeddingWise the guest list gives you the number you are really hosting and the budget screen holds what it costs, so the count and the money agree.',
    caption:
      'The guest count is the number every other number comes from. Work it out before the venue, the catering and the seating, and count the people who will actually walk in, not the envelopes you post.\n\nIn WeddingWise the guest list tells you how many people you are really hosting, and the budget screen holds the cost of hosting them.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/wedding-guest-count',
    clips: ['guests', 'budget'],
    guide: '/guides/planning/wedding-guest-count',
  },
  {
    id: 'seating-who-where',
    hook: 'Getting married? Seating decided by feeling gives a family the wrong table.',
    question: 'How do you decide who sits at which table?',
    options: ['The room and its limits first', 'Whoever asks to sit together', 'The guests who reply first'],
    answerIndex: 0,
    answerLine:
      'The right answer is The room and its limits first! You draw the tables and the constraints, and then you place the guests inside them.',
    demoLine:
      'In WeddingWise the seating chart draws the tables and assigns the guests from your list, so the venue and the caterer work from one published version.',
    caption:
      'Seat the guests after the room, not before. Draw the tables and the constraints first - who has to sit together, who cannot sit together - and then place the names inside them.\n\nIn WeddingWise the seating chart draws the tables and assigns the guests from your list, so the venue and the caterer work from one published version.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-seating-and-floor-plans',
    clips: ['seating', 'guests'],
    guide: '/guides/professionals/planner-seating-and-floor-plans',
  },
  {
    id: 'seating-mistake',
    hook: 'Getting married? The seating mistake that hurts most is the one nobody decided.',
    question: 'What is the biggest mistake in the seating plan?',
    options: [
      'Settling the family seating first',
      'Giving each family the same number of tables',
      'Leaving a spare table for latecomers',
    ],
    answerIndex: 0,
    answerLine:
      'The right answer is Settling the family seating first! The seating is where old grievances surface, so the decision is yours to make before the chart is drawn.',
    demoLine:
      'In WeddingWise the seating chart is published once and the People screen tells you who the wedding party is, so the families are settled before the chart goes out.',
    caption:
      'The seating mistake that hurts most is the one nobody decided. Settle the family seating before the chart is drawn, because the seating is where old grievances surface.\n\nIn WeddingWise the seating chart is published once, and the People screen tells you who the wedding party is before you place them.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/the-families-on-the-day',
    clips: ['seating', 'people'],
    guide: '/guides/day-of/the-families-on-the-day',
  },
  {
    id: 'day-of-change',
    hook: 'Getting married? A change three people answer differently becomes a scene.',
    question: 'How do you handle a last-minute change on the wedding day?',
    options: ['One named person holds the plan', 'The couple decides, whatever the hour', 'Each supplier fixes their own problems'],
    answerIndex: 0,
    answerLine:
      'The right answer is One named person holds the plan! Most last-minute problems are small, and the person with the kit and the numbers fixes them in a minute.',
    demoLine:
      'In WeddingWise the Approvals panel shows the decisions waiting for you and the Wedding Book prints the same decision, so a change on the day is recorded once.',
    caption:
      'Give the last-minute changes one owner. One named person holds the kit, the numbers and the plan, so a small problem is solved in a minute instead of in twenty.\n\nIn WeddingWise the Approvals panel shows the decisions waiting for you, and the Wedding Book prints the same decision, so a change is recorded once.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/wedding-day-emergency-kit',
    clips: ['approvals', 'timeline'],
    guide: '/guides/day-of/wedding-day-emergency-kit',
  },
  {
    id: 'programme-of-the-day',
    hook: 'Getting married? A programme with no owner is a day that runs itself.',
    question: 'What has to be in the programme of the wedding day?',
    options: ['The time, the line, the place, the owner', 'The ceremony, the reception and the party', 'The speeches, the first dance and the cake'],
    answerIndex: 0,
    answerLine:
      'The right answer is The time, the line, the place, the owner! Every moment of the day carries those, and a line with no owner is a line that slips.',
    demoLine:
      'In WeddingWise the timeline holds the run of the day and the Wedding Book prints it, so the programme you hand the family is the one you have.',
    caption:
      'A programme is a table, not a story. Every line of the day carries the time, the line, the place and the owner, because a moment with no owner is a moment that slips.\n\nIn WeddingWise the timeline holds the run of the day and the Wedding Book prints it, so the programme you hand the family is the one you have.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/the-wedding-day-timetable',
    clips: ['timeline', 'book'],
    guide: '/guides/day-of/the-wedding-day-timetable',
  },
  {
    id: 'website-guests-use',
    hook: 'Getting married? A website nobody opens is a reminder you send twice.',
    question: 'How do you make a wedding website the guests actually use?',
    options: ['One page with the times and the map', 'The whole story of the two of you', 'A separate page for every section'],
    answerIndex: 0,
    answerLine:
      'The right answer is One page with the times and the map! Guests read one thing on a phone, and the times are the part they get wrong.',
    demoLine:
      'In WeddingWise your wedding website shows the times, the venues with a map and the story, so the guests find what they need on one page.',
    caption:
      'Guests read one thing on a phone. Put the times, the place and the map on a single page, and send it with the reminder rather than hiding it deep in a site.\n\nIn WeddingWise your wedding website shows the times, the venues with a map and the story, and the settings screen is where you change it.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/what-guests-need-to-know',
    clips: ['website', 'website-settings'],
    guide: '/guides/day-of/what-guests-need-to-know',
  },
  {
    id: 'disposable-camera',
    hook: 'Getting married? The best photographs of the day are the ones nobody staged.',
    question: 'How do the guests take part in the wedding photos?',
    options: ['A disposable camera and a guest link', 'A group photo after the ceremony', 'A list of the shots you want'],
    answerIndex: 0,
    answerLine:
      'The right answer is A disposable camera and a guest link! The camera goes round the tables and the shots come back to you on their own.',
    demoLine:
      'In WeddingWise the disposable camera gives your guests a link with a QR code and the shots come back to the wedding website, so the guests are in the album.',
    caption:
      'Put a disposable camera on the tables, and plan the professional photographs as well. The professional photos come in three blocks, and the group portraits are the one that overruns, so give them a start time and a list.\n\nIn WeddingWise the disposable camera gives your guests a link with a QR code, and the shots come back to the wedding website.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/photography-timing-on-the-day',
    clips: ['camera', 'website'],
    guide: '/guides/day-of/photography-timing-on-the-day',
  },
  {
    id: 'moments-and-photos',
    hook: 'Getting married? The moments that matter are the ones nobody wrote down.',
    question: 'How do you plan the important moments and the photos?',
    options: ['Write the speeches and the shots down', 'Let the photographer decide the day', 'Leave the family groups to the day'],
    answerIndex: 0,
    answerLine:
      'The right answer is Write the speeches and the shots down! A list with the people named on it is what the photographer and the speakers work from.',
    demoLine:
      'In WeddingWise the People screen holds your wedding party and the Wedding Book prints the day and the photography plan, so the moments and the shots are written down in one place.',
    caption:
      'Write the moments down. Who speaks, in what order, and which family groups have to be in the photographs - a list with the names on it is what the photographer and the speakers work from.\n\nIn WeddingWise the People screen holds your wedding party, and the Wedding Book prints the day and the photography plan in one document.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/wedding-speeches-writing',
    clips: ['people', 'book'],
    guide: '/guides/planning/wedding-speeches-writing',
  },
  {
    id: 'rain-plan',
    hook: 'Getting married? A rain plan decided on the morning is not a plan.',
    question: 'What do you do if it rains on the wedding day?',
    options: ['Decide it in advance, with a named person', 'Check the forecast on the morning', 'Move the ceremony indoors on the day'],
    answerIndex: 0,
    answerLine:
      'The right answer is Decide it in advance, with a named person! The weather plan is a decision made days before, with a time to decide and a list of what moves.',
    demoLine:
      'In WeddingWise the emergency plan holds the contingency plans and the emergency contacts, so the rain plan is decided before the day and not on it.',
    caption:
      'The rain plan is a decision made days before, not on the morning. Name the person who decides, name the time it is decided, and write down what moves indoors and what is dropped.\n\nIn WeddingWise the emergency plan holds the contingency plans and the emergency contacts, so the rain plan is written before the day and everybody knows it.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/day-of/rain-and-heat-plan',
    clips: ['emergency', 'timeline'],
    guide: '/guides/day-of/rain-and-heat-plan',
  },
];
