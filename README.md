# Resume Screener

Upload resumes (PDF), paste a job description, and get each candidate scored,
ranked, and stamped shortlist/reject with feedback on missing skills.

## How it's structured

- `index.html` — the whole frontend (upload, PDF text extraction via pdf.js, UI). No build step.
- `api/analyze.js` — a serverless function that calls the Anthropic API server-side,
  so your API key never touches the browser.

## Deploy it (GitHub + Vercel, both free)

**1. Push this folder to a new GitHub repo**

```bash
cd resume-screener
git init
git add .
git commit -m "Initial commit"
gh repo create resume-screener --public --source=. --push
# (or create the repo on github.com and follow its "push an existing repo" instructions)
```

**2. Connect it to Vercel**

- Go to https://vercel.com and sign in with GitHub
- Click "Add New… → Project", select your `resume-screener` repo
- Framework preset: choose "Other" (no build step needed) — leave build/output settings blank
- Click **Deploy**

**3. Add your API key**

- In your Vercel project, go to **Settings → Environment Variables**
- Add a variable: `ANTHROPIC_API_KEY` = your key from https://console.anthropic.com
- Redeploy (Vercel → Deployments → ⋯ → Redeploy) so the function picks it up

**4. Done**

Your site is live at `your-project.vercel.app`. Every future `git push` to `main`
auto-deploys. Your GitHub repo stays the single source of truth — Vercel just
builds and hosts what's in it.

## Local testing (optional)

```bash
npm i -g vercel
vercel dev
```

This runs both the static site and the `/api/analyze` function locally. You'll
need a `.env.local` file with `ANTHROPIC_API_KEY=sk-...` for it to work locally
(this file is gitignored — never commit real keys).

## Cost note

Each resume scored = one Claude API call, billed to whatever Anthropic account
owns the key in your Vercel env vars. There's no per-call cap in this code —
add one in `api/analyze.js` if you're worried about a public link getting hammered.
