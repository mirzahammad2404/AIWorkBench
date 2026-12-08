export const ROLES = ["Content Writer","Student","Employee","Marketer","Developer","Business Owner","Teacher","Job Seeker"] as const;
export const PLATFORMS = ["ChatGPT","Gemini","Claude","Image","Video"] as const;
export type Role = typeof ROLES[number];
export type Platform = typeof PLATFORMS[number];

export type Flag = { severity: "high" | "medium" | "low"; title: string; fix: string };
export type Section = { title: string; body: string };
export type Analysis = {
  score: number; flags: Flag[]; strengths: string[];
  hookType: string; sections: Section[]; enhanced: string;
};

const VAGUE = ["good","nice","best","amazing","great","something","stuff","things","very","really","just","some","many","various","etc","quality","engaging","viral","perfect"];
const CTA_WORDS = ["follow","subscribe","comment","share","save","click","buy","join","download","sign up","book","dm","message","link in bio","try","start","get"];
const FORMAT_WORDS = ["list","table","bullet","heading","paragraph","script","caption","email","essay","steps","outline","json","code","summary","points","sections","words","characters","seconds","minutes"];
const AUDIENCE_WORDS = ["audience","students","beginners","customers","clients","followers","viewers","readers","team","manager","recruiter","users","parents","owners"];
const CONTEXT_WORDS = ["because","for","about","topic","goal","purpose","background","currently","problem","challenge","niche","industry","class","exam","company","product"];

function has(text: string, words: string[]) { return words.filter((w) => text.includes(w)); }
function firstLine(text: string) { return text.trim().split(/\n+/)[0]?.trim() || ""; }
function sentences(text: string) { return text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean); }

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

export function analyze(input: {
  role: Role; platform: Platform; expected: string; tone: string; length: string; text: string;
}): Analysis {
  const raw = input.text.trim();
  const text = raw.toLowerCase();
  const words = raw.split(/\s+/).filter(Boolean);
  const flags: Flag[] = [];
  const strengths: string[] = [];
  let score = 100;
  const deduct = (n: number) => { score -= n; };

  if (!raw) {
    return { score: 0, flags: [{ severity: "high", title: "Nothing to analyze yet", fix: "Paste your rough prompt or script first." }], strengths: [], hookType: "none", sections: [], enhanced: "" };
  }
  if (words.length < 15) { deduct(18); flags.push({ severity: "high", title: "Too short, the AI has to guess", fix: "Add topic, audience, goal and format. Aim for at least 30 to 60 words of direction." }); }
  else if (words.length < 30) { deduct(8); flags.push({ severity: "medium", title: "Thin brief", fix: "Add one or two lines of context and a clear output format." }); }
  else strengths.push("Enough raw material to work with");

  if (words.length > 600) { deduct(6); flags.push({ severity: "low", title: "Very long input", fix: "Trim repetition. Keep the strongest lines and move detail into bullet constraints." }); }

  const vague = has(text, VAGUE);
  if (vague.length >= 3) { deduct(12); flags.push({ severity: "high", title: `Vague words found: ${vague.slice(0, 5).join(", ")}`, fix: "Replace vague words with specifics, numbers, audience and a measurable result." }); }
  else if (vague.length > 0) { deduct(5); flags.push({ severity: "low", title: `Vague wording: ${vague.join(", ")}`, fix: "Swap each vague word for a concrete detail." }); }
  else strengths.push("Specific wording, few vague filler words");

  if (!has(text, AUDIENCE_WORDS).length && !input.expected) { deduct(12); flags.push({ severity: "high", title: "Missing audience", fix: "Name exactly who this is for, their level and their main problem." }); }
  else strengths.push("Audience or expected result is named");

  if (!has(text, FORMAT_WORDS).length) { deduct(12); flags.push({ severity: "high", title: "Missing output format", fix: "State the format, for example script with hook, body and CTA, or a table with headings." }); }
  else strengths.push("Output format is mentioned");

  if (!has(text, CONTEXT_WORDS).length) { deduct(8); flags.push({ severity: "medium", title: "Missing context", fix: "Add background, why now, and what success looks like." }); }

  if (!/\d/.test(raw)) { deduct(7); flags.push({ severity: "medium", title: "No numbers or limits", fix: "Add numbers, word count, duration, budget, date or quantity. Numbers remove guessing." }); }
  else strengths.push("Numbers or limits included");

  if (!/(example|like this|for instance|sample)/.test(text)) { deduct(6); flags.push({ severity: "medium", title: "No example given", fix: "Paste one short example of the style or result you want." }); }

  if (!/(do not|don't|avoid|must|only|without|limit|max|minimum)/.test(text)) { deduct(6); flags.push({ severity: "low", title: "No constraints", fix: "Add limits, what to avoid, length and must include points." }); }
  else strengths.push("Constraints are stated");

  const hookType = detectHook(raw);
  const contentRole = input.role === "Content Writer" || input.role === "Marketer";
  if (contentRole) {
    const line = firstLine(raw);
    if (hookType === "weak or missing" || line.split(/\s+/).length > 22) {
      deduct(16);
      flags.push({ severity: "high", title: "Weak or missing hook in first line", fix: "Open with a question, a number, a bold claim or a short story line under 12 words." });
    } else strengths.push(`Hook detected, type: ${hookType}`);

    const paras = raw.split(/\n\s*\n/).filter(Boolean);
    const flow = /(first|then|next|because|but|so|finally|step)/.test(text);
    if (paras.length < 2 && words.length > 60) { deduct(8); flags.push({ severity: "medium", title: "Body has no visible structure", fix: "Break the body into short paragraphs, one idea each, with flow markers like first, then, finally." }); }
    else if (!flow) { deduct(5); flags.push({ severity: "low", title: "Body flow markers missing", fix: "Add sequence words so the reader feels progress through the piece." }); }
    else strengths.push("Body structure and flow are visible");

    const cta = has(text, CTA_WORDS);
    if (!cta.length) { deduct(14); flags.push({ severity: "high", title: "No call to action", fix: "End with one clear action, comment, save, share, follow or click. One CTA only." }); }
    else if (cta.length > 3) { deduct(5); flags.push({ severity: "low", title: "Too many calls to action", fix: "Keep one main CTA. Multiple asks split attention." }); }
    else strengths.push("Call to action present");
  }

  if (input.role === "Developer" && !/(react|next|node|python|typescript|javascript|api|database|supabase|mongodb|css|html)/.test(text)) {
    deduct(10); flags.push({ severity: "medium", title: "Stack not named", fix: "Name the stack, versions and where the code will run." });
  }
  if (input.role === "Student" && !/(class|grade|exam|chapter|subject|level|school|college|university)/.test(text)) {
    deduct(8); flags.push({ severity: "medium", title: "Level or subject missing", fix: "Add class, subject and exam or assignment goal." });
  }
  if (input.role === "Job Seeker" && !/(company|role|position|experience|years|skill)/.test(text)) {
    deduct(8); flags.push({ severity: "medium", title: "Target role or company missing", fix: "Name the role, company and your strongest matching achievement." });
  }

  const longSentences = sentences(raw).filter((s) => s.split(/\s+/).length > 32);
  if (longSentences.length >= 2) { deduct(6); flags.push({ severity: "low", title: "Long tangled sentences", fix: "Split long sentences. One idea per line reads clearer to people and models." }); }

  if (!input.expected.trim()) { deduct(8); flags.push({ severity: "medium", title: "Expected output is empty", fix: "Write the exact result you want before generating. This is the strongest steering line." }); }

  score = Math.max(5, Math.min(98, score));
  const topic = input.expected.trim() || firstLine(raw).slice(0, 90) || "your topic";

  const sections: Section[] = ROLE_SECTIONS[input.role].map((title) => {
    if (title === "Hook") return { title, body: `Detected hook type: ${hookType}.\nTry these three:\n1. Question hook: "Why does ${topic} fail for most people?"\n2. Bold claim hook: "Stop doing ${topic} the hard way."\n3. Number hook: "3 fixes that make ${topic} work this week."` };
    if (title === "Body") return { title, body: "Open with the problem in one line. Then one idea per short paragraph, proof or example in the middle, and a payoff line before the close. Keep flow markers: first, then, finally." };
    if (title === "CTA") return { title, body: `Use one clear close, for example: "Save this for your next post, and comment your biggest blocker with ${topic}."` };
    if (title === "Offer") return { title, body: `State the offer plainly: what it is, who it helps, what result it gives, and what it costs in time or money.` };
    if (title === "Task") return { title, body: raw.slice(0, 280) };
    if (title === "Stack") return { title, body: "Name framework, language, database and hosting so answers match your setup." };
    if (title === "Constraints") return { title, body: "List limits, must include points, and what to avoid. Add length and format limits." };
    if (title === "Expected output") return { title, body: input.expected || "Describe the exact final result, format and length." };
    return { title, body: `Define ${title.toLowerCase()} in one or two specific lines before generating. Specific beats clever here.` };
  });

  const platformNote: Record<Platform, string> = {
    ChatGPT: "Use clear headings and ask for the final answer only, no preamble.",
    Gemini: "Use short labeled sections and ask for sources or steps where useful.",
    Claude: "Give context first, then the task, then the exact output format.",
    Image: "Describe subject, style, lighting, composition, colors and aspect ratio. State what to exclude.",
    Video: "Describe scene by scene with camera movement, duration, subject action and ending frame.",
  };

  const enhanced = [
    `Act as an expert ${input.role.toLowerCase()} coach and creator.`,
    ``,
    `Goal: ${topic}`,
    input.expected ? `Expected output: ${input.expected}` : `Expected output: a clear, ready to use result in a structured format.`,
    `Platform: ${input.platform}. ${platformNote[input.platform]}`,
    `Tone: ${input.tone}. Length: ${input.length}.`,
    ``,
    `My rough input:`,
    raw,
    ``,
    `Instructions:`,
    ...ROLE_SECTIONS[input.role].map((s, i) => `${i + 1}. ${s}: make this section specific, concrete and easy to scan.`),
    `${ROLE_SECTIONS[input.role].length + 1}. Remove vague words. Replace them with numbers, audience detail and examples.`,
    `${ROLE_SECTIONS[input.role].length + 2}. Keep one clear next step at the end.`,
    ``,
    `Return only the final structured result, ready to copy and use.`,
  ].join("\n");

  return { score, flags, strengths, hookType, sections, enhanced };
}

export const PRESETS: { label: string; role: Role; platform: Platform; expected: string; text: string }[] = [
  { label: "Content writer script", role: "Content Writer", platform: "ChatGPT", expected: "A 45 second reel script with hook, body and CTA for beginner creators", text: "Write a good script about productivity for my reel. Make it engaging and viral. Talk about tips and stuff. It should be nice and people should like it." },
  { label: "Student exam help", role: "Student", platform: "Gemini", expected: "Simple explanation with examples for class 10 physics exam revision", text: "Explain Newton laws. I have exam. Make it easy." },
  { label: "Developer feature", role: "Developer", platform: "Claude", expected: "Working Next.js code for a feedback form saving to Supabase", text: "Build a feedback form in my app. It should save data and show success message. Make it good." },
  { label: "Job seeker cover note", role: "Job Seeker", platform: "ChatGPT", expected: "Short cover note for a junior MERN developer role", text: "Write cover letter for developer job. I know React and Node. Make it professional." },
];
