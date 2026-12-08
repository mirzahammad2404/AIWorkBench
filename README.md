# AI Workbenches MVP

Free browser tools plus a role based prompt analyzer and enhancer for aiworkbenches.tech.
Dark theme only in MVP. Palette: 60 percent black `#0A0A0A`, 30 percent warm cream `#F3EDE2`, 10 percent orange `#FF6B1A`.

## Stack
- Next.js App Router, TypeScript, plain CSS
- Supabase optional, used only for feedback storage when env vars exist
- Netlify hosting with the custom .tech domain and DNS already set up
- No paid tools, no account wall in MVP

## Run locally
```bash
npm install
npm run dev
```

## Environment
Copy `.env.example` to `.env.local` and fill when Supabase is ready:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Without these, the site works fully and the feedback form builds a report for copy or email instead of saving.

## Supabase feedback table
Run in the Supabase SQL editor:
```sql
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  type text not null,
  page text,
  message text not null,
  email text,
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
create policy "anyone can insert feedback"
  on public.feedback for insert
  to anon, authenticated
  with check (true);
```
No select policy is created, so reports are readable only from the Supabase dashboard.

## Deploy on Netlify
- Repository is already connected to Netlify with the .tech domain.
- `netlify.toml` sets the build command and Next.js plugin.
- Add the two Supabase env vars in Netlify site settings when ready.
- Push to the production branch and Netlify deploys automatically.

## Pages
Home, tools index, prompt enhancer flagship, nine utility tool pages, prompts, guides, feedback, about, contact, privacy, terms, disclaimer. Sitemap and robots are generated.

## Notes
- Prompt analysis is rule based and runs in the browser. Nothing is uploaded.
- Merge PDF is marked coming soon honestly until client side merging ships.
- Light theme, accounts, saved history and pro features come later, after MVP proof.
