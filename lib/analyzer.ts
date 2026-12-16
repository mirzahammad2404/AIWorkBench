export const ROLES = ["Content Writer","Student","Employee","Marketer","Developer","Business Owner","Teacher","Job Seeker"] as const;
export type Role = typeof ROLES[number];
export type Flag = { severity: "high" | "medium" | "low"; title: string; fix: string };
export type Section = { title: string; body: string };
export type Analysis = { flags: Flag[]; strengths: string[]; hookType: string; sections: Section[]; enhanced: string };

const VAGUE = ["good","nice","best","amazing","great","something","stuff","things","very","really","just","some","many","various","etc","quality","engaging","viral","perfect"];
const CTA_WORDS = ["follow","subscribe","comment","share","save","click","buy","join","download","sign up","book","dm","message","link in bio","try","start","get"];
const FORMAT_WORDS = ["list","table","bullet","heading","paragraph","script","caption","email","essay","steps","outline","json","code","summary","points","sections","words","characters","seconds","minutes"];
const AUDIENCE_WORDS = ["audience","students","beginners","customers","clients","followers","viewers","readers","team","manager","recruiter","users","parents","owners","freelancers","creators"];
const CONTEXT_WORDS = ["because","for","about","topic","goal","purpose","background","currently","problem","challenge","niche","industry","class","exam","company","product"];

function has(text: string, words: string[]) { return words.filter((w) => new RegExp(`\\b${w.replace(/ /g, "\\s+")}\\b`).test(text)); }
function firstLine(text: string) { return text.trim().split(/\n+/)[0]?.trim() || ""; }
function sentences(text: string) { return text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean); }
function cap(s: string) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
function clean(s: string) { return s.replace(/\s+/g, " ").replace(/[.\s]+$/, "").trim(); }

export function detectHook(text: string): string {
  const line = firstLine(text).toLowerCase();
  if (!line) return "none";
  if (line.includes("?")) return "question";
  if (/\d/.test(line)) return "stat or number";
  if (/\b(i|my|when i|last year|yesterday|story)\b/.test(line)) return "story";
  if (/\b(stop|never|always|nobody|everyone|secret|mistake|wrong|truth)\b/.test(line)) return "bold claim";
  if (/\b(how|why|what)\b/.test(line)) return "curiosity";
  return "weak or missing";
}

type Kind = "reel" | "blog" | "essay" | "ad" | "email" | "cover" | "lesson" | "code" | "caption" | "generic";

function detectKind(all: string): Kind {
  if (/\b(reel|tiktok|shorts?|video script|youtube script)\b/.test(all)) return "reel";
  if (/\b(ad copy|advert|facebook ad|instagram ad|google ad|sales page|landing page)\b/.test(all)) return "ad";
  if (/\b(essay|assignment|homework|dissertation)\b/.test(all)) return "essay";
  if (/\b(blog|article|newsletter|seo)\b/.test(all)) return "blog";
  if (/\b(cover letter|resume|cv|linkedin profile)\b/.test(all)) return "cover";
  if (/\b(lesson|worksheet|quiz|teach|class plan)\b/.test(all)) return "lesson";
  if (/\b(code|function|bug|api|component|python|javascript|typescript|react|next\.?js|node)\b/.test(all)) return "code";
  if (/\b(email|cold outreach|follow[- ]?up message)\b/.test(all)) return "email";
  if (/\b(caption|instagram post|linkedin post|tweet|thread)\b/.test(all)) return "caption";
  return "generic";
}

function extractTopic(useCase: string, raw: string): string {
  const goal = clean(raw.toLowerCase()).match(/\bfor\s+(\w+)\s+to\s+(get|find|win|grow|sell|learn|start)\s+(.+)$/);
  if (goal) return `${goal[2] === "get" ? "getting" : goal[2] + "ing"} ${clean(goal[3]).replace(/\b(make it|viral|engaging)\b.*$/, "").trim()} as a ${goal[1].replace(/s$/, "")}`;
  const found: string[] = [];
  for (const src of [raw, useCase]) {
    const s = clean(src.toLowerCase());
    const m = s.match(/\b(?:about|on the topic of|on|regarding)\s+(.+)$/) || s.match(/\bfor\s+(?:a|an|my|the)?\s*(.+)$/);
    if (m) {
      let t = clean(m[1])
        .replace(/\b(make it|keep it|it should|please|with hook.*|for beginners|for class)\b.*$/, "")
        .replace(/\b(to get|so that|that will|which will)\b.*$/, "")
        .replace(/\b(viral|engaging|good|nice|perfect)\b/g, " ");
      t = clean(t);
      if (t.length >= 3 && t.length <= 70) found.push(t);
    }
  }
  if (found.length) return found.find((t) => t.split(/\s+/).length >= 2) || found[0];
  const stripped = clean(raw.toLowerCase())
    .replace(/^(please\s+)?(write|create|make|generate|draft|give me|help me( with)?)\s+(a|an|the|some)?\s*/, "")
    .replace(/\b(good|nice|great|engaging|viral|perfect|best)\b/g, " ");
  const t = clean(stripped).split(/\s+/).slice(0, 8).join(" ");
  return t.length >= 3 ? t : "your topic";
}

function extractAudience(all: string, role: Role): string {
  const m = all.match(/\bfor\s+(beginners?|students?|freelancers?|creators?|small business owners?|business owners?|customers?|clients?|parents?|teachers?|job seekers?|marketers?|developers?|managers?|remote workers?|couples?|brides?)\b/);
  if (m) return m[1];
  const byRole: Record<Role, string> = {
    "Content Writer": "busy scrollers who decide in the first three seconds",
    "Student": "your teacher or examiner, who wants clear structure and your own understanding",
    "Employee": "a busy manager who needs the decision and the next step fast",
    "Marketer": "a cold audience who has never heard of the offer",
    "Developer": "a developer who will copy, run and maintain this code",
    "Business Owner": "a potential customer comparing you with two competitors",
    "Teacher": "learners meeting this topic for the first time",
    "Job Seeker": "a recruiter scanning for proof you can do this specific job",
  };
  return byRole[role];
}

function extractLimit(all: string, kind: Kind): string {
  const sec = all.match(/(\d+)\s*(?:seconds?|secs?)\b/);
  const min = all.match(/(\d+)\s*(?:minutes?|mins?)\b/);
  const words = all.match(/(\d[\d,]*)\s*words?\b/);
  if (words) return `about ${words[1]} words`;
  if (sec && kind === "reel") return `${sec[1]} seconds spoken aloud, roughly ${Math.round(Number(sec[1]) * 2.4)} words`;
  if (min) return `about ${min[1]} minute${min[1] === "1" ? "" : "s"} long`;
  const defaults: Record<Kind, string> = {
    reel: "30 to 45 seconds spoken aloud, roughly 80 to 110 words",
    blog: "900 to 1,200 words, scannable in under five minutes",
    essay: "600 to 800 words unless your brief says otherwise",
    ad: "under 90 words for the main copy, plus three headline options",
    email: "under 150 words, readable on a phone in 30 seconds",
    cover: "250 to 320 words, one page, no filler paragraphs",
    lesson: "one 40 minute session, with timings per activity",
    code: "the smallest complete solution that runs, no extra files",
    caption: "under 120 words, with the hook in the first line",
    generic: "as short as the job allows, no padding",
  };
  return defaults[kind];
}

const PERSONA: Record<Kind, string> = {
  reel: "a short-form scriptwriter who writes hooks people cannot scroll past",
  blog: "an experienced blog writer who ranks on Google without sounding like a textbook",
  essay: "a patient tutor who helps students write in their own voice and actually understand the topic",
  ad: "a direct-response copywriter who sells with specifics, not hype",
  email: "a copywriter who writes emails busy people actually reply to",
  cover: "a career coach who turns experience into proof, not adjectives",
  lesson: "an experienced teacher who plans lessons learners stay awake through",
  code: "a senior developer who writes clean, working code and explains the tricky parts plainly",
  caption: "a social media writer who earns saves and comments without begging for them",
  generic: "an expert assistant who gives specific, ready-to-use answers",
};

const STRUCTURE: Record<Kind, string[]> = {
  reel: [
    "Hook (0 to 3 seconds): one spoken line under 12 words that names a painful mistake or a surprising result. No greeting, no introduction.",
    "Body: three quick beats. Each beat is one idea, one concrete example or number, and one short sentence a viewer can repeat. Cut anything that does not move the point forward.",
    "Payoff: the single insight the viewer walks away with, stated plainly.",
    "CTA: one action only, tied to the payoff, for example comment a keyword or save it for later. Never stack two asks.",
    "Also give me the on-screen text for each beat, three to five words per line, and a one-line caption ending with a question.",
  ],
  blog: [
    "Title: three options, each under 60 characters, each promising a specific outcome rather than a vague topic.",
    "Introduction: open on the reader's real problem in the first two sentences, then promise exactly what they will be able to do by the end. No history lesson, no dictionary definition.",
    "Body: four to six short sections with clear subheadings. Every section earns its place with a practical step, a real example, or a mistake to avoid. Short paragraphs, two to three sentences each.",
    "Close: a short checklist the reader can act on today, then one question that invites a comment.",
  ],
  essay: [
    "Start with a one-sentence thesis that takes a clear position, not a summary of the topic.",
    "Three body paragraphs. Each opens with a topic sentence, supports it with one specific example or piece of evidence, and ends by linking back to the thesis.",
    "Include one counter-argument and answer it fairly. Examiners reward balance more than one-sided certainty.",
    "Conclusion: restate the position in fresh words and end with why it matters beyond the classroom.",
    "Before the essay, give me a five-line outline so I can check the argument flows. Flag any claim I should verify with my textbook or teacher.",
  ],
  ad: [
    "Headlines: three options under 40 characters. Lead with the outcome or the pain removed, never with the product name.",
    "Primary text: open with the exact moment the reader feels the problem, name what the product does in one plain sentence, then one specific detail that proves it, such as a number, a time saved, or what is inside.",
    "Handle the biggest objection in one line, for example price, effort, or whether it works for beginners.",
    "CTA: one clear next step. Tell me exactly what happens after the click.",
    "Give me two angles, one pain-led and one curiosity-led, so I can test them against each other.",
  ],
  email: [
    "Subject line: three options under six words, specific enough to open, never clickbait.",
    "First line: about them, not about me. Reference something real, their work, their problem, or a shared context.",
    "Middle: one clear offer or question, with the benefit stated in a single sentence.",
    "Close: one low-friction next step with a specific time or a yes-or-no question. Sign off like a person, not a company.",
  ],
  cover: [
    "Opening: name the exact role and the strongest matching result I have, with a number if I gave you one. No 'I am writing to apply' filler.",
    "Middle: two short paragraphs. Each takes one requirement from the job and answers it with proof from my experience, using the same keywords the posting uses.",
    "Close: one confident line about what I would do in the first month, then a polite call to action.",
    "After the letter, list any requirement from the posting I did not cover, so I can decide whether to address it.",
  ],
  lesson: [
    "Learning goal: one sentence a learner could repeat back at the end.",
    "Warm-up (5 minutes): a question or quick activity that surfaces what learners already think.",
    "Teach: explain the core idea in plain language with one everyday example, then check understanding with two questions before moving on.",
    "Practice: one activity learners do themselves, with clear instructions and a worked example first.",
    "Wrap-up: exit ticket, three questions that prove the goal was met, plus a homework task under 15 minutes.",
  ],
  code: [
    "Give me the complete working code first, then a short explanation of how it works.",
    "Match my stack exactly. If I did not name a version or library, state the assumption you made in one line at the top.",
    "Handle the obvious edge cases: empty input, errors, and loading states where they apply.",
    "End with how to test it: the exact steps or command, and what success looks like.",
  ],
  caption: [
    "First line: the hook, under 12 words, written so it still works when the rest is hidden behind 'more'.",
    "Body: three to five short lines, one idea per line, with one specific detail or example. No wall of text.",
    "Close: one question or one action, not both. Then five to eight hashtags, specific to the niche rather than generic.",
  ],
  generic: [
    "Lead with the answer or the finished result, not with background.",
    "Organise the rest under short headings so I can scan it in seconds.",
    "Use concrete examples and numbers wherever a claim could otherwise sound vague.",
    "End with the single most useful next step.",
  ],
};

const STYLE: Record<Kind, string[]> = {
  reel: ["Spoken language only. If a line sounds like writing, rewrite it the way a person talks.", "No hype words like viral, amazing or game-changer. The specifics do the selling."],
  blog: ["Write like a helpful human, contractions included. No fluff intros, no 'in today's fast-paced world'.", "Every claim either has an example or gets cut."],
  essay: ["Sound like a real student who understands the topic, not like a textbook or a press release.", "Do not invent statistics or quotes. If a fact needs a source, mark it clearly for me to check."],
  ad: ["No income, health or results promises I cannot prove. Specifics over superlatives.", "Write at a reading level a tired person on a phone can follow."],
  email: ["Warm and direct. No 'I hope this email finds you well', no pressure tactics.", "One idea per paragraph, plenty of white space."],
  cover: ["Confident, not arrogant. Proof over adjectives, every claim tied to something I actually did.", "Never invent experience, employers or numbers I did not give you."],
  lesson: ["Plain language, instructions a learner can follow without asking twice.", "Include the answers or marking notes separately at the end."],
  code: ["Comment only where the why is not obvious. No placeholder code, no 'insert logic here'.", "If there is a simpler approach than the one I asked for, say so in one line."],
  caption: ["Sound like a person, not a brand. Short lines, real detail, no emoji spam.", "No engagement bait like 'like if you agree'."],
  generic: ["Plain, direct language. Specifics over adjectives.", "If something in my brief is unclear, state your assumption in one line and keep going."],
};

function outcomeLine(kind: Kind, topic: string, audience: string): string {
  switch (kind) {
    case "reel": return `Write me a short-form video script about ${topic}, aimed at ${audience}. It has to earn the watch in the first three seconds and still be worth saving at the end.`;
    case "blog": return `Write me a blog post about ${topic} for ${audience}. It should answer the real question behind the search, not just cover the topic.`;
    case "essay": return `Help me write an essay on ${topic}. I need an argument that holds together, written so it sounds like my own work and understanding.`;
    case "ad": return `Write ad copy for ${topic}, aimed at ${audience}. It needs to stop the scroll, make the benefit obvious in seconds, and earn one clear click.`;
    case "email": return `Write me an email about ${topic} for ${audience}. Short, human, and built to get a reply rather than sit in an inbox.`;
    case "cover": return `Write me a cover letter for ${topic}. It should read as proof I can do the job, tailored to this role rather than sent to everyone.`;
    case "lesson": return `Plan a lesson on ${topic} for ${audience}. Practical, timed, and built around learners doing something, not just listening.`;
    case "code": return `Help me build ${topic}. I want working code I can paste in, plus just enough explanation to maintain it later.`;
    case "caption": return `Write a social media caption about ${topic} for ${audience}. Hook first, one clear idea, one action at the end.`;
    default: return `Help me with ${topic}, aimed at ${audience}. I want a specific, ready-to-use result, not general advice.`;
  }
}

const ROLE_SECTIONS: Record<Role, string[]> = {
  "Content Writer": ["Hook", "Body", "CTA"],
  "Student": ["Question", "Context", "Format"],
  "Employee": ["Task", "Context", "Output"],
  "Marketer": ["Hook", "Offer", "CTA"],
  "Developer": ["Task", "Stack", "Constraints", "Expected output"],
  "Business Owner": ["Problem", "Customer", "Offer", "Next step"],
  "Teacher": ["Topic", "Learner level", "Activity", "Check understanding"],
  "Job Seeker": ["Target role", "Company", "Achievements", "Tone"],
};

export function analyze(input: { role: string; useCase: string; text: string }): Analysis {
  const role: Role = (ROLES as readonly string[]).includes(input.role) ? (input.role as Role) : "Content Writer";
  const roleLabel = clean(input.role) || role;
  const expected = clean(input.useCase);
  const raw = input.text.trim();
  const text = raw.toLowerCase();
  const all = `${expected} ${raw}`.toLowerCase();
  const words = raw.split(/\s+/).filter(Boolean);
  const flags: Flag[] = [];
  const strengths: string[] = [];

  if (!raw) {
    return { flags: [{ severity: "high", title: "Nothing to analyze yet", fix: "Paste your rough prompt or script first, even one rough line is enough to start." }], strengths: [], hookType: "none", sections: [], enhanced: "" };
  }

  const kind = detectKind(all);
  const topic = extractTopic(expected, raw);
  const audience = extractAudience(all, role);
  const limit = extractLimit(all, kind);
  const shortTopic = topic.split(/\s+/).slice(0, 6).join(" ");

  if (words.length < 15) flags.push({ severity: "high", title: "Too short, the AI has to guess the rest", fix: `Your subject reads as "${topic}", so the structured prompt below fills the gaps with stated assumptions. Add who it is for and one real detail, and it gets sharper still.` });
  else if (words.length < 30) flags.push({ severity: "medium", title: "Thin brief", fix: "One or two lines of real context, a number, an example, a constraint, would lift this a lot." });
  else strengths.push("Enough raw material to work with");

  if (words.length > 600) flags.push({ severity: "low", title: "Very long input", fix: "Trim repetition. Keep the strongest lines and move detail into short bullet constraints." });

  const vague = has(text, VAGUE);
  if (vague.length >= 3) flags.push({ severity: "high", title: `Vague words found: ${vague.slice(0, 5).join(", ")}`, fix: "Words like these tell the model nothing it can act on. The rewrite below replaces them with an audience, a length and a structure. Add one number of your own and it improves again." });
  else if (vague.length > 0) flags.push({ severity: "low", title: `Vague wording: ${vague.join(", ")}`, fix: "Swap each one for a concrete detail, a number, a name, a deadline." });
  else strengths.push("Specific wording, few vague filler words");

  if (!has(all, AUDIENCE_WORDS).length) flags.push({ severity: "high", title: "Audience not named", fix: `The rewrite assumes ${audience}. If that is wrong, change that one line and the whole answer shifts with it.` });
  else strengths.push("Audience is named");

  if (!has(all, FORMAT_WORDS).length) flags.push({ severity: "high", title: "Output format not stated", fix: `The rewrite asks for ${limit}, in a clear structure. State your own format next time and you skip the guessing.` });
  else strengths.push("Output format is mentioned");

  if (!has(text, CONTEXT_WORDS).length) flags.push({ severity: "medium", title: "Little context given", fix: "Why now, what you have tried, what success looks like. Two honest lines of background beat ten lines of instruction." });

  if (!/\d/.test(raw)) flags.push({ severity: "medium", title: "No numbers or limits", fix: `The rewrite sets a limit for you, ${limit}. Numbers remove guessing, add your own where you have them.` });
  else strengths.push("Numbers or limits included");

  if (!/(example|like this|for instance|sample)/.test(text)) flags.push({ severity: "medium", title: "No example given", fix: "Paste one short example of the style or result you want. A single example steers a model better than a paragraph of description." });

  if (!/(do not|don't|avoid|must|only|without|limit|max|minimum)/.test(text)) flags.push({ severity: "low", title: "No constraints", fix: "The rewrite adds guardrails for you. Next time, name what to avoid as clearly as what to include." });
  else strengths.push("Constraints are stated");

  const hookType = detectHook(raw);
  const contentRole = role === "Content Writer" || role === "Marketer" || kind === "reel" || kind === "caption" || kind === "ad";
  if (contentRole) {
    const line = firstLine(raw);
    if (hookType === "weak or missing" || line.split(/\s+/).length > 22) {
      flags.push({ severity: "high", title: "Weak or missing hook", fix: `Open on the problem or the result, under 12 words. For ${shortTopic}, a mistake your audience is making right now works better than an introduction.` });
    } else strengths.push(`Hook detected, type: ${hookType}`);

    const paras = raw.split(/\n\s*\n/).filter(Boolean);
    const flow = /(first|then|next|because|but|so|finally|step)/.test(text);
    if (paras.length < 2 && words.length > 60) flags.push({ severity: "medium", title: "Body has no visible structure", fix: "Break the body into short beats, one idea each, with flow markers like first, then, finally." });
    else if (!flow && words.length > 40) flags.push({ severity: "low", title: "Body flow markers missing", fix: "Add sequence words so the reader feels progress through the piece." });
    else if (words.length > 40) strengths.push("Body structure and flow are visible");

    const cta = has(text, CTA_WORDS);
    if (!cta.length) flags.push({ severity: "high", title: "No call to action", fix: "End with one clear action, comment, save, share, follow or click. One ask only, tied to the payoff." });
    else if (cta.length > 3) flags.push({ severity: "low", title: "Too many calls to action", fix: "Keep one main CTA. Multiple asks split attention and usually get none." });
    else strengths.push("Call to action present");
  }

  if (role === "Developer" && !/(react|next|node|python|typescript|javascript|api|database|supabase|mongodb|css|html)/.test(text)) flags.push({ severity: "medium", title: "Stack not named", fix: "Name the stack, versions and where the code will run, or the answer may not fit your project." });
  if (role === "Student" && !/(class|grade|exam|chapter|subject|level|school|college|university)/.test(all)) flags.push({ severity: "medium", title: "Level or subject missing", fix: "Add your class, subject and whether this is homework, an exam or coursework. The rewrite assumes a general school or college level." });
  if (role === "Job Seeker" && !/(company|role|position|experience|years|skill)/.test(all)) flags.push({ severity: "medium", title: "Target role or company missing", fix: "Name the role, the company and your strongest matching achievement. Tailored beats generic every time." });

  const longSentences = sentences(raw).filter((s) => s.split(/\s+/).length > 32);
  if (longSentences.length >= 2) flags.push({ severity: "low", title: "Long tangled sentences", fix: "Split long sentences. One idea per line reads clearer to people and models." });
  if (!expected) flags.push({ severity: "medium", title: "Use case is empty", fix: "The use case line is the strongest steering you have. One sentence on the exact result you want sharpens everything below." });

  const sections: Section[] = ROLE_SECTIONS[role].map((title) => {
    if (title === "Hook") return { title, body: `Your current opening reads as: ${hookType}.\nThree stronger angles for ${shortTopic}:\n1. The mistake: name what ${audience} usually gets wrong first.\n2. The result: lead with the outcome they want, then explain how.\n3. The number: one specific figure or timeframe that makes it feel real.\nKeep whichever you pick under 12 spoken words.` };
    if (title === "Body") return { title, body: "Three beats, one idea each. Beat one names the problem in the audience's own words. Beat two gives the method or the proof, with a concrete example. Beat three lands the payoff, the line worth saving. Short sentences, flow markers, nothing that repeats the hook." };
    if (title === "CTA") return { title, body: "One ask, tied to the payoff. Ask for the action that matches the goal, a comment with a keyword, a save for later, or a click through. Then stop. A second ask halves the first." };
    if (title === "Offer") return { title, body: `Say plainly what ${shortTopic} is, who it helps, what changes for them, and what it costs in money or effort. If a stranger cannot repeat the offer back, it is not clear yet.` };
    if (title === "Task") return { title, body: cap(clean(raw.slice(0, 280))) };
    if (title === "Stack") return { title, body: "Name framework, language, database and hosting, with versions where they matter, so the code fits your project first time." };
    if (title === "Constraints") return { title, body: `Length: ${limit}. Name what must be included, what to avoid, and any deadline or budget. Constraints are where quality comes from.` };
    if (title === "Expected output") return { title, body: expected ? cap(expected) : `A finished result about ${shortTopic}, ${limit}, ready to use without editing the structure.` };
    if (title === "Question") return { title, body: `State the exact question on ${shortTopic} in one sentence, including the command word, discuss, compare, explain, if your brief has one.` };
    if (title === "Context") return { title, body: "Your level, subject and deadline. That one line decides vocabulary, depth and how much evidence the answer needs." };
    if (title === "Format") return { title, body: `Length ${limit}, clear paragraphs, thesis first. Ask for an outline before the full piece so you can check the argument.` };
    if (title === "Problem") return { title, body: `The painful, specific problem behind ${shortTopic}, in the customer's words, not yours.` };
    if (title === "Customer") return { title, body: `Who exactly: ${audience}. Narrower is stronger, one person you can picture beats everyone.` };
    if (title === "Next step") return { title, body: "The single action you want after reading, with friction removed: one link, one reply, one booking." };
    if (title === "Topic") return { title, body: cap(shortTopic) };
    if (title === "Learner level") return { title, body: "Age, level and what they already know. Pitch examples one step above that, not five." };
    if (title === "Activity") return { title, body: "Learners doing, not watching: a task with clear instructions, a worked example first, and timings." };
    if (title === "Check understanding") return { title, body: "Two or three exit questions that prove the goal was met, with answers kept separate." };
    if (title === "Target role") return { title, body: cap(shortTopic) };
    if (title === "Company") return { title, body: "Name the company and one true thing about their work you connect with. Recruiters spot copy-paste instantly." };
    if (title === "Achievements") return { title, body: "Your two strongest matching results, with numbers where you have them. Proof beats adjectives." };
    if (title === "Tone") return { title, body: "Confident and warm. Sound like a colleague they would enjoy working with, not a template." };
    return { title, body: `Define ${title.toLowerCase()} for ${shortTopic} in one or two specific lines before generating.` };
  });

  const assumptions: string[] = [];
  if (!has(all, AUDIENCE_WORDS).length) assumptions.push(`audience assumed: ${audience}, change it if wrong`);
  if (!/\d/.test(all)) assumptions.push(`length assumed: ${limit}`);
  if (kind === "essay" && !/(class|grade|exam|level|school|college|university)/.test(all)) assumptions.push("level assumed: general school or college, add your class and subject for a closer fit");

  const roughClean = clean(raw.replace(/\b(make it|keep it)\s+(viral|engaging|good|nice|perfect|amazing)\b/gi, "").replace(/\s{2,}/g, " "));

  const lines = [
    `Act as ${PERSONA[kind]}. I am a ${roleLabel.toLowerCase()} and I need this ready to use, not a rough draft.`,
    ``,
    outcomeLine(kind, topic, audience),
    ``,
    `Here is my rough brief, in my own words:`,
    `"${cap(roughClean)}"`,
    expected ? `The result I am aiming for: ${expected.charAt(0).toLowerCase() + expected.slice(1)}.` : ``,
    ``,
    `Build it like this:`,
    ...STRUCTURE[kind].map((s, i) => `${i + 1}. ${s}`),
    ``,
    `Length: ${limit}.`,
    ``,
    `Style rules:`,
    ...STYLE[kind].map((s) => `- ${s}`),
    `- Write for ${audience}. Every line should feel written for them, not for everyone.`,
    assumptions.length ? `` : ``,
    assumptions.length ? `Assumptions I am happy for you to run with, flag any that look wrong: ${assumptions.join("; ")}.` : ``,
    ``,
    `Give me the finished piece only, no preamble about what you are about to do. If one detail from me would noticeably improve it, ask that single question at the very end.`,
  ];
  const enhanced = lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n").trim();

  return { flags, strengths, hookType, sections, enhanced };
}

export const PRESETS: { label: string; role: Role; useCase: string; text: string }[] = [
  { label: "Freelancer reel", role: "Content Writer", useCase: "45 second reel script to help freelancers get clients", text: "write a good script for freelancers to get clients make it viral" },
  { label: "Blog post", role: "Content Writer", useCase: "Blog post about remote work tips for beginners", text: "write a blog post about remote work" },
  { label: "Student essay", role: "Student", useCase: "Essay on climate change for class", text: "write an essay about climate change" },
  { label: "Ad copy", role: "Marketer", useCase: "Ad copy for a budget planner spreadsheet", text: "write ad copy for my planner make it engaging" },
];
