import { guides } from "@/lib/guides";

export const dynamic = "force-static";

export function GET() {
  const guideLines = guides
    .map((g) => `- [${g.title}](https://aiworkbenches.tech/guides/${g.slug}): ${g.excerpt}`)
    .join("\n");
  const body = `# AI Workbenches

> AI Workbenches is a free prompt enhancer and prompt analyzer. You enter your role, your use case and your rough prompt, and it returns a structured prompt first, then red flags with fixes. Analysis runs in your browser, nothing you type is uploaded, and no account is needed. The structured prompt works in ChatGPT, Gemini and Claude.

## Tool

- [Prompt Enhancer and Prompt Analyzer](https://aiworkbenches.tech/tools/prompt-enhancer): Free tool. Enter role, use case and rough prompt or script. Get a structured prompt built on role, task, context and format, plus red flags for weak hooks, missing audience, vague words and missing calls to action.
- [Prompt library](https://aiworkbenches.tech/prompts): Copy ready AI prompts by role for content writers, students, employees, marketers, developers and job seekers.

## Guides

${guideLines}

## Author

- Hammad Mustafa, MERN stack and AI automation engineer from Faisalabad, Pakistan.
- LinkedIn: https://www.linkedin.com/in/hammad-mustafa-69b264385/
- GitHub: https://github.com/mirzahammad2404
- About: https://aiworkbenches.tech/about

## Key pages

- [Home](https://aiworkbenches.tech/)
- [Guides](https://aiworkbenches.tech/guides)
- [Tools](https://aiworkbenches.tech/tools)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
