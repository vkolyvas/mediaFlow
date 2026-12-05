/**
 * The topics of the app reels, part D: questions 31 to 40, for the planners.
 *
 * The same rules as the first thirty: the question is a question a working
 * planner actually has, the answer is true and defensible, and the screen
 * that follows is the one that does the work the question is about.
 *
 * These ten are about the professional side of the workspace - the book of
 * weddings, the tasks, the enquiries, the leads, the meetings, the money and
 * the people - so the clips come from the planner screens and not from the
 * couple's screens.
 *
 * The answers come from our own guides, so a reel never says more than the
 * guide behind it says. The guide is the last line of the caption, and the
 * link is a real page of the corpus.
 *
 * `clips` are the 9:16 recordings of the app, in order. They run into each
 * other, so a reel that shows two screens does not need two full recordings.
 */
export const TOPICS_D = [
  {
    id: 'weddings-at-once',
    hook: 'Plan weddings for a living? Five weddings at once without one view is five emergencies.',
    question: 'How many weddings can you run at the same time without chaos?',
    options: ['A fixed number per season', 'Whatever your view can show at once', 'As many as you can remember'],
    answerIndex: 1,
    answerLine:
      'The right answer is Whatever your view can show at once! A planner forgets a wedding when it is not in front of them, not when the season is busy.',
    demoLine:
      'In WeddingWise the portfolio screen shows every wedding with its date, venue, progress and last activity, so you work one book instead of eleven tabs.',
    caption:
      'The number of weddings you can run is set by your view, not by your energy. One screen that shows every wedding, where it stands and when you last touched it, is what keeps the season calm - a list in your head is a list that fails in June.\n\nIn WeddingWise the portfolio screen shows every wedding with its date, venue, progress and last activity, and you sort the book by what needs attention rather than by what comes next.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/managing-multiple-weddings-at-once',
    clips: ['planner-weddings', 'planner-portfolio'],
    guide: '/guides/professionals/managing-multiple-weddings-at-once',
  },
  {
    id: 'wedding-tasks-organised',
    hook: 'Plan weddings for a living? A task without an owner is a wish.',
    question: 'How do you organise the tasks of each wedding?',
    options: ['A separate list for each wedding', 'A single list with owner and date', 'Tasks that live in your head'],
    answerIndex: 1,
    answerLine:
      'The right answer is A single list with owner and date! Every row names the outcome, the owner and the day, and the deadlines count back from the wedding date.',
    demoLine:
      'In WeddingWise the task inbox holds the tasks of every wedding in one place, grouped by overdue, today, this week and later.',
    caption:
      'A task list is only worth reading if every row has a title that names the outcome, an owner and a date. Keep one list across every wedding, write the deadlines backwards from the wedding date, and clear it every week instead of letting finished work pile up as evidence of busyness.\n\nIn WeddingWise the task inbox holds the tasks of every wedding in one place, grouped by overdue, today, this week and later, so the week is worked from a single list.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-task-management',
    clips: ['planner-tasks', 'planner-weddings'],
    guide: '/guides/professionals/planner-task-management',
  },
  {
    id: 'enquiries-tracked',
    hook: 'Plan weddings for a living? An enquiry in your inbox is answered two days late.',
    question: 'How do you keep track of every new enquiry?',
    options: ['Answer it from your email inbox', 'A shared list where each enquiry is recorded', 'Reply on the same day the couple writes'],
    answerIndex: 1,
    answerLine:
      'The right answer is A shared list where each enquiry is recorded! The record is what separates a practice from a busy person, because an enquiry that lives only in an inbox is answered late by somebody who has forgotten it.',
    demoLine:
      'In WeddingWise the CRM holds the enquiries, the requests and the leads in one place, so accepting one turns it into a lead and the record is where the next person will find it.',
    caption:
      'Every enquiry needs a place and a record. Reply in the hour, establish the date, the budget and the shape of the help wanted before you quote anything, then write the answer down where the next person can find it - an enquiry that lives only in an inbox is one that gets answered two days late by someone who has forgotten everything.\n\nIn WeddingWise the CRM holds the enquiries, the requests and the leads in one place, and accepting one turns it into a lead with the conversation attached.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/handling-enquiries-professionally',
    clips: ['planner-requests', 'planner-leads'],
    guide: '/guides/professionals/handling-enquiries-professionally',
  },
  {
    id: 'lead-to-contract',
    hook: 'Plan weddings for a living? A lead without a stage is one you forget.',
    question: 'What is the right path from the first lead to a signed contract?',
    options: ['Reply, discovery call, proposal, signature', 'Send the price first, sign the rest later', 'Start work when the couple asks you to'],
    answerIndex: 0,
    answerLine:
      'The right answer is Reply, discovery call, proposal, signature! The proposal that states the scope beside the price is what turns interest into a signed engagement.',
    demoLine:
      'In WeddingWise the lead board moves each enquiry through discovery, offer and negotiation, and a won lead converts into the wedding where the contract is signed.',
    caption:
      'The path that works is short and the same every time: a reply inside the hour that confirms what you understood, a discovery conversation that establishes the budget and the date before anything else, a proposal that states the scope beside the price, and a follow-up that is scheduled rather than sent by feeling.\n\nIn WeddingWise the lead board moves each enquiry through discovery, offer and negotiation, and a won lead converts into the wedding where the contract is signed.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-offers-and-enquiries',
    clips: ['planner-leads', 'planner-contracts'],
    guide: '/guides/professionals/planner-offers-and-enquiries',
  },
  {
    id: 'meeting-rhythm',
    hook: 'Plan weddings for a living? Couples who hold the plan stop being clients.',
    question: 'How do you run your meetings with couples?',
    options: ['Whenever the couple asks for one', 'A fixed rhythm, with the notes written', 'Only when there is bad news'],
    answerIndex: 1,
    answerLine:
      'The right answer is A fixed rhythm, with the notes written! A couple should know the state of the plan without holding the plan themselves.',
    demoLine:
      'In WeddingWise the meetings calendar holds every meeting with its notes and its client notes, so the rhythm is fixed and what was agreed is written down.',
    caption:
      'The meeting rhythm is what keeps a wedding on track. Hold it at the same intervals, write down what was agreed, give every supplier one briefing rather than letting them each hear it from the couple, and price a change the same week you agree it. The test is simple: does the couple know the state of the plan without holding the plan?\n\nIn WeddingWise the meetings calendar holds every meeting with its notes and its client notes, so what was agreed is on the record and not in anybody\'s memory.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-client-management',
    clips: ['planner-meetings', 'planner-home'],
    guide: '/guides/professionals/planner-client-management',
  },
  {
    id: 'follow-ups-automated',
    hook: 'Plan weddings for a living? A follow-up you must remember is one you will miss.',
    question: 'How do you stop forgetting the follow-ups?',
    options: ['A note on your desk', 'Automate the steps that are always the same', 'Ask the couple to chase you'],
    answerIndex: 1,
    answerLine:
      'The right answer is Automate the steps that are always the same! If the correct response to an event is always the same, automate it, and if it depends on judgement, write it as a task with a name on it.',
    demoLine:
      'In WeddingWise an automation watches for a trigger such as a new accepted enquiry or a wedding date approaching, then sends the email and creates the task for you.',
    caption:
      'Automate the parts of the workflow where the correct response is always the same, and keep the parts that need judgement as named tasks. A follow-up that depends on you remembering it is a follow-up that arrives late, and a follow-up that is written down as a rule never does.\n\nIn WeddingWise an automation watches for a trigger such as a new accepted enquiry, a consultation booked or a wedding date approaching, then sends the email and creates the task without you.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-templates-and-automation',
    clips: ['planner-automations', 'planner-tasks'],
    guide: '/guides/professionals/planner-templates-and-automation',
  },
  {
    id: 'team-before-season',
    hook: 'Plan weddings for a living? A team you hire in June was never chosen.',
    question: 'How do you organise your team before a wedding?',
    options: ['Hire as many people as the season needs', 'Each person gets a role and a wedding', 'Let everyone work on every wedding'],
    answerIndex: 1,
    answerLine:
      'The right answer is Each person gets a role and a wedding! A wedding with no named owner is a wedding nobody is preparing, and a team with no scope argues about everything.',
    demoLine:
      'In WeddingWise the team screen invites each planner with a role and assigns them a wedding and a scope, so the plan is shared before the week arrives.',
    caption:
      'The team is decided in the quiet months, not in the season. Give each person a role, one wedding and a clear scope, and decide in advance which wedding you can refuse when it does not fit. A business with no pipeline in February has no summer in June, and a business with no assigned scope has no Saturday.\n\nIn WeddingWise the team screen invites each planner with a role, and assigns them a wedding and a scope, so everybody knows what they own before the week begins.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/running-a-planning-business',
    clips: ['planner-team', 'planner-weddings'],
    guide: '/guides/professionals/running-a-planning-business',
  },
  {
    id: 'professional-proposal',
    hook: 'Plan weddings for a living? A proposal without the scope is a price list.',
    question: 'How do you write a professional proposal?',
    options: ['State what is included and what costs extra', 'Send a price list and a thank-you note', 'Describe your style and your experience'],
    answerIndex: 0,
    answerLine:
      'The right answer is State what is included and what costs extra! The pricing conversation is the scope conversation, and a scope that is not written down is a promise you cannot hold.',
    demoLine:
      'In WeddingWise the offer builder writes the scope and the price into an offer that sits beside the contract, so what you promised and what it costs stay together.',
    caption:
      'A proposal is accepted when the scope is written down: what is included, what is not, what is charged extra and on what terms. Whatever the pricing model - a percentage of the budget, a flat fee or a day rate - the couple is buying a scope, and the scope is what the proposal has to say.\n\nIn WeddingWise the offer builder writes the scope and the price into an offer beside the contract, so what you promised and what it costs are never two different documents.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/pricing-planning-services',
    clips: ['planner-offers', 'planner-contracts'],
    guide: '/guides/professionals/pricing-planning-services',
  },
  {
    id: 'invoices-and-payments',
    hook: 'Plan weddings for a living? An invoice nobody chases is a wedding you paid for.',
    question: 'How do you keep track of invoices and payments?',
    options: ['A spreadsheet you update each month', 'One list of what is owed', 'Whatever each couple remembers to pay'],
    answerIndex: 1,
    answerLine:
      'The right answer is One list of what is owed! An invoice fails when a due date passes and nobody agreed who chases, so the list needs a date and a state.',
    demoLine:
      'In WeddingWise the invoice workspace lists every invoice across your weddings with its state and what is still due, next to the contract that promised it.',
    caption:
      'A contract is the scope in writing and an invoice is the request for money, and they fail for different reasons. Write the scope, the total, the deposit, the balance and the cancellation terms into one document, sign it before any work starts, and decide in advance who chases a due date that has passed.\n\nIn WeddingWise the invoice workspace lists every invoice across your weddings with its state and what is still due, and shows the overdue ones on their own filter.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/planner-contracts-and-invoices',
    clips: ['planner-invoices', 'planner-contracts'],
    guide: '/guides/professionals/planner-contracts-and-invoices',
  },
  {
    id: 'portfolio-that-sells',
    hook: 'Plan weddings for a living? Twenty good photographs do not sell your work.',
    question: 'How do you build a portfolio that brings you new clients?',
    options: ['Publish the best twenty images', 'Publish whole projects, not single photos', 'Wait until you have won an award'],
    answerIndex: 1,
    answerLine:
      'The right answer is Publish whole projects, not single photos! A portfolio shows the range of your work, and only that tells a couple whether you can do their wedding.',
    demoLine:
      'In WeddingWise the profile a couple sees carries your bio, your gallery, your specialties and the area you work, so the right enquiry reaches you.',
    caption:
      'A portfolio and a gallery of highlights are different things. Publish whole projects, describe each one with the facts a couple needs to judge it, and keep your categories and your locations current so the right enquiry reaches you and not just more enquiries.\n\nIn WeddingWise the profile a couple sees carries your bio, your gallery, your specialties and the area you work, and every enquiry it brings lands in your requests list.\n\nStart free at weddingwise.gr\nFull guide: https://weddingwise.gr/guides/professionals/how-vendors-should-present-a-portfolio',
    clips: ['planner-home', 'planner-inquiries'],
    guide: '/guides/professionals/how-vendors-should-present-a-portfolio',
  },
];
