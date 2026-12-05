/**
 * The topics of the app reels, part E: questions 41 to 50, for the vendors.
 *
 * The same rules as the first forty: the question is a question a working
 * vendor actually has, the answer is true and defensible, and the screen that
 * follows is the one that does the work the question is about.
 *
 * These ten are about running a business as a supplier - the services you
 * sell, the enquiries that arrive, the dates you hold, the money and the
 * other professionals you work with - so the clips come from the vendor
 * screens and not from the couple's screens.
 *
 * The answers come from our own guides, so a reel never says more than the
 * guide behind it says. The guide is the last line of the caption, and the
 * link is a real page of the corpus.
 *
 * `clips` are the 9:16 recordings of the app, in order. They run into each
 * other, so a reel that shows two screens does not need two full recordings.
 */
export const TOPICS_E = [
  {
    id: 'couple-checks',
    hook: 'Wedding photographer? A profile with no price is a profile nobody writes to.',
    question: 'What should a couple check before they book you?',
    options: ['Your services, prices and region', 'Your studio and your equipment', 'The number of followers you have'],
    answerIndex: 0,
    answerLine:
      'The right answer is Your services, prices and region! Couples filter by place and by service, so those three fields decide whether you appear at all.',
    demoLine:
      'In WeddingWise the service catalogue gives each service its own description, starting price and packages, so a couple can compare you without writing first.',
    caption:
      'A couple decides with facts before they decide with taste. They check what you offer and what it costs from, whether you cover their area and whether you are free on their date, and they ask for the package to be spelled out. Every one of those questions is easier to answer from a written record than from memory, and a supplier who answers them straight keeps the enquiry.\n\nIn WeddingWise the service catalogue gives each service its own description, starting price and packages, and your profile holds the region you cover, so the couple has the facts in front of them before they write.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/vendors/wedding-vendor-questions-to-ask',
    clips: ['vendor-services', 'vendor-profile'],
    guide: '/guides/vendors/wedding-vendor-questions-to-ask',
  },
  {
    id: 'booking-request-lost',
    hook: "Wedding DJ? A booking request you answer tomorrow is somebody else's booking.",
    question: 'How do you make sure you never lose a booking request?',
    options: ['Reply the same day, when you can', 'Answer fast and decide on the date', 'Wait to see if they write again'],
    answerIndex: 1,
    answerLine:
      'The right answer is Answer fast and decide on the date! A couple holding a date while you think will take the next one, so a booking request needs a decision rather than a reply.',
    demoLine:
      'In WeddingWise the requests inbox gathers couple enquiries, booking requests and planner assignments under one tab each, and every booking request shows the time left to answer.',
    caption:
      'A booking request is not an enquiry. The couple has already chosen you and asked you to hold a date, and they are holding it for you while you decide. Answer the same day, say yes or no with a reason, and put the date in your calendar the moment you accept, because a date nobody confirms is a date another supplier will confirm.\n\nIn WeddingWise the requests inbox gathers couple enquiries, booking requests and planner assignments under one tab each, so a request waiting for you cannot disappear into a general message thread.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/vendors/vendor-availability-and-season',
    clips: ['vendor-booking-requests', 'vendor-requests'],
    guide: '/guides/vendors/vendor-availability-and-season',
  },
  {
    id: 'many-enquiries',
    hook: 'Wedding caterer? Five enquiries in one week need a board, not five memories.',
    question: 'How do you handle several enquiries at once?',
    options: ['Reply to each one as it arrives', 'One board with a stage and a date', 'Handle the ones you like best'],
    answerIndex: 1,
    answerLine:
      'The right answer is One board with a stage and a date! An enquiry with no owner and no next date is not being worked, it is being thought about occasionally.',
    demoLine:
      'In WeddingWise the leads board gives every enquiry a stage, a recorded outcome and a next action, so five conversations at once do not become five forgotten ones.',
    caption:
      'The reason a quiet week turns into a missed wedding is not volume, it is memory. Give every enquiry the same three things: the stage it has reached, the outcome you recorded against it, and the next action with a date on it. Move the stage as soon as the conversation moves, and record the ones that went nowhere, because a lost enquiry with a reason is the cheapest research you will do.\n\nIn WeddingWise the leads board carries every enquiry with its stage, its recorded outcome and its next action, and the requests inbox feeds it.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/handling-enquiries-professionally',
    clips: ['vendor-leads', 'vendor-requests'],
    guide: '/guides/professionals/handling-enquiries-professionally',
  },
  {
    id: 'quote-includes',
    hook: 'Wedding planner? A quote with a price and no scope is only a price list.',
    question: 'What does a professional quote have to include?',
    options: ['The scope, the price and the terms', 'The price and the date', 'Your style and your experience'],
    answerIndex: 0,
    answerLine:
      'The right answer is The scope, the price and the terms! The scope is the product and the price is an expression of it, so anything not written down is an argument waiting to happen.',
    demoLine:
      'In WeddingWise the offer builder writes the line items, the optional packages and the terms into one offer with a valid-until date, so the couple sees what is included and what costs extra.',
    caption:
      'A quote has to carry four things: what is included, what is not, what is charged extra, and the terms of payment and cancellation. Write the exclusions out plainly, because a supplier who states clearly what they do not do is trusted with the rest of it. Keep the price separate from the adjectives, and put a date on the quote after which it no longer holds.\n\nIn WeddingWise the offer builder writes the line items, the optional packages and the terms into one offer with a valid-until date, and an accepted offer converts into the contract beside it.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/pricing-planning-services',
    clips: ['vendor-offers', 'vendor-documents'],
    guide: '/guides/professionals/pricing-planning-services',
  },
  {
    id: 'booking-calendar',
    hook: 'Wedding photographer? A date kept in your head is a date you double-book.',
    question: 'How do you run your bookings calendar?',
    options: ['A diary you update by hand', 'One calendar of held dates and free dates', 'Whatever your assistant remembers'],
    answerIndex: 1,
    answerLine:
      'The right answer is One calendar of held dates and free dates! A date is only held once it is written down against a deposit, and a calendar that shows both is what stops you saying yes twice.',
    demoLine:
      'In WeddingWise the calendar shows the dates you hold next to the dates you are free, so the answer you give a couple about availability is a fact rather than a promise to check.',
    caption:
      'Run the year on one calendar with two kinds of day: the dates you hold and the dates you are free. Block the days you cannot take, and let an accepted booking request place the wedding on the calendar itself. Confirm every held date with a deposit and a written payment schedule, because a booking without a deposit is a booking you can lose twice.\n\nIn WeddingWise the calendar shows the dates you hold next to the dates you are free, and accepting a booking request is what puts the wedding on it.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/budget/deposits-and-payment-schedule',
    clips: ['vendor-calendar', 'vendor-booking-requests'],
    guide: '/guides/budget/deposits-and-payment-schedule',
  },
  {
    id: 'trusted-profile',
    hook: 'Wedding florist? A beautiful profile with an empty region is found by nobody.',
    question: 'How do you build a professional profile that people trust?',
    options: ['Fill in every field the search touches', 'Upload more photographs', 'Rewrite the description each month'],
    answerIndex: 0,
    answerLine:
      'The right answer is Fill in every field the search touches! The municipality, the region and the services decide whether you appear at all, and a listing missing any of them is invisible without anyone noticing.',
    demoLine:
      'In WeddingWise the profile screen carries a completeness meter that lists the fields still missing, so the search finds you before the photographs do.',
    caption:
      'A listing is not a page you design, it is a set of fields that have to be right. The municipality, the region you cover and the services you actually offer are what the search reads, so a profile with beautiful photographs and an empty region is found by nobody. Completeness beats polish: fill in every field the search touches before you spend an evening on the gallery.\n\nIn WeddingWise the profile screen holds your business name, description, region, service radius and starting prices, and a completeness meter tells you which field is still empty.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/vendor-profile-and-marketplace-listings',
    clips: ['vendor-profile', 'vendor-portfolio'],
    guide: '/guides/professionals/vendor-profile-and-marketplace-listings',
  },
  {
    id: 'reviews-decide',
    hook: 'Wedding venue? Between three similar listings, the reviews decide it.',
    question: 'Why do the reviews decide who gets hired?',
    options: ['They are the only proof of past work', 'Couples write them in the morning', 'They raise your position in search'],
    answerIndex: 0,
    answerLine:
      'The right answer is They are the only proof of past work! A couple cannot test your work before they pay, so the reviews are the only evidence they will ever see.',
    demoLine:
      'In WeddingWise the reviews screen shows what couples wrote, the average score they gave you and how many wrote it, so you can read the pattern instead of guessing at it.',
    caption:
      'A couple cannot test your work before they pay, so they read what other couples wrote and decide from that. That is why a review is not decoration, and why the detail in it decides as much as the score: a review that names what happened is the one a couple trusts, and a business that answers the same question for every couple looks reliable before it looks impressive.\n\nIn WeddingWise the reviews screen shows what couples wrote, the average score and how many wrote it, and the same reviews sit on your public listing.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/vendors/vendor-reviews-and-references',
    clips: ['vendor-reviews', 'vendor-profile'],
    guide: '/guides/vendors/vendor-reviews-and-references',
  },
  {
    id: 'business-money',
    hook: 'Wedding planner? Revenue you cannot see on a Monday is revenue you cannot plan.',
    question: 'How do you keep an eye on the money of the business?',
    options: ['A spreadsheet you update each month', 'One view of what is owed and coming', 'The bank balance, checked once a week'],
    answerIndex: 1,
    answerLine:
      'The right answer is One view of what is owed and coming! Money in the bank and money owed to you are different things, and only one list tells you which bookings are still unpaid.',
    demoLine:
      'In WeddingWise the dashboard shows this month against your target, the invoices still outstanding and the weddings in the next seven days, so you know where you stand before you take another date.',
    caption:
      'A vendor reads the money in one place: what came in this month against the target you set, what is still owed to you and by which client, and which bookings are still waiting on a deposit. Read it monthly rather than daily, because a weekly reading of the same numbers produces anxiety instead of information. An invoice past its date is a conversation, not a bad feeling.\n\nIn WeddingWise the dashboard shows this month against your target, the outstanding invoices and the weddings in the next seven days, and the financial workspace keeps the offers, contracts and invoices behind them.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/vendor-analytics-and-performance',
    clips: ['vendor-financials', 'vendor-dashboard'],
    guide: '/guides/professionals/vendor-analytics-and-performance',
  },
  {
    id: 'ai-help',
    hook: 'Wedding vendor? Reading your own numbers should not take an evening.',
    question: 'How can AI help a wedding professional?',
    options: ['It writes your contracts for you', 'It answers questions about your live numbers', 'It finds couples for you automatically'],
    answerIndex: 1,
    answerLine:
      'The right answer is It answers questions about your live numbers! Ask it what your pipeline looks like or what your revenue did this month, and it answers from your own records instead of a copy you pasted.',
    demoLine:
      'In WeddingWise the AI assistant works from the page you are on and from your business data, so a question about your bookings, your pipeline or your revenue comes back in a sentence.',
    caption:
      'The useful part of AI in this trade is not writing, it is reading. The numbers you would otherwise assemble by hand - how many leads are at which stage, how much came in this month, which invoices are overdue - are the numbers an assistant can answer in a sentence, grounded in your own records. What it writes still goes out under your name, so the judgement stays yours.\n\nIn WeddingWise the AI assistant works from the page you are on and from your business data, so you can ask about your pipeline, your bookings or your revenue without exporting anything.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/getting-more-wedding-clients',
    clips: ['vendor-ai', 'vendor-dashboard'],
    guide: '/guides/professionals/getting-more-wedding-clients',
  },
  {
    id: 'b2b-collaboration',
    hook: 'Wedding planner? The weddings you are never invited to are worth chasing.',
    question: 'How do you find new collaborations with other professionals?',
    options: ['Advertise to couples yourself', 'Take the assignments planners send you', 'Wait for a referral from a friend'],
    answerIndex: 1,
    answerLine:
      'The right answer is Take the assignments planners send you! A planner sourcing on your behalf is making a promise about you to a couple you have not met, and that is worth more than an advert.',
    demoLine:
      'In WeddingWise the business-to-business screen collects the planner invitations with the wedding, the date and the budget, and you answer with an interest or a quote in the same thread.',
    caption:
      'Planners source constantly and they need people they can trust without a trial run. Decide deliberately whether you work with planners and on what terms - direct to the couple or at a planner rate, how long your quote is valid, who chases the balance - and put those terms where a planner can read them. A planner who is answered quickly with a clear quote comes back with the next wedding.\n\nIn WeddingWise the business-to-business screen gathers the planner invitations with the wedding, the date and the budget, and you move each one from interested to quoted, negotiating or booked inside the same thread.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-vendor-management',
    clips: ['vendor-b2b', 'vendor-offers'],
    guide: '/guides/professionals/planner-vendor-management',
  },
];
