/**
 * The topics of the app reels, part C: questions 26 to 30.
 *
 * The same rules as the first twenty-five: the question is a question a
 * couple actually has, the answer is true and defensible, and the screen
 * that follows is the one that does the work the question is about.
 *
 * The answers come from our own guides, so a reel never says more than the
 * guide behind it says. The guide is the last line of the caption, and the
 * link is a real page of the corpus.
 *
 * `clips` are the 9:16 recordings of the app, in order. They run into each
 * other, so a reel that shows two screens does not need two full recordings.
 */
export const TOPICS_C = [
  {
    id: 'wedding-theme',
    hook: 'Getting married? A theme chosen on the day is not a theme.',
    question: 'How do you choose the right wedding theme?',
    options: [
      'Copy the theme you saw online',
      'Start from your own vision, not a trend',
      'Let the venue choose the theme for you',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is Start from your own vision, not a trend! A theme you can explain is a theme every supplier can follow.',
    demoLine:
      'In WeddingWise the Vision screen holds the styles you pick and your own story, so the theme is written down before anything is booked.',
    caption:
      'The theme comes before the decoration, the flowers and the invitations. Pick the style that matches the day you want, write down why you like it, and everything else is checked against it.\n\nIn WeddingWise the Vision screen holds the styles you pick and your own story, and the same style drives the vendor suggestions and the template of your wedding website.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/wedding-styles-and-concepts',
    clips: ['vision', 'website'],
    guide: '/guides/planning/wedding-styles-and-concepts',
  },
  {
    id: 'wedding-looks-like-you',
    hook: 'Getting married? A wedding that looks like nobody is a wedding you did not choose.',
    question: 'How do you make a wedding that looks like you?',
    options: [
      'The full package the venue offers',
      'Choose every detail yourself, from your taste',
      'What the last wedding you attended had',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is Choose every detail yourself, from your taste! The menu, the music and the shots are what people remember.',
    demoLine:
      'In WeddingWise the creative plan holds your menu, the music requests and the shot list, so the day is built from your choices and not from a package.',
    caption:
      'The day looks like you when the details are yours. Choose the menu, the music and the shots on purpose, and write down what each supplier has to deliver, because a package is a starting point and not a wedding.\n\nIn WeddingWise the creative plan holds the menu, the music requests and the shot list in one place, and the Wedding Book is where you see what is still missing.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
    clips: ['creative', 'book'],
    guide: '/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
  },
  {
    id: 'colours-before-decoration',
    hook: 'Getting married? Choosing the decoration before the theme means repainting it later.',
    question: 'What is the right order to pick the colours and the decoration?',
    options: [
      'The decoration first, the colours after',
      'The theme, then the colours, then the decoration',
      'Whatever the florist can get that month',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is The theme, then the colours, then the decoration! The colours decide what the decoration can be, and the theme decides the colours.',
    demoLine:
      'In WeddingWise the Vision screen holds the style you chose and your own words about the day, and the vendor search matches suppliers to that style.',
    caption:
      'Pick the theme, then the colours, then the decoration. The colours limit what the decoration can be, and the theme is the one decision nothing later can be checked against.\n\nIn WeddingWise the Vision screen holds the style you chose and your own words about the day, and the vendor search uses that style to match suppliers to your aesthetic.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/wedding-styles-and-concepts',
    clips: ['vision', 'vendors'],
    guide: '/guides/planning/wedding-styles-and-concepts',
  },
  {
    id: 'decoration-budget',
    hook: 'Getting married? Decoration is where the budget goes, and the easiest part to double.',
    question: 'How do you stop the decoration from blowing the budget?',
    options: [
      'Cut the guest list to pay for it',
      'Decide what matters, then spend there',
      'Ask the venue to include the decoration',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is Decide what matters, then spend there! Decoration has a floor, so the money goes where the day is actually seen.',
    demoLine:
      'In WeddingWise the budget screen shows what each category costs and what is left, so you can see the decoration before you commit to it.',
    caption:
      'Decoration is where a budget quietly doubles, because every item is small and there are many of them. Decide which two or three things people will remember, spend there, and cut the rest before you commit.\n\nIn WeddingWise the budget screen shows what each category costs and what is left, so the decoration is a number you can see and change.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/budget/cheap-ideas-that-do-not-look-cheap',
    clips: ['budget', 'financial'],
    guide: '/guides/budget/cheap-ideas-that-do-not-look-cheap',
  },
  {
    id: 'wedding-ideas-organised',
    hook: 'Getting married? An idea without a place is an idea you find again next year.',
    question: 'How do you keep every idea of your wedding organised?',
    options: [
      'A separate note for every supplier',
      'One book where every idea has a place',
      'A folder of screenshots on your phone',
    ],
    answerIndex: 1,
    answerLine:
      'The right answer is One book where every idea has a place! An idea without a place is an idea you find again a year later.',
    demoLine:
      'In WeddingWise the Wedding Book holds what is done, what is still missing and the documents, so every idea and every decision has one place.',
    caption:
      'Keep every idea in one place. The menu a guest liked, the song, the photographer you liked, the note about the venue - an idea without a place is an idea you find again a year later.\n\nIn WeddingWise the Wedding Book holds the progress of the wedding, the items still missing and the documents, so nothing lives in a note you will never open again.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
    clips: ['book', 'checklist'],
    guide: '/guides/planning/how-to-plan-a-wedding-from-start-to-finish',
  },
];
