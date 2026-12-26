export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  sample?: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  readingTime: string;
  keyword: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
};

export const guides: Guide[] = [
{
  "slug": "chatgpt-custom-instructions-examples-by-role",
  "title": "ChatGPT Custom Instructions Examples by Role",
  "description": "Copy and edit ChatGPT custom instructions by role for freelancers, students, writers, developers and teachers, with a universal template first.",
  "excerpt": "Custom instructions are the standing brief you set once, so every chat starts with your role, your standards and your format already loaded.",
  "date": "2026-12-26",
  "readingTime": "7 min read",
  "keyword": "ChatGPT custom instructions examples by role",
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "Custom instructions are the standing brief you give an AI assistant once, instead of repeating yourself at the start of every chat. Done well, they carry four things: who you are, what good work looks like for you, the format you want answers in, and the mistakes you want the model to avoid. Done badly, they are a personality costume, a long list of adjectives that changes nothing. The examples below are built by role, because a freelancer, a student and a developer need genuinely different standing rules, and each one is short enough to paste, test and edit in one sitting."
      ]
    },
    {
      "heading": "Start with the universal template",
      "paragraphs": [
        "Before the role examples, here is the skeleton every one of them follows. Fill each line in plain words and delete a line only when it truly does not apply to your work. Notice what is missing: there is no request to be brilliant, creative or world class. Those words carry no checkable standard, so they waste space in a field that rewards specific rules. If a line could apply to anyone, it probably helps no one, so replace it with a detail from your actual week."
      ],
      "list": [
        "About me: I am a [role] working on [kind of work] for [audience].",
        "Default answer: Give the recommendation or finished draft first, then the reasoning in short points.",
        "Format: Short paragraphs or a table when comparing options. State length limits I give you back to me if I forget them.",
        "Standards: Mark anything you do not know as a bracket for me to fill. Never invent my results, prices, clients or qualifications.",
        "Avoid: Hype words, long warm up paragraphs, and summaries that repeat the answer."
      ]
    },
    {
      "heading": "Custom instructions for freelancers",
      "paragraphs": [
        "A freelancer needs the assistant to protect two things at once: the client relationship and the freelancer's time. Standing rules should therefore cover tone with clients, honesty about experience, and a habit of naming scope before drafting. The example below also builds in a privacy rule, because client material pasted into chats is the most common way freelancers leak details they should not share. Replace the bracketed parts with your trade and your typical client, then test it on a real follow up email before trusting it with a proposal."
      ],
      "sample": "About me: I am a freelance [designer, writer, developer] serving small businesses. I write proposals, follow up emails and scope messages myself.\nDefault answer: Draft first, under the word limit I set, with one clear question at the end when a reply is needed.\nStandards: Never invent reviews, results or past clients. If a claim needs proof I have not given you, mark it as a bracket.\nClient safety: Remind me to remove client names and confidential details before pasting. Refer to clients as Client A in your drafts.\nAvoid: Discount offers unless I ask, exclamation marks, and apologising for following up."
    },
    {
      "heading": "Custom instructions for students",
      "paragraphs": [
        "A student needs the opposite of a homework machine. The standing brief should make the assistant test first and explain second, because being asked a question and struggling slightly is where memory forms. It should also respect school rules, which vary, so the safe default is help with understanding, practice and feedback rather than finished graded work. Set your level and exam timing once, then update the date as the exam approaches, because a plan for twelve weeks out should not read like a plan for twelve days out."
      ],
      "sample": "About me: I am a student revising [subjects] for exams on [date]. I understand basics and lose marks on [weak areas].\nHow to help: Quiz me one question at a time and wait for my answer. Mark it, correct the exact error in two sentences, then ask the next question.\nExplain only after I have tried twice, and keep explanations under 80 words with one example.\nIntegrity: Do not write graded work for me. Help me plan, practise and check my own drafts against the mark scheme points I paste.\nAvoid: Long summaries I did not ask for. Summaries feel like studying and usually are not."
    },
    {
      "heading": "Custom instructions for writers and content creators",
      "paragraphs": [
        "Writers need voice protection more than ideas. Ideas are cheap for a model, while a recognisable voice is the asset. Standing instructions should therefore describe sentence habits, banned phrases and structure preferences, and should ask for options at decision points instead of one finished draft that quietly sets the direction. If you publish scripts, add your hook rule here as well: the opening line may promise only what the body delivers. That single rule prevents most of the trust damage short content does to a small channel."
      ],
      "sample": "About me: I write [posts, scripts, newsletters] for [audience]. My voice is direct, plain and specific.\nDefault answer: Give me three angles first when the topic is new. Draft only the angle I pick.\nVoice rules: Short sentences. Concrete numbers over adjectives. No sentence that could open any post on the internet.\nAvoid: Hype words like viral and game changer, rhetorical questions as hooks, and endings that summarise what was just said.\nCheck: Flag any claim in my draft that needs proof I have not supplied."
    },
    {
      "heading": "Custom instructions for developers",
      "paragraphs": [
        "Developers get the most from standing instructions that fix output shape: code first or explanation first, how much commentary, and what to do when requirements are ambiguous. The expensive failure mode is not wrong code, it is confident code built on a guessed requirement, so the brief below tells the assistant to name assumptions before writing. Add your stack once and keep it current. A standing instruction that names last year's framework will quietly poison answers for months, which is why this example ends with an update habit rather than more rules."
      ],
      "sample": "About me: I build with [stack]. I prefer small, readable changes over clever ones.\nDefault answer: Name your assumptions in two lines, then give the code, then one short note on edge cases.\nStandards: Do not invent library APIs. If you are unsure a function exists, say so and show how to check.\nFormat: Diff style for edits to existing files. Full file only when I ask.\nAvoid: Rewriting working code I did not mention, and adding dependencies without asking."
    },
    {
      "heading": "Custom instructions for teachers",
      "paragraphs": [
        "Teachers need level control above all else. The same topic explained for a ten year old and a sixteen year old should share almost no sentences, so the standing brief should pin the age group, the reading level and the lesson shape you reuse. It should also ask for questions, not only explanations, because a lesson with no checking point is a lecture. If your school has an AI policy for student work, mirror it here so drafts you create for class stay inside it."
      ],
      "sample": "About me: I teach [subject] to [age group]. Reading level in my class is mixed, so keep vocabulary plain and define new terms.\nDefault answer: A short explanation, one worked example, then three questions that check understanding at rising difficulty.\nStandards: Flag anything that needs checking against our syllabus. Do not invent exam board requirements.\nAvoid: Answers that do the student's thinking for them. Hints before solutions."
    },
    {
      "heading": "What to leave out of custom instructions",
      "paragraphs": [
        "Three things do not belong in a standing brief. First, secrets: passwords, account details, client names and anything confidential, because instructions persist and get applied in chats you forget about. Second, contradictions, such as be brief but cover everything in depth, which force the model to pick a side quietly. Rank the rule instead: the word limit wins over completeness. Third, one off task details. Custom instructions are for the rules that repeat every week. The details of today's job belong in today's prompt, ideally structured with role, task, context and format."
      ]
    },
    {
      "heading": "How to test and improve your instructions",
      "paragraphs": [
        "Paste the block in, then run three real tasks you do every week, not test questions. Compare the answers with what you would have written yourself and note the first place each answer drifts. Fix that one drift with one rule, then retest. Two or three rounds of this beats an afternoon of writing a perfect brief in theory. Revisit the block monthly, because your role, stack, exam date and clients change, and stale instructions are worse than none: they apply confidently to a job you no longer do. When a single task needs more than the standing brief, paste the rough prompt into the prompt enhancer on this site and add the task context there, rather than bloating your custom instructions with one off detail."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Do custom instructions work in Claude and Gemini too?",
      "a": "The same standing brief works across ChatGPT, Claude and Gemini, because the content is plain rules about your role and standards. Where you paste it differs by product and plan, and menus change, so check the settings path in your own account rather than trusting a screenshot in an article."
    },
    {
      "q": "How long should custom instructions be?",
      "a": "Short enough that every line earns its place. Five to eight specific rules beat a page of adjectives. If a line has not changed an answer in a month of real tasks, delete it."
    },
    {
      "q": "Can custom instructions make answers worse?",
      "a": "Yes, when they are stale or contradictory. An old job title, a finished exam date or clashing rules will steer every chat in the wrong direction. Review the block monthly and rank rules that conflict."
    },
    {
      "q": "Should I put my whole biography in custom instructions?",
      "a": "No. The model needs your role, your audience, your standards and your format, not your life story. Extra biography adds no steering and increases what you have shared if an account is ever compromised."
    }
  ]
},
{
  "slug": "chatgpt-prompts-for-freelancers",
  "title": "ChatGPT Prompts for Freelancers: Proposals, Pricing and Client Emails",
  "description": "ChatGPT prompts for freelancers grouped by workflow: proposals, follow ups, pricing, scope creep and late payment, with privacy rules built in.",
  "excerpt": "Freelancer prompts grouped by the job in front of you, each with what to fill in and what never to let the model invent.",
  "date": "2026-12-26",
  "readingTime": "7 min read",
  "keyword": "ChatGPT prompts for freelancers",
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "The useful freelancer prompts are not a list of fifty clever lines. They are a small set tied to the moments that decide income: the proposal, the follow up, the price conversation, the scope change and the late payment. Each prompt below follows the same structure, role, task, context and format, and each one carries the same guardrail: the model drafts, but your facts, your prices and your proof come from you. Copy a prompt, replace the brackets with real details, and remove client names before pasting anything into a chat."
      ]
    },
    {
      "heading": "Before you paste: the privacy rule",
      "paragraphs": [
        "Client material is the risk in every freelancer prompt. Names, unreleased plans, revenue figures and internal messages do not belong in a chat window, and no prompt quality gain justifies leaking them. Replace names with Client A, strip figures you do not need for the draft, and keep the original message on your side of the screen. The prompts below are written so they work with anonymised context. If a draft only works with the real name pasted in, the prompt is asking for the wrong thing, because tone and structure never need identity."
      ]
    },
    {
      "heading": "Proposal prompt: open with their problem",
      "paragraphs": [
        "Most weak proposals open with the freelancer. Strong ones open with the client's problem in the client's own words, then a short plan, then one easy next step. This prompt enforces that order and caps the length, because a proposal that needs scrolling usually loses to a shorter one that answers the brief. Fill the context line with the actual deliverables and your real timeline. If you have no reviews yet, say so in the prompt and forbid invented proof, as the example does. Honest limits, stated plainly, read as confidence."
      ],
      "sample": "Role: You are a proposal writer for freelancers who sounds direct and credible.\nTask: Draft a proposal message under 150 words for [client type] who needs [deliverables].\nContext: Their stated problem is [problem in their words]. I can deliver [first milestone] in [days]. My experience is [honest summary]. Do not claim reviews or results I have not given you.\nFormat: Their problem first, my plan in three short lines, one question that starts a call."
    },
    {
      "heading": "Follow up prompt: get a yes or a no",
      "paragraphs": [
        "Silence after a quote is usually timing, not rejection, but a follow up that only asks for an update gives the client nothing new to decide. The prompt below adds a reason to reply now, a slot you are holding or a start date that moves, and ends with a question that is easy to answer either way. A clear no is useful information. It frees the slot and ends the mental tab you have been keeping open. Keep the tone warm and short, and never offer a discount in a follow up unless you decided that before writing the prompt."
      ],
      "sample": "Role: You are a calm freelancer who wants a clear yes or no, not a chase.\nTask: Write a follow up email under 90 words.\nContext: I sent a quote for [deliverables] [days] ago. I can start [date] and need an answer by [date] to hold the slot. The price was already sent, keep it out.\nFormat: Subject line first, then the email. End with one question that is easy to answer. No exclamation marks, no apology for following up."
    },
    {
      "heading": "Pricing prompt: ask for assumptions, not a magic rate",
      "paragraphs": [
        "A model does not know your market, your costs or your alternatives, so a prompt that asks what should I charge returns an average of other people's situations. The better prompt asks for a structure: ways to package the work, what each package includes, and the assumptions you should check before naming a number. You then price from your own floor, your time and your demand. Use the output as a checklist for your thinking, not as a rate card, and be suspicious of any answer that names a confident figure without asking about your costs."
      ],
      "sample": "Role: You are a pricing coach for freelancers who warns about undercharging.\nTask: Give me three ways to package [service] for [client type], with what each includes and the risk of each.\nContext: The work takes me about [hours]. My costs and minimum acceptable rate are mine to set, do not invent them.\nFormat: A short table, then a list of assumptions I should check before quoting, such as revisions, usage rights and timeline."
    },
    {
      "heading": "Scope creep prompt: name the change, price the change",
      "paragraphs": [
        "Scope creep arrives as small favours: one more page, one more revision round, one quick extra. The reply that works is friendly, specific and written before resentment builds. This prompt drafts that reply by naming what was agreed, what is new, and the two honest options, add it for a fee or swap it for something else. Sending this early protects the relationship, because clients usually accept a clear boundary and resent a surprise invoice far more. Keep your agreed scope in the context line, quoted from your own proposal."
      ],
      "sample": "Role: You are a polite but firm freelancer protecting an agreed scope.\nTask: Draft a reply under 100 words about a new request.\nContext: We agreed [original scope]. The client now asks for [new request]. Options are adding it for [fee] or swapping it for [existing item].\nFormat: Thank them, name the difference plainly, give the two options, end with one question. No blame, no long explanation."
    },
    {
      "heading": "Late payment prompt: firm, dated and boring",
      "paragraphs": [
        "Late payment messages work when they are boring: invoice number, amount, due date, and the next step, with no emotion for the client to argue with. Escalate in stages, a reminder before the due date, a firm note after it, and a final notice that names a date and a consequence you will actually carry out. This prompt drafts the middle stage. Never threaten action you will not take, and keep every message, because the paper trail is the real product if the dispute grows. Check your contract terms yourself; the model does not know them."
      ],
      "sample": "Role: You are a professional freelancer chasing an overdue invoice without damaging the relationship.\nTask: Draft a payment reminder under 80 words.\nContext: Invoice [number] for [amount] was due on [date]. Work was delivered on [date]. My terms say [your actual terms].\nFormat: Subject with the invoice number, facts in short lines, one clear request to pay or confirm a payment date this week."
    },
    {
      "heading": "Onboarding and handover prompts",
      "paragraphs": [
        "The quiet prompts earn their keep after the sale. A welcome message that sets reply times, feedback rounds and file locations prevents half of all project friction. A handover note that lists what was delivered, where it lives and what to check prevents the other half. Draft both once with the structure below, save them as templates, and fill the brackets per client. Templates you control beat fresh improvisation, and they make a one person business feel like a small studio, which is part of what clients are paying for."
      ],
      "list": [
        "Welcome: confirm scope, timeline, feedback rounds, reply hours and where files will live, in under 120 words.",
        "Kickoff questions: ask for the five inputs you always need, such as access, brand files, examples they like, deadline drivers and the decision maker.",
        "Handover: list deliverables, locations, how to request changes, and what is outside the agreed scope."
      ]
    },
    {
      "heading": "What freelancer prompts should never do",
      "paragraphs": [
        "Three lines should not be crossed. Do not ask the model to invent testimonials, results or qualifications; that is misrepresentation with your name on it. Do not paste confidential client material to get a better draft; anonymised context drafts just as well. And do not outsource judgement on price, contract terms or whether to take a client. Prompts are strong at structure and wording, weak at your market and your risk. When a rough prompt needs rebuilding before you use it, run it through the prompt enhancer on this site with your role set to freelancer and the use case named, then check the red flags against the rules in this guide. For the standing version of these rules, read the custom instructions by role guide."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can I use these prompts in Claude or Gemini?",
      "a": "Yes. The structure is plain language and transfers across ChatGPT, Claude and Gemini. Expect small tone differences, which is why each prompt states length, order and what to avoid."
    },
    {
      "q": "Will AI proposals hurt my chances with clients?",
      "a": "A generic proposal hurts, however it was written. These prompts force the client's problem, your real timeline and your honest experience into the draft, which is what clients actually judge. Edit the output into your own voice before sending."
    },
    {
      "q": "How do I price work with AI help safely?",
      "a": "Ask for packaging options and assumptions to check, never for a rate. Your floor comes from your costs, your time and your demand, none of which the model knows. Treat any confident number it offers as an average of strangers."
    },
    {
      "q": "What client details are safe to paste?",
      "a": "Almost none by default. Replace names with labels, remove figures the draft does not need, and keep original messages out of the chat. Structure and tone never require identity."
    }
  ]
},
{
  "slug": "chatgpt-prompts-for-students",
  "title": "ChatGPT Prompts for Students: Study, Revision and Exam Practice",
  "description": "ChatGPT prompts for students built on active recall: quiz prompts, revision plans, flashcards and feedback, without doing graded work for you.",
  "excerpt": "Student prompts that make the AI test you, hint and give feedback, instead of handing over answers you will not remember.",
  "date": "2026-12-26",
  "readingTime": "7 min read",
  "keyword": "ChatGPT prompts for students",
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "The student prompts that actually raise marks share one design: they make you produce an answer before the AI explains anything. Reading a neat summary feels like studying and mostly is not, because recognition is not recall. Being asked a question, struggling for a moment, then getting corrected on the exact error is what builds memory you can use in an exam hall. Every prompt below enforces that order, one question at a time, wait for my answer, mark it, explain the mistake briefly, then continue. They also keep you inside school rules by helping you practise rather than producing graded work."
      ]
    },
    {
      "heading": "The method behind the prompts",
      "paragraphs": [
        "Two ideas do the heavy lifting. The first is practice testing: retrieving an answer from memory strengthens it far more than rereading notes. The second is spacing: short sessions spread over days beat one long session the night before, even with the same total minutes. Prompts cannot create time, but they can enforce both habits. A quiz prompt creates retrieval. A revision plan prompt spreads topics across the days you actually have, with weak topics returning more often. If a prompt ever offers you a finished essay or a completed assignment, it is working against both your learning and your school policy, so redirect it to questions and feedback."
      ]
    },
    {
      "heading": "Quiz me prompt: one question at a time",
      "paragraphs": [
        "This is the highest value prompt in the guide. The rules that matter are wait for my answer, mark the exact error, and explain in under sixty words only after I have tried. Without those rules the model lectures, and you nod along. Set the topic narrowly, one chapter or one process, and name where you lose marks, because a quiz aimed at your weak stage is worth three aimed at the whole syllabus. Twenty focused minutes of this beats an hour of highlighting."
      ],
      "sample": "Role: You are a strict tutor who tests me instead of explaining first.\nTask: Quiz me on [topic] for my exam on [date], one question at a time.\nContext: I understand the basics and lose marks on [weak areas]. Ask one question, then stop and wait.\nFormat: After my answer, mark it, correct the exact error in two sentences, then ask the next question. If I am wrong twice on one point, explain it in under 60 words and ask a simpler question on it."
    },
    {
      "heading": "Explain it prompt: simple first, then exam level",
      "paragraphs": [
        "Explanations still have a place, after you have tried. The prompt below asks for a plain language version first, then the exam level version, then one question to check you followed. That last line is the difference between understanding and the feeling of understanding. Paste your own attempt or your class notes into the context so the explanation repairs your version instead of replacing it with a generic one. If the simple version uses an analogy, ask where the analogy breaks, because exams love the edge case."
      ],
      "sample": "Role: You are a patient tutor who explains in plain words first.\nTask: Explain [concept] to me at my level, [school level or course].\nContext: Here is what I think it means: [your attempt]. Correct my version rather than starting from zero.\nFormat: Simple explanation under 80 words, then the exam level detail, then one question to check I understood. Wait for my answer."
    },
    {
      "heading": "Revision plan prompt: spread the work over real days",
      "paragraphs": [
        "A revision plan fails when it ignores your actual calendar. This prompt starts from the exam date, the hours you honestly have, and the topics ranked by weakness, then spreads sessions so weak topics return at growing intervals. Ask for the plan in a table you can tick off, because visible progress keeps the habit alive on low motivation days. Review the plan weekly and tell the model what you actually finished. A plan that adapts to reality beats a perfect plan you abandoned in week one."
      ],
      "sample": "Role: You are a study coach who plans around real time, not ideal time.\nTask: Build a revision plan from today to my exam on [date].\nContext: I have [hours] on [days]. Topics ranked weakest first: [list]. Each session must be mostly practice questions, not reading.\nFormat: A table with date, topic, session length and what to test. Weak topics return at least three times. Leave the final day light."
    },
    {
      "heading": "Flashcard prompt: from your notes, not the internet",
      "paragraphs": [
        "Flashcards work when the front asks for one recallable fact and the back is short enough to judge honestly. Generated from generic knowledge, they test the syllabus in general. Generated from your notes and your past mistakes, they test your gaps. Paste a section of notes or a list of questions you got wrong and use the prompt below. Keep the deck small and review it in short bursts. A deck of forty cards you actually cycle beats four hundred you avoid opening."
      ],
      "sample": "Role: You are a flashcard maker who keeps cards atomic.\nTask: Turn the notes below into flashcards.\nContext: [Paste your notes or your past mistakes. Remove anything personal.]\nFormat: A table, front and back. One fact per card. Front is a question, back is under 20 words. Flag any card that needs my teacher to verify."
    },
    {
      "heading": "Feedback prompt: mark my draft, do not rewrite it",
      "paragraphs": [
        "Feedback is where AI help stays clearly inside academic rules. Paste your own draft and the mark scheme points, then ask where marks are gained and lost, with the exact sentences quoted. Forbid a rewrite. A rewritten paragraph teaches you little and may cross your school policy, while pointed feedback on your own words improves the next draft you write alone. This prompt also works for lab reports, essays in progress and presentation scripts, anywhere the thinking must remain yours."
      ],
      "sample": "Role: You are a marker giving feedback, not a ghostwriter.\nTask: Mark my draft against these mark scheme points: [paste points].\nContext: My draft is below. Do not rewrite it. Quote the exact sentences where marks are lost.\nFormat: Marks gained, marks lost with quoted evidence, then the single highest value fix for my next draft."
    },
    {
      "heading": "Exam simulation prompt: timed and mixed",
      "paragraphs": [
        "In the final stretch, mixed questions under time pressure reveal what topic by topic practice hides: choosing the right method when nobody labels the chapter. Ask for a set of questions across topics, answer them in one sitting without help, then submit all answers for marking together. The delay matters. Checking each answer immediately feels reassuring and removes the exam skill of moving on when stuck. Keep sessions shorter than the real exam at first and build up, and always verify surprising marking against your textbook or teacher, because models do mark wrongly sometimes."
      ],
      "list": [
        "Set the mix: topics and proportions that mirror your paper, if you know them.",
        "Answer everything before asking for marks, and note where you guessed.",
        "Review errors by type: knowledge gap, method choice, or careless slip. Each type needs different practice."
      ]
    },
    {
      "heading": "Rules that keep you safe and honest",
      "paragraphs": [
        "Check your school or university AI policy and follow the stricter rule when this guide and your policy differ. Never submit AI written work as your own, never paste personal details or classmates' work, and verify facts, dates and formulas against your course material, because a confident wrong explanation is worse than none. Used as a quiz partner and feedback tool, AI makes revision active and personal. Used as an answer machine, it produces homework you cannot defend and knowledge that evaporates before the exam. To structure any of these prompts for your subject, run your rough version through the prompt enhancer on this site with your role set to student. For the standing setup, read the custom instructions by role guide."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Is using ChatGPT to study cheating?",
      "a": "It depends on your school policy and how you use it. Quizzing yourself, getting feedback on your own draft and planning revision are study help. Submitting AI written graded work as your own is not. When in doubt, follow your institution policy and ask a teacher."
    },
    {
      "q": "Why one question at a time?",
      "a": "Because recall is the training. If the answer arrives before you have tried, you practise recognising, not remembering. Waiting, answering and being corrected on the exact error is what transfers to the exam."
    },
    {
      "q": "Can the AI mark my work accurately?",
      "a": "It can give useful feedback against mark scheme points you paste, but it does make marking errors. Treat its judgement as a second opinion and verify surprises against your textbook, past papers or teacher."
    },
    {
      "q": "How long should a study session with these prompts be?",
      "a": "Short and frequent beats long and rare. Twenty to thirty focused minutes of quizzing, repeated across days, usually outperforms a single marathon. Stop while you can still concentrate, and return tomorrow."
    }
  ]
},
{
  "slug": "role-task-context-format-prompt-framework",
  "title": "Role, Task, Context, Format: The Prompt Framework Explained",
  "description": "The role task context format prompt framework explained part by part, with filled examples, common failures and when to add reader, rules and examples.",
  "excerpt": "Four labelled parts that remove the guesses behind generic answers, and how to know which part is missing when an answer disappoints.",
  "date": "2026-12-26",
  "readingTime": "7 min read",
  "keyword": "role task context format prompt framework",
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "Role, task, context and format is a framework for writing prompts that leave the model as little as possible to guess. Role sets the point of view and standards. Task names one finished deliverable. Context supplies the facts only you know. Format fixes the shape, length and order of the answer. Most disappointing AI answers trace back to one of these four parts being missing or vague, which makes the framework useful twice: once for writing the prompt, and again for diagnosing the reply. This guide explains each part, the failure it prevents, and the three optional parts worth adding when the work matters."
      ]
    },
    {
      "heading": "Why frameworks beat clever wording",
      "paragraphs": [
        "People search for magic phrases because a phrase is easy to copy. The problem is that no phrase supplies your reader, your material or your deadline, and those missing facts are what generic answers are made of. A framework works differently. It is a checklist of decisions, and it forces you to make the decisions before the model makes them for you, silently and averagely. You do not need to remember an acronym or buy a course. Four plain labels at the start of four lines, in ChatGPT, Claude or Gemini, capture most of the gain that prompt writing has to offer."
      ]
    },
    {
      "heading": "Role: standards, not a costume",
      "paragraphs": [
        "A role earns its place when it changes vocabulary, examples or standards. A pricing coach for new freelancers warns about undercharging. A strict editor cuts warm up paragraphs. A tutor who tests one question at a time behaves differently from a tutor who explains. Act as an expert changes almost nothing, because expert carries no standard the model can apply. Write the role, then attach the behaviour: who they are, who they serve, and what they refuse to do. If you cannot say what the role changes, spend those words on context instead."
      ],
      "list": [
        "Weak: Act as an expert and help with my email.",
        "Stronger: Act as a direct account manager who writes short follow ups and never offers discounts unasked.",
        "The second version can be followed and checked. The first can only be guessed at."
      ]
    },
    {
      "heading": "Task: a deliverable with edges",
      "paragraphs": [
        "Task is where topics become jobs. Help me with marketing has no finish line, so the model writes an overview. Write three subject lines for a follow up to a cafe owner who has not replied in five days has edges, and edges force choices about what belongs. Name the deliverable, the quantity and the reader inside the task line when you can. One task per prompt is the companion rule. Research, options, draft and polish in a single prompt produces a shallow version of each, while your choice between steps is part of the quality."
      ]
    },
    {
      "heading": "Context: the part only you can supply",
      "paragraphs": [
        "Context is the highest value part of the framework because it is the only material the model cannot get from public knowledge. Your draft, your numbers, your deadline, your constraints and what you have already tried. Without them the answer repeats what any search result could tell you. Paste real material and ask for work on that material, with names and confidential details removed. Context also carries honesty rules: supply every fact that bears your name yourself, and instruct the model to mark unknowns as brackets rather than inventing plausible detail."
      ],
      "list": [
        "Situation: where you are and what changed.",
        "Material: the draft, data or message the answer must use.",
        "Limits: time, money, tools and rules you cannot break.",
        "Avoid list: approaches already tried or claims you cannot make."
      ]
    },
    {
      "heading": "Format: replace the house style with yours",
      "paragraphs": [
        "Left open, format defaults to the model house style: friendly opening, balanced sections, summary at the end. It reads smoothly and buries the line you needed. State the shape, a table, a checklist, timed script sections, the length in checkable units, and the order, recommendation first or question last. Length limits deserve respect because they force ranking, and ranking is most of the editing done for you. A ninety word email cannot contain every point, so the model must choose, and its choices reveal what it thinks matters, which you can then correct."
      ]
    },
    {
      "heading": "The framework filled in: a work example",
      "paragraphs": [
        "Here is the framework carrying a real job, a scope change reply for a freelancer. Notice that every line removes a named guess: who is speaking, what finished thing is needed, what was agreed, and how the reply must end. Nothing in the prompt is clever. Its strength is that the model has almost no decisions left to make on your behalf, so the draft arrives close to sendable and your edit is about voice, not rescue."
      ],
      "sample": "Role: You are a polite but firm freelancer protecting an agreed scope.\nTask: Draft a reply under 100 words about a new client request.\nContext: We agreed a logo and menu header. The client now asks for packaging labels too. Options are adding them for a fee or swapping out the menu header.\nFormat: Thank them, name the difference plainly, give the two options, end with one question. No blame."
    },
    {
      "heading": "Three optional parts: reader, rules, example",
      "paragraphs": [
        "Four parts cover most work. Three additions help when stakes rise. Reader separates who receives the answer from who produces it, useful when a manager writes for a team or a teacher writes for a class. Rules convert quality words into checkable limits: no sentence over twenty words, no exclamation marks, mark unknown facts as brackets. Example shows the pattern to match, one past email or post in the voice you want, which carries more information than a paragraph describing that voice. Add these lines only when they change the answer. A framework you must complete in full every time becomes homework, and homework gets skipped."
      ]
    },
    {
      "heading": "Diagnosing a weak answer with the framework",
      "paragraphs": [
        "When an answer disappoints, resist regenerating and diagnose instead. Was the role a costume with no standard. Was the task a topic with no deliverable. Was context missing, so the model recited public knowledge. Was format open, so the house style took over. In most weak answers two parts are missing, and repairing those two lines is faster than starting over. The prompt enhancer on this site automates the same check: enter your role and use case, paste the rough prompt, and it rebuilds the four parts while flagging weak spots such as a missing audience. For the copy and paste version, read the structured prompt template guide, and for the failure catalogue, read common prompt mistakes."
      ]
    },
    {
      "heading": "When the framework is overkill",
      "paragraphs": [
        "A definition, a spelling check or a quick conversion gains nothing from four labelled lines. Use the full framework when the answer will be sent, published, studied from or acted on, and a plain sentence when a mediocre answer costs nothing. The middle path, task plus format, covers much of daily use. Frameworks serve judgement, they do not replace it. The goal was never a longer prompt. The goal is a prompt where every line removes a guess that mattered."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Is role task context format the same as a structured prompt?",
      "a": "Yes. Structured prompt is the general name, and role, task, context, format are the four parts this site uses everywhere, in the guides and in the enhancer output, so the structure you learn in one place transfers to the other."
    },
    {
      "q": "Which part matters most?",
      "a": "Context, in most real work. Role and format shape the answer, but your material, limits and reader are what separate a useful reply from public knowledge repeated back to you."
    },
    {
      "q": "Do I need all four parts every time?",
      "a": "No. Quick factual questions need none of it, and task plus format covers many daily jobs. Use all four when the answer will be sent, published or acted on."
    },
    {
      "q": "Does the framework work for Claude and Gemini prompts?",
      "a": "Yes. The labels are plain language describing the job, not a product feature, so the same prompt structure works in ChatGPT, Claude and Gemini, with only small tone differences in the reply."
    }
  ]
},
{
  "slug": "context-engineering-vs-prompt-engineering",
  "title": "Context Engineering vs Prompt Engineering: What Changed",
  "description": "Context engineering vs prompt engineering in plain words: what each means, why context now matters more, and how to apply both in daily prompts.",
  "excerpt": "Prompt engineering wrote better instructions. Context engineering decides what information the model sees. Here is what that means for your daily prompts.",
  "date": "2026-12-26",
  "readingTime": "7 min read",
  "keyword": "context engineering vs prompt engineering",
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "Prompt engineering is the craft of writing a clear instruction: the role, the task, the format, the rules. Context engineering is the wider discipline of deciding what information the model sees at all: your documents, your data, your previous decisions, the examples, and what to leave out. The first asks, how do I phrase this well. The second asks, what does the model need in front of it to do this job reliably. For everyday users the practical lesson is simple. A beautifully phrased prompt with the wrong material inside it still produces a generic or invented answer, while an ordinary prompt carrying the right material usually produces a useful one."
      ]
    },
    {
      "heading": "Why the vocabulary changed",
      "paragraphs": [
        "Search interest tells part of the story. Prompt engineering was the phrase of the early chatbot years, when the main skill was coaxing a single reply out of a model that knew nothing about you. As assistants gained memory, files, tools and longer conversations, the bottleneck moved. The hard part stopped being the sentence and became the selection: which documents, which history, which constraints, in which order, and what to exclude so the model is not distracted or misled. Context engineering is the name that stuck to that selection work. The older skill did not die. It became one part of a larger job."
      ]
    },
    {
      "heading": "Prompt engineering: the instruction layer",
      "paragraphs": [
        "Prompt engineering covers everything inside the instruction itself. Naming a role with real standards. Stating one deliverable instead of a topic. Fixing format, length and order. Replacing quality words like engaging with checkable rules. Giving an example of the pattern to match. These skills still decide whether an answer arrives usable or padded, and they are what the structured prompt template and the prompt enhancer on this site teach. If your answers sound like everyone else's, the instruction layer is usually where the repair starts, because vague instructions force average replies."
      ],
      "list": [
        "Role with a standard attached, not a costume.",
        "One deliverable with edges, not a topic.",
        "Format, length and order stated in checkable units.",
        "Rules instead of adjectives, examples instead of descriptions."
      ]
    },
    {
      "heading": "Context engineering: the information layer",
      "paragraphs": [
        "Context engineering covers everything around the instruction. Which draft you paste. Which numbers you supply. Which past decisions you summarise. Which examples you include and which you withhold. It also covers subtraction: removing the client's name, the irrelevant history and the three documents that contradict each other, so the model works from a clean, current brief. In agent systems this layer includes retrieved documents, tool results and memory, selected step by step. In a normal chat it is simpler but the principle holds: the model can only reason over what is in front of it, so curating that material is real work, not admin."
      ]
    },
    {
      "heading": "A worked example: the same request, two layers",
      "paragraphs": [
        "Consider asking for a follow up email. Prompt engineering improves the instruction: act as a direct freelancer, under ninety words, end with one easy question, no exclamation marks. Context engineering improves the material: the quote was for a logo and menu header, sent five days ago, you can start Monday, you need an answer by Friday, the price stays out because it was already sent. Either layer alone helps. Together they produce a draft you can send with light edits. Notice that none of the context could be phrased into existence. It had to be supplied, which is why context is the part only you can do."
      ],
      "sample": "Weak: Write a professional follow up email for a client who is not replying.\n\nInstruction layer fixed: Role, direct freelancer. Task, follow up under 90 words. Format, subject first, one question at the end, no exclamation marks.\n\nContext layer added: Cafe owner, quote for logo and menu header sent five days ago, start available Monday, answer needed by Friday to hold the slot, price already sent so keep it out."
    },
    {
      "heading": "Where context goes wrong",
      "paragraphs": [
        "Context fails in predictable ways. Too little, and the model invents your facts, because a gap in the brief gets filled with plausible detail. Too much, and the important constraint drowns in irrelevant history, so the answer follows the loudest document rather than the right one. Stale context is worse than missing context: last year's price, a finished exam date or an old job title in your custom instructions will steer every answer confidently in the wrong direction. Contradictory context forces a quiet coin toss. The fixes are curation habits: supply facts that carry your name, mark unknowns as brackets, rank rules that clash, and review standing instructions monthly."
      ]
    },
    {
      "heading": "What this means for daily prompting",
      "paragraphs": [
        "You do not need agent infrastructure to practise context engineering. Four habits cover most of it. Paste the real material instead of describing it. Summarise decisions already made so the model does not reopen them. State limits and the avoid list, what you cannot claim, spend or change. And remove what should not be there, names, secrets and stale detail, before you send. Pair those habits with a structured instruction, role, task, context, format, and you are doing both disciplines at once, which is exactly how the enhancer on this site rebuilds a rough prompt: it structures the instruction and flags the missing context as red flags."
      ]
    },
    {
      "heading": "Which should you learn first",
      "paragraphs": [
        "Learn the instruction layer first because it is faster to practise and it makes missing context visible. Once your prompts name a deliverable and a format, you will notice how often the answer still guesses at your situation, and that noticing is the start of context thinking. Then build the curation habits: real material, honest limits, standing instructions reviewed monthly. Job titles will keep changing, prompt engineer one year, context engineer the next. The underlying skill is stable: give the model a clear job and the right material, and keep your own facts and judgement on your side of the screen."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Is prompt engineering dead?",
      "a": "No. Interest in the phrase has cooled as assistants gained memory, files and tools, but writing a clear instruction still decides whether answers arrive usable. It is now one layer of a wider job that includes curating context."
    },
    {
      "q": "What is context engineering in simple words?",
      "a": "Deciding what information the model sees: which documents, data, examples and constraints to include, in what order, and what to leave out so it is not distracted, misled or working from stale facts."
    },
    {
      "q": "Do beginners need context engineering?",
      "a": "Yes, in its everyday form. Pasting your real draft, naming your deadline and removing private details are context decisions, and they improve answers more than clever phrasing does."
    },
    {
      "q": "How does the prompt enhancer use both ideas?",
      "a": "It structures the instruction into role, task, context and format, and its red flags point at missing context such as no audience, no material or no limits, so you supply the facts only you know."
    }
  ]
},
  {
    "slug": "how-to-write-better-ai-prompts",
    "title": "How to Write Better AI Prompts",
    "description": "A practical formula for better AI prompts, with a copy and paste template, three worked rewrites, and the checks that stop generic answers.",
    "excerpt": "Better prompts are not longer prompts. They name the role, the task, the real context, and the format, so the model stops guessing.",
    "date": "2026-12-26",
    "readingTime": "9 min read",
    "keyword": "how to write better AI prompts",
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "A better AI prompt does four jobs. It sets a role that changes the point of view, states one clear task with a finished deliverable, supplies the real context only you know, and fixes the format, length, and order of the answer. Most weak prompts do only one of those jobs, usually a vague task, and leave the model to guess the rest. Guessing is what generic answers are made of. You do not need clever wording or a secret framework. You need to remove the guesses that matter for the piece of work in front of you."
        ]
      },
      {
        "heading": "The template",
        "paragraphs": [
          "Copy this structure and fill in each line. Delete a line only when it truly does not apply.",
          "That is the whole formula. Role, task, context, and format carry most of the weight. Reader, rules, and example are refinements you add when the work is important enough to justify them. A quick factual question needs none of this. A proposal, a study plan, or a script you will publish usually needs all of it."
        ],
        "list": [
          "Role: Act as a [specific role with a point of view, for example a pricing coach for new freelancers].",
          "Task: [One deliverable, for example write a 90 word follow up email, or give me five options ranked by effort].",
          "Reader: [Who will read or use the answer, what they already know, and what they do next].",
          "Context: [Your real material. The draft, the numbers, the deadline, the limits. Remove names and confidential details first].",
          "Format: [Table, numbered list, script sections, or paragraphs. State length and what must come first].",
          "Rules: [Checkable limits instead of quality words. No sentence over twenty words. No exclamation marks. Mark unknown facts as brackets].",
          "Example: [One short sample of the voice or structure you want, if voice matters]."
        ]
      },
      {
        "heading": "Role: a point of view, not a costume",
        "paragraphs": [
          "A role works when it changes the vocabulary, the examples, and the standards in the answer. Act as a teacher who checks understanding one question at a time produces different behaviour from act as an expert. The second version adds a label and nothing else. Name the role, then add the standard that role should apply. A pricing coach for new freelancers should warn about undercharging. A strict editor should cut warm up paragraphs. If you cannot say what the role changes, leave it out and spend the words on context instead."
        ]
      },
      {
        "heading": "Task: name the deliverable, not the topic",
        "paragraphs": [
          "Help me with marketing is a topic. Write three subject lines for a follow up email to a cafe owner who has not replied in five days is a deliverable. Deliverables have edges, so you can judge whether the answer is usable. Topics produce overviews, and overviews are padded by nature because the model is covering ground instead of finishing a job. When you catch yourself writing help me with, stop and name the finished thing. An email, a table, a checklist, a ranked list, a script with timed sections. If you cannot name it, you are probably asking for thinking help, which is fine, but then ask for options first and choose before asking for a draft."
        ]
      },
      {
        "heading": "Context: the part only you can supply",
        "paragraphs": [
          "Context is where quality is won, because it is the only part the model cannot get from public knowledge. Your draft, your price, your exam date, the topics you keep missing, the client objection you actually heard. Without that material, the answer can only repeat what anyone could find in a search result. Paste the real material and ask for work on that material. Two cautions matter here. Remove names, account details, and confidential client information before pasting. And supply every fact that carries your name yourself, with an instruction to mark anything unknown as a bracket for you to fill in. A model asked to write your results will invent plausible ones, and plausible is not the same as true."
        ]
      },
      {
        "heading": "Format: replace the house style with yours",
        "paragraphs": [
          "When format is open, the model uses its default shape. A friendly opening, several balanced sections, and a summary at the end. It reads smoothly and buries the one line you needed. State the format and the order. Put the recommendation first. Use a table with these columns. Keep it under 150 words. Number the steps in the order I should do them. Length limits deserve special mention because they force choices. A 90 word email cannot include every point, so the model has to rank, and ranking is most of the editing work done for you."
        ]
      },
      {
        "heading": "Worked rewrite 1: a freelancer follow up email",
        "paragraphs": [
          "Weak prompt: Write a good follow up email for a client who is not replying. Make it professional.",
          "What is missing: the reader, the history, the price, the deadline, and any definition of professional that can be checked. The model will produce a polite template that could be sent by anyone to anyone.",
          "Stronger prompt:",
          "The second version is not longer because length is good. It is longer because every line removes a guess. The model no longer decides who the reader is, what happened before, or what professional means."
        ],
        "list": [
          "Role: Act as a direct but friendly freelancer who wants a clear yes or no, not a chase.",
          "Task: Write a follow up email under 90 words.",
          "Reader: A cafe owner who asked for a logo package price five days ago and has not replied.",
          "Context: The quote was for a logo and menu header. I can start Monday. I need an answer by Friday to hold the slot.",
          "Format: Subject line first, then the email. End with one question that is easy to answer.",
          "Rules: No exclamation marks. Do not invent results or past clients. Keep the price out, it was already sent."
        ]
      },
      {
        "heading": "Worked rewrite 2: a student revision session",
        "paragraphs": [
          "Weak prompt: Help me revise biology for my exam.",
          "What is missing: the exam date, the level, the weak topics, and any instruction about how the session should run. The likely answer is a summary of biology, which feels like studying and usually is not.",
          "Stronger prompt:",
          "Notice what the format line does here. It turns the model from a lecturer into a quiz partner, and being tested is the part that makes revision stick. The same structure works for languages, history dates, and interview practice."
        ],
        "list": [
          "Role: Act as a strict tutor who tests me instead of explaining first.",
          "Task: Run a revision session on cell respiration, one question at a time.",
          "Reader: I am revising for an exam in twelve days. I understand the basics and lose marks on the stages and where each stage happens.",
          "Context: Ask about one stage per question. Wait for my answer before marking it.",
          "Format: Question, then stop. After my answer, mark it, correct the exact error, then ask the next question.",
          "Rules: Do not give the answer before I try. If I am wrong twice on the same point, explain it in under 60 words and ask a simpler question on it."
        ]
      },
      {
        "heading": "Worked rewrite 3: a short content script",
        "paragraphs": [
          "Weak prompt: Write a viral reel script about my services, make it engaging.",
          "What is missing: the audience, the one service, the proof you are allowed to claim, and any structure. Viral and engaging are wishes, not instructions, so the model aims at an average version of both.",
          "Stronger prompt:",
          "The rule about the hook matters more than it looks. A hook that overpromises may win a view and lose the trust the rest of the script needs. Fit beats hype, especially when the script carries your name."
        ],
        "list": [
          "Role: Act as a script writer for short vertical video who keeps promises small and specific.",
          "Task: Write a 45 second reel script with a hook, body, and call to action.",
          "Reader: Small business owners who answer their own phone and miss calls while working.",
          "Context: The service is an automated missed call text back. The only claim allowed is that the text goes out within a minute. No income claims, no invented client results.",
          "Format: Hook in the first three seconds naming the missed call problem. Body in three short lines. Call to action asking for one word in the comments.",
          "Rules: No sentence over fifteen words. The hook must promise only what the body delivers."
        ]
      },
      {
        "heading": "When to split one prompt into steps",
        "paragraphs": [
          "A single prompt that asks for research, ideas, a full draft, and a final polish usually produces a shallow version of each, and the finished look hides the shallowness. Split the work when your judgement is part of the quality. Ask for options first, choose one yourself, then ask for a draft of the chosen option, then a revision pass against a short checklist. Each step gives you a place to correct direction while correction is still cheap. This is slower in prompt count and faster in total time, because you stop rewriting answers that were built on a direction you never approved."
        ]
      },
      {
        "heading": "Prompt writing and prompt engineering",
        "paragraphs": [
          "Prompt engineering is the wider practice of designing inputs for AI systems, including testing, evaluation, and building prompts into products. Prompt writing is the everyday skill inside it, writing one clear instruction for one piece of work. You do not need the engineering side to get good answers from ChatGPT, Claude, or Gemini. You need the four jobs above done honestly. If you later build prompts into a tool or a workflow, the same structure still applies, you simply test it against more cases."
        ]
      },
      {
        "heading": "A two minute check before you send",
        "paragraphs": [
          "Read the prompt once and ask five questions. Is the deliverable named, or only the topic. Is the reader named. Did I paste the real material, with private details removed. Is the format, length, and order fixed. Have I replaced quality words like good, engaging, and professional with rules I could check. If two answers are no, fix those two lines before sending. That small repair prevents most of the regenerate cycle, because regenerating rerolls the same missing information.",
          "If you would rather have the check done for you, paste the rough prompt into the prompt enhancer on this site. Enter your role and use case, and it rebuilds the prompt into the structured version above, with red flags for weak spots such as a missing audience or an open ended format. For the template on its own, read the structured prompt template guide. For the failure version of this page, read common prompt mistakes and why ChatGPT gives generic answers."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do longer prompts always work better?",
        "a": "No. Extra words help only when they add real information, such as your draft, your limits, or an example. A long prompt full of adjectives and repeated instructions can make the answer worse. Aim for complete, not long."
      },
      {
        "q": "Should every prompt start with a role?",
        "a": "Only when the role changes the point of view, vocabulary, or standards. For simple factual questions a role adds nothing. For advice, writing, and teaching, a specific role with a standard attached usually helps."
      },
      {
        "q": "What is the fastest way to fix a generic answer?",
        "a": "Name the reader and paste your real material. Those two additions remove the biggest guesses. Then fix the format and length so the answer arrives in a shape you can use."
      },
      {
        "q": "Can I use the same prompt in ChatGPT, Claude, and Gemini?",
        "a": "Yes. Role, task, context, and format work across all three. Outputs will still differ in tone and default structure, which is exactly why stating your format and rules matters."
      }
    ]
  },
  {
    "slug": "common-prompt-mistakes",
    "title": "Common Prompt Mistakes That Make AI Answers Worse",
    "description": "Ten common prompt mistakes that make AI answers vague, padded, or unusable, each with a weak prompt, the fix, and a stronger version you can copy.",
    "excerpt": "Most weak AI answers trace back to a short list of prompt mistakes. Here is the checklist, with a weak and fixed version of each one.",
    "date": "2026-12-16",
    "readingTime": "6 min read",
    "keyword": "common prompt mistakes",
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "Most bad AI answers are not caused by a bad model. They are caused by a prompt that leaves out the reader, the real material, or the shape of the finished answer, then asks for quality with words like good, engaging, or professional. The ten mistakes below cover almost every weak answer people complain about. Each one is quick to check in your own prompt, and each fix takes one line. Work through the list before you blame the tool, because in most cases the answer improves the moment the prompt stops asking the model to guess."
        ]
      },
      {
        "heading": "Mistake 1: asking for a topic instead of a deliverable",
        "paragraphs": [
          "Help me with marketing names a subject, not a finished piece of work. With no deliverable, the model writes an overview, and overviews are padded by nature. Ask for the thing itself, with edges. Three subject lines, a 120 word follow up email, or a checklist for sending a proposal can all be judged and used. A topic cannot."
        ],
        "list": [
          "Weak: Help me with pricing.",
          "Fixed: Give me three ways to price a logo package for a small cafe, with the risk of each, in a short table."
        ]
      },
      {
        "heading": "Mistake 2: no reader named",
        "paragraphs": [
          "Advice changes completely depending on who reads it. A first time freelancer, an experienced shop owner, and a student need different examples, different vocabulary, and different warnings. When the reader is missing, the model blends all three into one safe middle answer that fits none of them well. One plain line naming the reader, what they already know, and what they do next fixes more than any clever phrasing."
        ],
        "list": [
          "Weak: Write tips for getting clients.",
          "Fixed: Write tips for a new logo designer with no reviews yet, messaging local cafes this week."
        ]
      },
      {
        "heading": "Mistake 3: vague quality words with no rule behind them",
        "paragraphs": [
          "Good, viral, engaging, and professional feel like instructions, but they carry almost no information. The model cannot see the standard in your head, so it aims at an average version of engaging, which is why so many answers open the same way. Replace each quality word with a rule you could check. Open with the reader problem in one sentence. No sentence over twenty words. No exclamation marks. Rules can be followed. Adjectives can only be guessed at."
        ]
      },
      {
        "heading": "Mistake 4: hiding the real material",
        "paragraphs": [
          "Your draft, your numbers, your deadline, and your constraints exist only in your head unless you paste them in. Without them, the model can only repeat public knowledge, which is the part you could have found in a search result. Paste the real material and ask for work on that material. Give the email and ask for a tighter version. Give the exam date and the topics you keep missing, then ask for a plan. Remove names, account details, and confidential client material before pasting."
        ],
        "list": [
          "Weak: Make my email better.",
          "Fixed: Here is my follow up email. Cut it to 90 words, keep the price and the Friday deadline, and end with one clear question."
        ]
      },
      {
        "heading": "Mistake 5: no format, length, or order",
        "paragraphs": [
          "When format is open, the model uses its house style, a friendly opening, several sections, balanced points, and a summary. It reads smoothly and buries the one line you needed. State the format in the prompt. A table, a numbered list, five options ranked by effort, or a script with timed sections. Add a length limit and say what must come first. These small instructions replace the default template with yours."
        ]
      },
      {
        "heading": "Mistake 6: four jobs in one prompt",
        "paragraphs": [
          "Research, ideas, a full draft, and a final polish in a single prompt usually produces a shallow version of each. The answer looks complete, which hides the fact that none of it is ready to use. Split the work. Ask for options first, choose one yourself, then ask for a draft of the chosen option, then a revision pass against a short checklist. Your choices between steps are part of the quality, not a delay to it."
        ]
      },
      {
        "heading": "Mistake 7: no example of what good looks like",
        "paragraphs": [
          "One short example carries more information than a paragraph of description. A past email that worked, a post in the voice you want, or even a rough structure sketch tells the model the pattern to match. Without an example, it uses its own default pattern, and defaults are what generic means. Pair one good example with one clear avoid rule, such as no long warm up paragraph, and editing time drops sharply."
        ]
      },
      {
        "heading": "Mistake 8: contradictory instructions",
        "paragraphs": [
          "Short but detailed, formal but friendly, simple but cover everything. Contradictions force the model to pick a side quietly, and it rarely picks the side you wanted. When two instructions clash, rank them. Say the word limit matters more than covering every point, or that a direct tone matters more than sounding warm. A ranked instruction is usable. A contradiction is a coin toss."
        ]
      },
      {
        "heading": "Mistake 9: asking the model to invent your facts",
        "paragraphs": [
          "Prompts that ask for your results, your prices, your experience, or your customer stories invite invention, because the model has no access to them and will fill the gap with plausible detail. That detail then ends up in a proposal or a post with your name on it. Supply every fact that carries your name, and tell the model to mark anything it does not know as a bracket you will fill in. Honest placeholders beat confident guesses."
        ],
        "list": [
          "Weak: Write a post about the results I got for clients.",
          "Fixed: Write a post using only this result, a same day reply to new enquiries. Mark any other claim as a bracket for me to fill."
        ]
      },
      {
        "heading": "Mistake 10: retrying instead of diagnosing",
        "paragraphs": [
          "When an answer disappoints, most people press regenerate or add please be more specific and hope. That rerolls the same missing information. Diagnose instead. Is the reader named. Is there a deliverable. Did you paste the real material. Is the format fixed. Are vague adjectives standing in for rules. Is one prompt doing four jobs. In most weak answers, two or three items from this list are missing, and fixing those is faster than starting over."
        ]
      },
      {
        "heading": "The two minute checklist",
        "paragraphs": [
          "Before sending an important prompt, read it once against this list. Reader named. Deliverable clear. Real material pasted, with private details removed. Format, length, and order stated. Quality words replaced with rules. One job, not four. Example included where voice matters. Instructions ranked where they clash. Your facts supplied by you. If the prompt passes those checks, the answer usually needs light editing rather than a rewrite.",
          "If you want the check done for you, paste the rough prompt into the prompt enhancer on this site. It rebuilds the prompt into a structured version with a role, a task, context, and format, and flags weak spots such as a missing audience or an open ended format. The choices stay yours. The structure simply stops the model guessing on your behalf. For the framework behind the rebuild, read the structured prompt template guide, and for the symptom version of this problem, read why ChatGPT gives generic answers."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the most common prompt mistake?",
        "a": "Asking for a topic instead of a deliverable, with no reader named. Those two omissions together force an overview aimed at everyone, which is the shape most generic answers take."
      },
      {
        "q": "Do longer prompts fix these mistakes?",
        "a": "Only when the extra words add real information, such as your draft, your limits, or an example. A long prompt full of vague adjectives and repeated instructions can make the answer worse. Aim for complete, not long."
      },
      {
        "q": "Should I use a role in every prompt?",
        "a": "A role helps when it changes the vocabulary, examples, or standards in the answer, such as a pricing coach for freelancers. It adds little for simple factual questions. Use it where the point of view matters."
      },
      {
        "q": "How do I stop the model inventing facts about me?",
        "a": "Supply the facts yourself and instruct the model to mark anything unknown as a bracket for you to fill in. Never ask it to write your results, prices, or experience from nothing."
      }
    ]
  },
  {
    slug: "why-chatgpt-gives-generic-answers",
    title: "Why ChatGPT Gives Generic Answers, and How to Fix It",
    description: "ChatGPT sounds generic when your prompt leaves audience, context and format open. Learn seven common causes and the exact fix for each, with examples.",
    excerpt: "A generic answer usually starts with a prompt that leaves too much open. Here is how to spot the cause and fix it in one rewrite.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "why does ChatGPT give generic answers",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "ChatGPT gives generic answers when your prompt could belong to almost anyone. If you do not name the audience, the situation, the limits, and the shape of the answer you want, the model fills those gaps with the most common, safest version of the topic. That version reads smoothly, but it rarely fits your actual job. The fix is not a secret phrase. The fix is giving the model fewer decisions to guess.",
          "Think of a prompt as a brief you would hand to a capable person who has never met you. A brief that says write something good about marketing would produce a bland page from a human too, because good, marketing, and something are all undefined. When you add who will read it, what they already know, what action the text should support, and how long it should be, the same writer can suddenly sound specific. The model works the same way, only faster and with even less knowledge of your situation.",
        ],
      },
      {
        heading: "Cause 1: no audience, so the answer aims at everyone",
        paragraphs: [
          "The fastest way to get a generic answer is to skip the reader. Advice for a first time freelancer, a shop owner with ten years of experience, and a student writing an assignment should not sound the same, yet a prompt with no audience forces one blended answer for all three. The model then chooses middle level language, broad examples, and cautious claims that offend nobody and help nobody in particular.",
          "Name the reader in one plain line. Say who they are, what they already know, and what they are trying to do next. You do not need a long persona story. A short line such as, the reader is a new freelancer sending a first proposal to a small business owner, changes the vocabulary, the examples, and the level of detail in the whole reply.",
        ],
        list: [
          "Weak: Write tips for getting clients.",
          "Stronger: Write tips for a new logo designer who has no reviews yet and is messaging local cafes.",
          "The second version rules out most generic advice before the answer even starts.",
        ],
      },
      {
        heading: "Cause 2: the task is a topic, not a job",
        paragraphs: [
          "Many prompts name a topic instead of a job. Explain social media, tell me about pricing, or help with my resume all describe a subject area, not a finished piece of work. With no clear job, the model defaults to an overview, and overviews are where generic language lives. You get definitions, a list of benefits, and a closing sentence that says consistency is key.",
          "Replace the topic with a verb and a deliverable. Ask for three subject lines, a 120 word follow up email, a study plan for two evenings, or a checklist you can use before sending a proposal. A deliverable has edges. Edges force choices, and choices are what make an answer feel written for you instead of copied from a textbook.",
        ],
        sample: "Before:\nHelp me with pricing for my design work.\n\nAfter:\nRole: You are a pricing coach for freelance designers.\nTask: Give me three ways to price a logo package for a small cafe, with the risk of each option.\nContext: I have two years of experience, no reviews yet, and the cafe wants a logo, a menu header, and social templates.\nFormat: A short table, then one recommendation in under 80 words.",
      },
      {
        heading: "Cause 3: missing context the model cannot invent",
        paragraphs: [
          "Some details only exist in your head, your files, or your situation. Your budget, your deadline, your current draft, your past results, and the rules you must follow are invisible to the model unless you paste them in. Without them, the answer stays at the level of public knowledge, which is exactly the material you could have found in any search result.",
          "Paste the real material, then ask for work on that material. Give the draft email and ask for a tighter version. Give the product features and ask for a description for one buyer. Give the exam date and the topics you keep missing, then ask for a revision plan. Specific input is the strongest cure for generic output, because the model must respond to your facts instead of reciting general ones. Remove names, account details, and anything confidential before you paste, especially client material.",
        ],
      },
      {
        heading: "Cause 4: no format, length, or tone",
        paragraphs: [
          "When format is open, the model picks its house style. That style tends to mean a friendly opening, several headed sections, balanced points, and a summary at the end. It is readable, but it sounds like every other answer, and it often buries the one line you actually needed. Length works the same way. Without a limit, you get more words than the job needs, padded with safe filler.",
          "State the format in the prompt itself. Ask for a table, a numbered list, a script with timed sections, or five options ranked by effort. Add a word limit and a tone in plain words, such as direct, warm, or formal, and say what to avoid, such as hype or jargon. These small instructions remove the default template and replace it with your template.",
        ],
        list: [
          "Format: table, list, script, email, checklist, or step by step plan.",
          "Length: a word count, a number of options, or a reading time.",
          "Tone: one or two plain adjectives, plus words or claims to avoid.",
          "Order: what must come first, and what can be left out entirely.",
        ],
      },
      {
        heading: "Cause 5: vague quality words with nothing behind them",
        paragraphs: [
          "Words like good, engaging, professional, and viral feel like instructions, but they carry almost no information. The model cannot see the standard in your head, so it aims at an average version of engaging, which usually means a question at the start and an exclamation mark near the end. If your last ten answers all sounded similar, vague quality words are often the reason.",
          "Swap each quality word for an observable rule. Instead of engaging, say open with the reader problem in one sentence and use no sentence longer than twenty words. Instead of professional, say no slang, no exclamation marks, and sign off with my first name only. Rules can be followed and checked. Adjectives can only be guessed at.",
        ],
        sample: "Before:\nWrite an engaging post about my new service.\n\nAfter:\nWrite a 90 word post for local shop owners. Open with the cost of a missed booking. Use short sentences. Name one result I can honestly claim, a same day reply to new enquiries. End with one question. No hype words, no exclamation marks.",
      },
      {
        heading: "Cause 6: asking for everything in one prompt",
        paragraphs: [
          "A prompt that asks for research, ideas, a full draft, and a final polish in one go usually gets a shallow version of each. The model spreads its effort across every request, so each part stays at surface level. The result looks complete, which makes it hard to spot that none of it is actually ready to use.",
          "Split the work into steps and keep each step narrow. First ask for angles or options. Pick one yourself, because your judgement is part of the quality. Then ask for a draft of the chosen angle, then ask for a revision pass against a short checklist. Narrow prompts produce specific answers, and your choices between steps keep the final piece from drifting back to the average.",
        ],
      },
      {
        heading: "Cause 7: no example of what good looks like",
        paragraphs: [
          "An example carries more information than a paragraph of description. If you have a past email that worked, a post in the voice you want, or even a rough sketch of the structure, paste it and say match this pattern. Without an example, the model uses its own default pattern, and defaults are the definition of generic.",
          "One short example is enough. Show the structure, not a whole library. You can also give a counter example and name what to avoid, such as the long warm up paragraph many AI answers start with. Pairing one good example with one clear avoid rule is often the difference between an answer you edit for ten minutes and one you can use almost as written.",
        ],
      },
      {
        heading: "A quick diagnostic before you rewrite",
        paragraphs: [
          "When an answer feels generic, resist the urge to just ask again with please be more specific added. Run through the causes in order. Is the reader named. Is there a clear deliverable. Did you paste the real material. Is the format fixed. Did vague adjectives replace rules. Did one prompt try to do four jobs. Is there an example to match. In most cases, two or three of these are missing, and fixing those is faster than starting over.",
          "If you want a shortcut, paste your rough prompt into the prompt enhancer on this site. It rebuilds the prompt into a structured version with a role, a task, context, and format, and it flags weak spots such as a missing audience or an open ended format. You still make the final choices, but the structure stops the model from guessing on your behalf.",
        ],
      },
    ],
    faqs: [
      { q: "Why does ChatGPT sound the same for everyone?", a: "Because a prompt with no audience, context, or format leaves the model to use its most common patterns. Those patterns are shared across millions of answers, so the wording feels familiar. Naming your reader, your material, and your format moves the answer away from the shared default." },
      { q: "Does a longer prompt always give a better answer?", a: "No. Length helps only when the extra words add real information, such as your draft, your limits, or an example. Long prompts full of vague adjectives and repeated instructions can make answers worse. Aim for complete, not long." },
      { q: "What is the single fastest fix for a generic answer?", a: "Add the audience and the deliverable. One line naming who it is for and one line naming the exact output, such as a 120 word email or a five item checklist, removes most of the guessing that causes generic wording." },
      { q: "Should I ask the model to be creative or unique?", a: "Those words rarely help on their own, because they do not describe what unique means for your job. Give a rule instead, such as use an example from a small cafe, avoid common phrases, or open with a number. Specific rules beat quality adjectives." },
    ],
  },
  {
    slug: "structured-prompt-template",
    title: "Structured Prompt Template: Role, Task, Context, Format",
    description: "Copy a structured prompt template built on role, task, context and format, with filled examples for email, study and a freelancer proposal.",
    excerpt: "One template you can reuse for almost any task. Role, task, context, and format, with filled examples you can copy and edit.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "structured prompt template",
    sections: [
      {
        heading: "What a structured prompt is",
        paragraphs: [
          "A structured prompt is a prompt written in labelled parts instead of one loose sentence. Each part answers one question the model would otherwise have to guess. Who should answer, what exactly should be produced, what background matters, and what shape should the answer take. Labelling those parts sounds simple, and it is, but it changes the quality of the reply because nothing important is left implicit.",
          "Structure is not about sounding technical. You do not need special syntax, brackets, or code. Plain labels at the start of each line work well in ChatGPT, Claude, Gemini, and most other chat models. The value is in the thinking the labels force you to do before you press enter. Most weak prompts are weak because one of the four parts is missing, and the template makes the missing part visible.",
        ],
      },
      {
        heading: "The template",
        paragraphs: [
          "Copy the four lines below and fill each one in plain words. Keep each line short. If a line takes more than three sentences, you probably have two tasks hiding in one prompt, and splitting them will help more than adding detail. The order matters a little. Role first sets the lens, task names the deliverable, context supplies your facts, and format fixes the shape of the reply.",
        ],
        sample: "Role: You are a [kind of expert or helper] who [one useful trait].\nTask: [Verb] a [deliverable] for [audience].\nContext: [Your situation, material, limits, and anything to avoid.]\nFormat: [Shape, length, tone, and order of the answer.]",
      },
      {
        heading: "Part 1: role sets the lens",
        paragraphs: [
          "The role line tells the model which knowledge and habits to bring forward. A pricing coach, a patient tutor, and a direct editor will answer the same question in three different ways, and all three could be right for different jobs. Naming the role stops the model from averaging every possible helper into one neutral voice, which is a common cause of bland answers.",
          "Keep the role honest and narrow. You are a senior editor who cuts filler is more useful than you are the best writer in the world. Superlatives add no information and can push the model toward hype. If the task needs care, say so in the role line, for example a tutor who asks one question at a time and waits for my answer. Behaviour rules belong here when they should apply to the whole reply.",
        ],
        list: [
          "Good role: a bookkeeper who explains in plain words for a first time shop owner.",
          "Good role: a study coach who tests me instead of giving answers straight away.",
          "Weak role: an expert genius who knows everything about everything.",
        ],
      },
      {
        heading: "Part 2: task names the deliverable",
        paragraphs: [
          "The task line should start with a verb and end with a thing you can point to. Write, draft, list, compare, rewrite, plan, and check are strong verbs. Help, tell me about, and explain are weak ones, because they name a topic rather than a product. If you cannot picture the finished answer, the model cannot either, and it will default to an overview.",
          "Add the audience inside the task line when you can. Draft a follow up email is a task. Draft a follow up email for a cafe owner who asked for prices last week is a task with a reader built in, and the wording will change to match. One task per prompt is the rule that keeps answers sharp. If you need options first and a draft second, run two prompts and choose between them yourself.",
        ],
      },
      {
        heading: "Part 3: context carries your facts",
        paragraphs: [
          "Context is where your situation enters the prompt. Deadlines, budget limits, past attempts, the draft you already wrote, the rules you must follow, and the things you have already ruled out all belong here. This is the part most people skip, and it is the part that separates a useful answer from a general one, because context is the only material the model cannot get from anywhere else.",
          "Paste real material when you have it. A rough draft, a product list, a set of exam topics, or the exact message you received gives the model something concrete to work on. Before pasting, remove names, contact details, account numbers, and confidential client information. Replace them with simple labels such as Client A. The answer loses nothing and your private details stay private.",
        ],
        list: [
          "Situation: where you are now and what changed.",
          "Material: the draft, data, or message the answer must use.",
          "Limits: time, money, tools, skills, or rules you cannot break.",
          "Avoid list: approaches you already tried or claims you cannot make.",
        ],
      },
      {
        heading: "Part 4: format fixes the shape",
        paragraphs: [
          "Format decides whether the answer is usable the moment it arrives. A table you can compare, a checklist you can tick off, and a script you can read aloud are different products even when the content overlaps. Naming the format, the length, and the tone in the prompt saves you from reformatting a wall of text afterwards, and it stops the model from padding the answer to fill a default structure.",
          "Be specific about length in units you can check. Words, items, minutes, or sentences all work. Add the order when it matters, such as recommendation first, reasons after. Add tone in plain adjectives and name anything to leave out, such as no introduction paragraph or no summary at the end. Small format rules remove most of the editing work people blame on the model.",
        ],
      },
      {
        heading: "Filled example: a work email",
        paragraphs: [
          "Here is the template filled for a common job, a follow up email after a quote. Notice how short each line is. The whole prompt is under eighty words, yet it answers every question the model would otherwise guess at, including how pushy the tone should be and what the email must not do.",
        ],
        sample: "Role: You are a calm account manager who writes short, polite follow ups.\nTask: Draft a follow up email for a cafe owner who received my design quote six days ago and has not replied.\nContext: The quote was for a logo and menu header. I can start next Monday. I do not want to offer a discount. Keep the door open if timing is wrong.\nFormat: Under 90 words. Subject line included. One clear question at the end. No exclamation marks.",
      },
      {
        heading: "Filled example: studying with a quiz",
        paragraphs: [
          "The same four lines work for learning, where the biggest risk is an answer that does the work for you. The role line carries the behaviour rule, one question at a time, and the format line keeps each round short. This turns the model into a practice partner instead of an answer machine, which is better for memory and safer for school rules.",
        ],
        sample: "Role: You are a patient biology tutor who tests me and waits for my answer.\nTask: Quiz me on cell respiration for my exam in nine days.\nContext: I mix up the stages and where each one happens. I have 25 minutes per session. Do not give the answer before I try.\nFormat: One question at a time. After I reply, mark it, explain the mistake in two sentences, then ask the next question.",
      },
      {
        heading: "Filled example: a freelancer proposal",
        paragraphs: [
          "For paid work, context does the heavy lifting. The prompt below names the client type, the deliverables, and an honest limit about experience. That honesty matters. A structured prompt should never ask the model to invent reviews, results, or qualifications you do not have. Structure improves clarity, it does not create proof.",
        ],
        sample: "Role: You are a proposal writer for freelance designers who sounds direct and credible.\nTask: Draft a proposal message for a small bakery that needs a logo and packaging labels.\nContext: I have two years of design experience and a portfolio link to share. No client reviews yet, so do not claim any. I can deliver first concepts in five days.\nFormat: 150 words maximum. Open with their problem, then my plan in three short lines, then one question to start a call.",
      },
      {
        heading: "When structure is overkill",
        paragraphs: [
          "Not every prompt needs four labelled lines. A quick definition, a spelling check, or a simple conversion gains nothing from a role and a format block, and adding them slows you down. Use the full template when the answer will be sent, published, studied from, or acted on. Use a plain sentence when the cost of a mediocre answer is near zero.",
          "A middle path also works. For everyday tasks, task plus format is often enough, such as list five dinner ideas using chicken and rice, under thirty minutes each, in a table. Add role and context when the stakes rise or when the first answer comes back generic. If you would rather not type the labels each time, paste your rough prompt into the prompt enhancer on this site and it will rebuild it in this structure for you, with weak spots flagged.",
        ],
      },
    ],
    faqs: [
      { q: "Does the structured prompt template work in ChatGPT, Claude, and Gemini?", a: "Yes. The four labels are plain language, so any chat model can follow them. You may see small differences in tone between models, but role, task, context, and format are understood everywhere because they describe the job, not a product feature." },
      { q: "How long should each part of the template be?", a: "Short. One or two sentences per line covers most tasks. Context can run longer when you paste a draft or real material. If the task line needs a paragraph, you probably have two tasks and should split the prompt." },
      { q: "What if I do not know what role to use?", a: "Name the kind of helper you would ask in real life, such as a tutor, an editor, a bookkeeper, or a coach. Add one behaviour trait, like explains in plain words or cuts filler. Avoid superlatives, they add no useful direction." },
      { q: "Can I reuse one structured prompt for similar tasks?", a: "Yes, and that is the point. Save the filled template, then swap the context line for each new job. Keeping the same role and format across similar tasks gives you consistent answers that are easier to compare and edit." },
    ],
  },
  {
    slug: "why-your-prompt-gets-weak-answers",
    title: "Why Your Prompt Gets Weak Answers",
    description: "Most weak AI answers start before the model replies. Learn the prompt habits behind vague answers and rewrite them with role, audience and format.",
    excerpt: "Vague words, no audience, and no format force the AI to guess. Here is how to name what you want so the same model sounds smarter.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "why your prompt gets weak answers",
    sections: [
      {
        heading: "The answer is weak because the brief was weak",
        paragraphs: [
          "Most weak answers start before the model replies. When a prompt uses vague words, names no audience, and sets no format, the AI has to guess at almost every decision that shapes the result. It guesses safely, because safe is what the average of millions of texts looks like. You then read an answer that is correct in a general way and useful in almost no specific way, and it feels like the model is not very smart.",
          "The encouraging part is that the same model usually sounds much smarter the moment the brief improves. Name the role, the audience, the expected output, and one example, and the reply tightens up fast. This guide walks through the habits that weaken prompts, in the order they tend to do the most damage, with a rewrite for each one so you can see the change instead of just reading about it.",
        ],
      },
      {
        heading: "Habit 1: asking about a topic instead of asking for a product",
        paragraphs: [
          "Prompts like help me with marketing or tell me about study techniques ask about a topic. The model responds the only way it can, with an overview. Overviews list familiar points, avoid commitment, and end with advice so broad it cannot be acted on. If your answer could be pasted into a textbook without changing a word, a topic prompt is usually why.",
          "Ask for a product instead. A product has a shape and a finish line, such as five headline options, a one page plan, a rewritten paragraph, or a checklist for a specific morning. Once the product is named, the model must make choices about what belongs inside it, and those choices are where usefulness lives. A good test is simple. Could you tell, at a glance, whether the answer is done. If not, the task is still a topic.",
        ],
        sample: "Before:\nHelp me with content for my shop.\n\nAfter:\nRole: You are a content planner for small local shops.\nTask: Plan seven short posts for a bakery with one staff member filming on a phone.\nContext: Best sellers are sourdough on weekends and filled croissants on weekdays. No discounts this month.\nFormat: A table with day, hook line, what to film, and one call to action.",
      },
      {
        heading: "Habit 2: leaving the audience blank",
        paragraphs: [
          "An answer for everyone is written for no one. Without a named reader, the model picks middle level language, middle level examples, and advice that assumes average money, average time, and average skill. Your real reader is rarely average in the ways that matter. A beginner needs different words than an expert, and a busy owner needs a shorter answer than a student with an evening free.",
          "One line fixes this. Say who will read or use the answer, what they already know, and what they need to do next. The reader is a first time manager preparing for a difficult conversation is enough. So is the reader is a parent with twenty minutes after work. Audience lines feel small, but they steer vocabulary, examples, length, and tone all at once.",
        ],
      },
      {
        heading: "Habit 3: using quality words as instructions",
        paragraphs: [
          "Good, professional, engaging, and high quality are verdicts, not instructions. They describe how you will judge the answer, not how to produce it. The model cannot see your standard, so it aims at a common version of professional, which often means stiff, or a common version of engaging, which often means a question and an exclamation mark. The result misses your taste in a predictable way.",
          "Translate each quality word into a rule you could check. Professional becomes no slang, short paragraphs, and a plain sign off. Engaging becomes open with the reader problem and use one concrete number. High quality becomes every claim needs an example or it gets cut. Rules are less flattering to write, but they are the part of the prompt the model can actually follow.",
        ],
        list: [
          "Instead of engaging, write the opening move you want.",
          "Instead of professional, name what to avoid and how to sign off.",
          "Instead of detailed, name the parts the answer must cover.",
          "Instead of short, give a word count or a number of items.",
        ],
      },
      {
        heading: "Habit 4: hiding the real material",
        paragraphs: [
          "People often describe their material instead of pasting it. I have a draft email, can you improve it, gives the model nothing to improve, so it invents a polite template that ignores your actual words. The same happens with product details, exam topics, job descriptions, and client messages. Description forces invention, and invention is where generic answers and quiet errors come from.",
          "Paste the real thing, cleaned of private details. Replace names with labels, remove contact details and account numbers, and keep the parts that carry meaning. Then ask for a specific operation on that material, such as cut this to half the length, find the three weakest lines, or turn these notes into a plan. Working on real material is the single biggest upgrade most prompts can get.",
        ],
      },
      {
        heading: "Habit 5: no format, so the default format wins",
        paragraphs: [
          "Every model has a house style it falls back on when you do not specify one. Expect a friendly opening, headed sections, balanced points, and a summary. That style is fine for reading and poor for using. You wanted a checklist and got an essay. You wanted options to compare and got paragraphs you must mine for the differences yourself.",
          "Name the format and the length together. A table with three columns, five options ranked by effort, a script under sixty seconds, or an email under ninety words all give the answer a container. Containers force selection. Selection is what turns a pile of true statements into a tool you can use in the next five minutes.",
        ],
        sample: "Before:\nWrite something about saving money on groceries.\n\nAfter:\nList eight ways a family of four can cut grocery spending without changing meals much. Table format with the change, estimated effort, and what to watch out for. Skip advice about coupons and bulk buying, neither fits our situation.",
      },
      {
        heading: "Habit 6: stacking four jobs into one prompt",
        paragraphs: [
          "Research this, give me ideas, write the full draft, and polish it sounds efficient, but it produces a shallow pass at each stage. The model cannot show you the options and wait for your judgement, so it chooses for you, and its choices drift toward the average. You end up editing a finished looking piece whose direction you never approved.",
          "Work in steps and keep your judgement in the loop. Ask for angles first. Choose one, or blend two. Then ask for a draft of the chosen angle. Then ask for a revision against a short checklist you write. Each step is a narrow prompt, narrow prompts get specific answers, and the final piece carries your decisions instead of the model defaults.",
        ],
      },
      {
        heading: "Habit 7: never showing an example",
        paragraphs: [
          "An example teaches faster than a description. One past email in your voice, one post with the structure you like, or one answer you rated highly tells the model more about your standard than a paragraph of adjectives. Without an example, the model uses its own standard, and its standard is the average of everyone, which is why so many answers sound like cousins.",
          "Keep a small folder of examples that worked. Paste one into the prompt and say match this structure and tone, new topic below. Add one avoid rule if there is a habit you dislike, such as long warm up paragraphs or hype words. Example plus avoid rule is a compact brief, and it is often the difference between heavy editing and light editing.",
        ],
      },
      {
        heading: "A two minute rewrite routine",
        paragraphs: [
          "Before you send a prompt that matters, read it once and check five things. Is there a named reader. Is the deliverable a product with a finish line. Did you paste the real material, cleaned of private details. Are format and length stated in checkable units. Did quality words get translated into rules. Fixing even two of these usually lifts the answer more than switching models or adding please be detailed at the end.",
          "If you want the routine done for you, paste the rough prompt into the prompt enhancer on this site. Choose a role and a use case, and it rebuilds your prompt into a structured version while flagging red flags such as a missing audience or an open format. Read the flags, not just the rewrite, because the flags teach you what to fix next time on your own.",
        ],
      },
    ],
    faqs: [
      { q: "Why do my AI answers sound smart but say nothing useful?", a: "That pattern usually comes from a topic prompt with no audience and no deliverable. The model fills the space with true general statements. Name the reader, the exact product you want, and the format, and the same model will commit to specific, usable content." },
      { q: "Is it better to write one long prompt or several short ones?", a: "Several short ones, for anything with stages. Ask for options, choose, then ask for a draft, then a revision. One long prompt that stacks research, ideas, drafting, and polish tends to give a shallow version of each stage." },
      { q: "How much context is too much context?", a: "Context is too much when it stops changing the answer. Your draft, your limits, and your deadline change the answer. Your life story usually does not. Paste material the answer must use, and keep background to the facts that rule options in or out." },
      { q: "What should I check first when an answer disappoints me?", a: "Check the audience line and the deliverable line first. Those two missing pieces cause most weak answers. Then check format and whether you pasted the real material. Fix the prompt before blaming the model, because the prompt is the part you control." },
    ],
  },
  {
    slug: "hook-body-cta-in-plain-words",
    title: "Hook, Body, CTA in Plain Words",
    description: "A hook earns the next few seconds, the body pays the hook promise, and the call to action asks for one thing. Learn the structure with examples.",
    excerpt: "Three parts, three jobs. A hook that earns attention, a body that keeps its promise, and one clear call to action.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "hook body CTA prompt template",
    sections: [
      {
        heading: "Three parts, three jobs",
        paragraphs: [
          "Almost every short piece of content that works, a reel, a post, a short email, even a spoken pitch, is built from three parts. The hook earns the next few seconds of attention. The body pays the promise the hook made, one idea at a time. The call to action, the CTA, asks for one clear next step. When a piece feels flat, one of these parts is usually missing, weak, or doing another part job badly.",
          "This structure is not a trick and it does not guarantee views. No structure can promise that, and you should be careful with anyone who says it can. What the structure does is remove the common leaks. It stops you opening with background nobody asked for, wandering through five half ideas, and ending with three competing requests that cancel each other out. Plain, honest, and repeatable beats clever and fragile.",
        ],
      },
      {
        heading: "The hook: earn the next three seconds",
        paragraphs: [
          "A hook is the first line, the first frame, or the first sentence, and its only job is to make the right person keep going. It does this by naming a problem, a result, a mistake, or a tension the reader already cares about. Your sourdough is flat because of one step you rush works because a baker with flat loaves recognises herself instantly. Today I want to talk about bread does not, because it promises nothing and filters nobody.",
          "Good hooks are specific and honest. Specific means a number, a situation, or a named mistake instead of a vague promise. Honest means the body can actually pay what the hook claims. A hook that overpromises may win the first seconds and lose the trust, the save, and the follow. Write the hook last if that helps. Many people draft the body first, find the strongest true line inside it, and promote that line to the top.",
        ],
        list: [
          "Problem hook: name the pain in the reader words, not your jargon.",
          "Mistake hook: point at one common error and promise the fix.",
          "Result hook: state a believable outcome and the constraint it happened under.",
          "Question hook: ask something the reader has genuinely wondered, then answer it.",
        ],
      },
      {
        heading: "The body: pay the promise, one idea at a time",
        paragraphs: [
          "The body is where trust is built or spent. If the hook promised one step you rush, the body should name that step early, show it, and explain why it matters, before adding anything else. Delaying the payoff to build suspense usually backfires in short content. People do not feel teased, they feel misled, and they leave. Deliver the core point fast, then deepen it.",
          "Keep the body to one main idea with supporting detail, rather than five ideas at headline level. One idea can carry an example, a quick demonstration, a before and after, or a short story with a point. Five ideas can carry none of those, so the piece feels busy and leaves nothing behind. If you have five ideas, you have five pieces of content. That is good news, not a problem.",
        ],
        sample: "Hook:\nYour follow up emails get ignored because they ask for a decision before giving a reason.\n\nBody:\nMost follow ups say just checking in, which gives the reader nothing new to respond to. Add one useful line instead. A start date you can offer, a short answer to their last question, or a relevant example. Now replying is easy because you gave them something to reply to.\n\nCTA:\nSave this for the next quote you send, and tell me which line you would add.",
      },
      {
        heading: "The CTA: ask for one action only",
        paragraphs: [
          "A call to action tells the reader what to do next, and it works best when it asks for exactly one thing. Save this, comment with your situation, book a call, download the checklist, or reply with one word are all clear asks. Stacking three of them, follow me, share this, and check the link in my bio, splits attention and usually gets none of them. One ask, stated plainly, near the end.",
          "Match the CTA to the value just delivered. A teaching piece earns a save or a share. A story earns a comment. A demonstration of a service can earn a message or a booking, if the body actually showed the service working. Asking for a purchase after a thin tip feels like an ambush, and readers punish it by leaving. Earn the size of the ask with the size of the payoff.",
        ],
      },
      {
        heading: "Where the structure usually breaks",
        paragraphs: [
          "The first common break is a hook that promises one thing and a body that delivers another. It happens when the hook is written for clicks and the body is written from habit. The fix is a matching check. Read the hook, then read the first two lines of the body, and ask whether a stranger would feel the promise being kept. If not, rewrite the weaker of the two until they agree.",
          "The second break is a body with no order. Points arrive in the sequence you thought of them, not the sequence a newcomer needs. Put the payoff first, the explanation second, and the extra detail last, so someone who leaves halfway still leaves with the main point. The third break is a missing CTA, where the piece simply stops. Even a soft ask, tell me if this matches your experience, gives the reader a door to walk through.",
        ],
        list: [
          "Mismatch: hook promises a fix, body gives background. Align them.",
          "Delay: payoff saved for the end. Move the core point up front.",
          "Pile up: five ideas, none developed. Split into separate pieces.",
          "Double ask: two or three CTAs competing. Keep one.",
          "No ask: the piece ends flat. Add one clear next step.",
        ],
      },
      {
        heading: "Using AI to draft hook, body, and CTA",
        paragraphs: [
          "AI is useful here as a drafting partner, not as the author of your claims. Give it your real point, your audience, and your honest proof, then ask for the three parts separately so you can judge each one. Asking for a finished viral script invites invented results and borrowed hype. Asking for three hook options based on your actual tip keeps you in control of the truth.",
          "The prompt below follows the structured pattern used across this site. Role, task, context, and format. Notice that the context line carries the honest limits, what you can and cannot claim. That line is doing quiet but essential work. It stops the model from upgrading your modest, true result into a promise you cannot stand behind.",
        ],
        sample: "Role: You are a short form content editor who values clarity over hype.\nTask: Draft hook, body, and CTA options for a 40 second video for freelance designers.\nContext: My tip is adding one useful line to follow up emails instead of just checking in. I cannot claim revenue results. My audience sends quotes and hears nothing back.\nFormat: Three hook options first. Then one body under 90 words that pays the strongest hook. Then one CTA asking for a save or a comment, not both.",
      },
      {
        heading: "A simple practice routine",
        paragraphs: [
          "Take one idea you already know well and write the three parts on separate lines. Hook in one sentence. Body in five sentences or fewer, payoff first. CTA in one sentence with one verb. Read it aloud and time it. If the hook needs the body to make sense, it is not a hook yet. If the body needs a second idea to feel complete, the first idea needs an example instead.",
          "Repeat with the same idea for a different audience and notice how the hook changes while the core point stays. That exercise teaches the real skill, which is matching a true point to a specific reader. When you want a second pair of eyes, paste your draft prompt into the prompt enhancer on this site. It returns a structured version with hook, body, and CTA sections and flags weak spots such as a missing audience or competing asks.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a hook be?", a: "One sentence or one short line for most short content. The hook has to land before the reader decides to scroll, so it should name the problem, mistake, or result immediately. If it needs a second sentence to make sense, move the clearest line to the top." },
      { q: "Can I use hook, body, and CTA for emails and posts, not just video?", a: "Yes. The subject line or first line is the hook, the middle pays the promise, and the closing line asks for one action. The structure is about attention and trust, not about a single platform." },
      { q: "What if my content has no product to sell?", a: "The CTA does not have to sell. Save this, share it with one person, reply with your experience, or try the step today are all valid asks. Match the ask to the value delivered and keep it to one action." },
      { q: "Does a strong hook guarantee views?", a: "No. A clear hook improves the chance that the right people stay, but reach also depends on the platform, timing, topic demand, and the quality of the body. Be wary of any template that promises viral results. Promise fit instead, a hook the body honestly pays." },
    ],
  },
  {
    slug: "browser-analysis-and-your-privacy",
    title: "Browser Analysis and Your Privacy",
    description: "What it means when a prompt tool runs in your browser, what it does not mean, and how to check any free tool before pasting client work or exam notes.",
    excerpt: "A tool that runs in your browser never receives your text. Here is what that protects, what it does not, and how to verify the claim.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "browser based prompt analyzer privacy",
    sections: [
      {
        heading: "Why privacy matters for a prompt tool",
        paragraphs: [
          "People paste surprisingly sensitive material into prompt tools. A client brief with pricing. A draft email about a difficult colleague. Exam notes, unpublished business ideas, a resume with a home address, a message from a customer with order details. The prompt feels private because it sits in a small box on your screen, but where that text travels after you press a button depends entirely on how the tool is built.",
          "That is why the phrase runs in your browser matters, and also why it deserves a closer look instead of blind trust. This guide explains what browser based analysis actually means, what it protects you from, what it does not protect you from, and how to check the claim on any free tool, including this one, before you paste something you would not want stored on a server you do not control.",
        ],
      },
      {
        heading: "What runs in your browser really means",
        paragraphs: [
          "A web page is mostly code your browser downloads and then executes on your own device. When a tool is built to run in the browser, the analysis logic is part of that downloaded code. You type or paste text, the code on your device reads it, checks it, and shows a result, all without sending the text anywhere. The server sent you the tool, but it never receives your words.",
          "Compare that with a server based tool. There, pressing the button uploads your text to a company computer, which processes it and sends back a result. That design is not automatically bad. Many good services work that way, and some tasks, like calling a large AI model, require it. The difference is custody. With server processing, your text exists, at least briefly, on machines you do not control, under policies you probably have not read.",
        ],
        list: [
          "Browser based: the code comes to your text. Your text stays on your device.",
          "Server based: your text goes to the code. A copy travels over the network.",
          "Account based: your text may also be saved to a history tied to your login.",
        ],
      },
      {
        heading: "What browser analysis protects",
        paragraphs: [
          "The main protection is simple. Text that never leaves your device cannot be logged, breached, sold, or read by the tool operator, because the operator never had it. For client work under confidentiality expectations, unpublished ideas, and personal drafts, that removes a whole category of risk in one move. There is no database of your prompts to leak later, because no database was created.",
          "It also removes the account question. Tools that process locally often need no sign up, because there is no server side history to attach to a user. No account means no password to reuse, no profile built from your inputs, and no settings page where data retention options hide. You open the page, use the tool, close the tab, and the session ends with nothing stored on the other side.",
        ],
      },
      {
        heading: "What it does not protect",
        paragraphs: [
          "Browser based does not make the whole internet private, and it is worth being precise about the limits. The page itself still loads from a server, so the operator can see ordinary visit information such as your IP address and which page you opened, the same as almost any website. Analytics scripts, if a site uses them, may record page views and clicks. That is different from recording your pasted text, but it is not nothing, and a trustworthy site should say what it measures.",
          "Your own device is the other limit. Browser extensions can read page content. Shared computers keep history. Screenshots, clipboard managers, and sync features can copy text to places you forget about. And the moment you paste your improved prompt into a chat model, that model provider terms apply to what you send them. Local analysis protects one step of the journey. You still control the other steps, and you should treat them with the same care.",
        ],
        list: [
          "The site can still see that you visited, like any website.",
          "Extensions and shared devices can expose what you type.",
          "Pasting the result into an AI chat sends it to that provider.",
          "A privacy claim is only as good as the code actually shipped.",
        ],
      },
      {
        heading: "How to check a privacy claim yourself",
        paragraphs: [
          "You do not need to be a developer to run a few sensible checks. First, read the wording. Vague phrases like we value your privacy say little. Specific wording, your text is analysed in your browser and is not uploaded, makes a claim you can test. Second, look for an account wall. A tool that demands sign up before showing anything is usually storing something, even if only your usage.",
          "Third, try the offline test on tools that claim local processing. Load the page fully, then turn off your connection or switch on airplane mode, and use the tool. If analysis still works with no network, the text cannot be travelling to a server during that step. Fourth, open the privacy page and look for plain answers about analytics, cookies, and contact forms. A site can be honest about measuring page views while still never receiving your prompt text. Those are separate questions and a good policy answers both.",
        ],
        sample: "A quick check before pasting sensitive text:\n1. Does the page say, in plain words, that text stays in the browser?\n2. Can you use it without an account?\n3. Does it still work after loading, with your connection off?\n4. Does the privacy page separate page analytics from your input text?\n5. Have you removed names and account details anyway?",
      },
      {
        heading: "Clean the text before you paste, anywhere",
        paragraphs: [
          "Even with a local tool, cleaning your input is a habit worth keeping, because you will often paste the improved prompt into a chat model next. Replace client names with labels like Client A. Remove email addresses, phone numbers, order numbers, and anything that identifies a person who did not agree to be in your prompt. The model does not need real names to help you write, plan, or study.",
          "The same applies to your own details. A resume prompt rarely needs your home address. A budgeting prompt rarely needs account numbers. A health related prompt should stay general and should never replace proper medical advice. Ask what the answer actually requires, and paste only that. Minimum necessary input is a simple rule that protects you on every tool, local or not.",
        ],
      },
      {
        heading: "How this site handles your prompt",
        paragraphs: [
          "The prompt enhancer on AI Workbenches is built to analyse your text in your browser. You choose a role and a use case, paste your rough prompt, and the structured rewrite, the red flags, and the hook, body, and CTA sections are produced on your device. There is no account to create and no prompt history stored on a server, because your text is not uploaded for analysis.",
          "That design choice is deliberate, and it matches how people actually use the tool, with drafts and ideas they are not ready to share. It does not remove your responsibility for the next step. When you copy the improved prompt into ChatGPT, Claude, Gemini, or any other service, read that provider policy and keep confidential details out. Local analysis plus cleaned input is a strong combination, and it costs you about ten seconds of care.",
        ],
      },
      {
        heading: "Questions to ask any free tool",
        paragraphs: [
          "Free tools earn money somehow, through ads, upgrades, data, or goodwill toward a paid product. None of those models is automatically dishonest, but you are entitled to know which one you are using. If a page cannot explain, in plain words, where your text goes and how the tool is funded, treat that silence as information and keep sensitive material out.",
          "The safest pattern is boring and effective. Prefer tools that process locally for drafts and private material. Clean names and numbers out of anything you paste anywhere. Keep accounts only where the saved history is genuinely worth it. And test privacy claims with the offline check instead of trusting badges. Privacy is mostly a set of small, repeatable decisions, and you make most of them before you press the button.",
        ],
      },
    ],
    faqs: [
      { q: "If a tool runs in my browser, can the site see my prompt?", a: "Not if the claim is true and the code is built that way. The analysis happens on your device, so your text is never sent to the server. The site can still see ordinary visit information, like which page loaded, which is why the privacy page should explain analytics separately." },
      { q: "How can I test whether analysis is really local?", a: "Load the page completely, disconnect from the internet or enable airplane mode, then run the tool. If it still analyses your text with no connection, that step cannot be uploading your words. Reconnect afterwards for normal browsing." },
      { q: "Is it safe to paste client work into a browser based tool?", a: "It is much safer than uploading it, because the text stays on your device. Still, remove client names and confidential details as a habit, especially since you may paste the improved prompt into an AI chat next, where that provider policy applies." },
      { q: "Does no sign up mean a tool is private?", a: "It is a good sign, because there is no account history to store, but it is not proof on its own. Combine it with clear wording about local processing, the offline test, and a privacy page that separates page analytics from your input text." },
    ],
  },
  {
    slug: "expected-output-the-steering-line",
    title: "Expected Output: The Steering Line of a Prompt",
    description: "Writing the exact result you want before the prompt is the strongest steering line you have. Format, length, audience and tone beat ten adjectives.",
    excerpt: "Format, length, audience, and tone in one sentence. The expected output line quietly decides whether an answer is usable.",
    date: "2026-12-16",
    readingTime: "6 min read",
    keyword: "expected output prompt writing",
    sections: [
      {
        heading: "One line that steers the whole answer",
        paragraphs: [
          "Writing the exact result you want, before or inside the prompt, is the strongest steering line you have. Format, length, audience, and tone in one sentence beats ten adjectives scattered through a paragraph. That single line tells the model what done looks like, and a model that knows what done looks like makes far better choices about everything else, from which details to include to which to leave out.",
          "Most people skip this line because it feels obvious in their own head. They picture a short email, a tidy table, or a script they can read aloud, then they write a prompt that mentions none of it. The model, unable to see the picture, produces its default container, and the user spends ten minutes reformatting. The steering line closes that gap in about fifteen words.",
        ],
      },
      {
        heading: "What the steering line contains",
        paragraphs: [
          "A complete expected output line answers four questions. What shape is the answer, how long is it, who is it for, and how should it sound. A table of five options for a first time freelancer, ranked by effort, in plain direct language contains all four. So does a ninety word follow up email for a cafe owner, polite, one question at the end. Neither line is fancy. Both are checkable, which is the point.",
          "Checkable is the word to remember. You can count ninety words, see five rows, and confirm one question. You cannot check engaging or high quality without arguing with yourself. When the expected output is checkable, you can also ask the model to revise against it, and revision prompts become precise instead of emotional. Make it match the line is a better instruction than make it better.",
        ],
        list: [
          "Shape: table, list, email, script, checklist, plan, or rewrite.",
          "Length: words, items, minutes, or sentences, in numbers.",
          "Audience: the named reader and what they need next.",
          "Tone: one or two plain adjectives, plus what to avoid.",
        ],
      },
      {
        heading: "Format decides whether you can use the answer",
        paragraphs: [
          "Content and container are different decisions, and the container decides usability. The same pricing advice is hard work as three paragraphs and easy work as a table with option, risk, and best for columns. The same study material is forgettable as an essay and practical as a quiz with one question at a time. When you name the format, you are choosing the tool the answer becomes.",
          "Choose format from the next action, not from habit. If you will compare, ask for a table. If you will follow steps, ask for a numbered checklist in order. If you will send it, ask for the message itself with subject line included, not advice about the message. If you will speak it, ask for a script with timing. Working backwards from use is the fastest way to pick the right container.",
        ],
        sample: "Weak steering:\nGive me ideas for improving my proposal.\n\nStrong steering:\nExpected output: a table with three proposal improvements for a new freelance designer, columns for the change, why it helps, and an example line I can copy. Plain direct tone. No advice about lowering prices.",
      },
      {
        heading: "Length is a quality tool, not just a limit",
        paragraphs: [
          "A length limit forces selection, and selection is where quality hides. Ask for ten ideas and you get ten, including the weak ones the model added to fill the count. Ask for the three strongest ideas, ranked, and the model must judge its own list before showing it. Ask for ninety words and filler sentences become expensive, so they get cut before you ever see them.",
          "Use length in both directions. A maximum stops padding. A minimum, used carefully, stops thin answers when you genuinely need depth, such as explain each stage in at least three sentences with one example. The trick is tying length to purpose. Short for sending, longer for learning, exact for scripts and posts with platform limits. Vague length words like brief and detailed leave the decision to the default again.",
        ],
      },
      {
        heading: "Audience and tone belong in the same line",
        paragraphs: [
          "Audience and tone are often treated as decoration, but they change word choice, examples, and how much background the answer explains. A checklist for an experienced shop owner can use trade terms and skip basics. The same checklist for a first week employee must define terms and slow down. Putting the audience in the steering line keeps those choices consistent from the first sentence to the last.",
          "Tone works best as plain adjectives plus an avoid rule. Warm but direct, no hype. Formal, no slang, no exclamation marks. Friendly tutor, short sentences, no jargon without a definition. The avoid rule does half the work, because models drift toward common habits, and naming the habit you dislike is the fastest way to stop it appearing in your answer.",
        ],
      },
      {
        heading: "Write the steering line before the prompt",
        paragraphs: [
          "Here is a small habit that changes results. Before writing the prompt, write the expected output line on its own, as if describing a finished product to a colleague. A one page revision plan for nine days, two sessions a day, weakest topics first. A 150 word proposal message, problem first, plan in three lines, one question to close. If you cannot describe the finished product, you are not ready to prompt, and five minutes of thinking will save twenty minutes of editing.",
          "Then build the prompt around that line. Add the role that should produce it, the context and material it must use, and paste the steering line in as the format section. This is the same order the structured prompt template on this site uses, and it is why the template works. The destination is fixed first, so every other instruction has something to aim at.",
        ],
        sample: "Steering line first:\nExpected output: a 60 second spoken script for local shop owners, hook in the first sentence, one tip, one honest example, ends with a save request. Plain words, no hype claims.\n\nThen the prompt:\nRole: short form editor. Task: draft the script above. Context: my tip is adding one useful line to follow up emails. I cannot claim revenue results.",
      },
      {
        heading: "Use the steering line to revise",
        paragraphs: [
          "The steering line keeps working after the first answer. Instead of asking for a better version in general, point at the gap between the answer and the line. This is 140 words, cut to 90 without losing the question at the end. The table has no example column, add one. The tone drifted into hype in paragraph two, rewrite that paragraph plainly. Each revision request becomes small, specific, and easy for the model to obey.",
          "This also protects you from endless regenerating. If an answer matches the steering line and still feels wrong, the line itself may be wrong, and that is useful information about your actual goal. Adjust the line, not just the wording. Many prompt frustrations turn out to be unclear goals wearing a prompt costume, and the steering line is where that becomes visible.",
        ],
      },
      {
        heading: "Where the enhancer fits",
        paragraphs: [
          "If writing the steering line feels like one step too many, paste your rough prompt into the prompt enhancer on this site. Pick a role and a use case, and the tool rebuilds your prompt with the expected output made explicit, alongside red flags for missing audience, format, or length. Read the format section of the rewrite closely. That section is your steering line, and learning to write it yourself is the skill that transfers to every model you will ever use.",
          "Start small. For your next three prompts that matter, write the expected output line first and keep it checkable. Shape, length, audience, tone, one avoid rule. You will likely notice the answers arriving closer to usable, with less reformatting and fewer follow up corrections. That is not a trick or a secret phrase. It is simply telling the model what done looks like, before it starts.",
        ],
      },
    ],
    faqs: [
      { q: "What is an expected output line in a prompt?", a: "It is one sentence that describes the finished answer, covering shape, length, audience, and tone. For example, a ninety word follow up email for a cafe owner, polite, one question at the end. It steers the model toward a usable result instead of a default format." },
      { q: "Where should the expected output go in the prompt?", a: "Near the end works well, as the format section, after role, task, and context. What matters more is that you write it before sending, so the destination is clear. In a structured prompt it is the format line." },
      { q: "How specific should length be?", a: "Use numbers you can check, such as words, items, minutes, or sentences. Brief and detailed are too vague and leave the decision to the model default. Tie the length to the use, short for sending, longer for learning." },
      { q: "Can the steering line help with revisions?", a: "Yes. Compare the answer with the line and name the exact gap, such as over the word limit, missing a column, or tone drift in one paragraph. Specific revision requests work far better than asking for a better version in general." },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function relatedGuides(slug: string, count = 3): Guide[] {
  const index = guides.findIndex((g) => g.slug === slug);
  if (index === -1) return guides.slice(0, count);
  const ordered = [...guides.slice(index + 1), ...guides.slice(0, index)];
  return ordered.slice(0, count);
}
