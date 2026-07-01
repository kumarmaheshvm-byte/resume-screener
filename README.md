# Resume Screener (Free Version)

Upload resumes (PDF), paste a job description, get each candidate scored,
ranked, and stamped shortlist/reject — with matched/missing skills and feedback.

**This version runs entirely in your browser.** No API key, no server, no
ongoing cost. It's a single HTML file.

## How the scoring works (no AI, so it's free)

It scans your job description against a built-in dictionary of ~150 common
skills, tools, and requirements, weighting terms that are repeated or tied to
an explicit "years of experience" ask. Then it checks each resume for the same
terms and scores the overlap. It's not as nuanced as an AI reading the resume,
but it's genuinely useful for a first pass, costs nothing, and never sends
your data anywhere.

## Deploy for free with GitHub Pages

**1. Create the repo**
- Go to github.com → **+** → **New repository**
- Name it `resume-screener`, keep it Public, click **Create repository**

**2. Upload the file**
- Click **uploading an existing file**
- Drag in `index.html`
- Click **Commit changes**

**3. Turn on GitHub Pages**
- In your repo, go to **Settings → Pages** (left sidebar)
- Under "Build and deployment", set **Source** to `Deploy from a branch`
- Set **Branch** to `main` and folder to `/ (root)`, click **Save**
- Wait ~1 minute, then refresh — GitHub shows you the live URL
  (something like `https://yourusername.github.io/resume-screener/`)

That's it. No billing, no API key, no server to maintain. Every time you
upload a new `index.html` to the repo, the live site updates automatically.

## Want better, AI-written feedback later?

If the keyword scoring feels too blunt down the road, I also have a version
that uses Claude to actually read and reason about each resume — it needs a
small paid API key and a serverless function, but gives much richer feedback.
Just ask and I'll point you to it.
