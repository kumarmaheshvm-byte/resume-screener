// Vercel serverless function — runs on the server, never in the browser.
// Keeps the Anthropic API key secret and proxies requests from the frontend.

export default async function handler(req, res) {
  // Allow the frontend to call this endpoint
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { jd, resumeText } = req.body || {};
  if (!jd || !resumeText) {
    res.status(400).json({ error: 'Missing jd or resumeText in request body' });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({ error: 'Server is missing ANTHROPIC_API_KEY. Set it in your Vercel project settings.' });
    return;
  }

  const systemPrompt = `You are a meticulous technical recruiter. Compare the RESUME against the JOB DESCRIPTION.
Respond ONLY with a single JSON object, no markdown fences, no preamble, matching exactly this shape:
{
  "candidate_name": "string, best guess of the candidate's full name from the resume, or \\"Unknown Candidate\\" if not found",
  "score": number between 0 and 100 representing overall fit,
  "matched_skills": ["array of specific skills/requirements from the JD that the resume clearly satisfies, max 8"],
  "missing_skills": ["array of specific skills/requirements from the JD that the resume does not demonstrate, max 8"],
  "feedback": "2-3 sentences of specific, constructive feedback on this candidate's fit for the role",
  "decision": "shortlist" or "reject",
  "reason": "one concise sentence explaining the shortlist/reject decision"
}`;

  const userMsg = `JOB DESCRIPTION:\n${jd}\n\nRESUME:\n${String(resumeText).slice(0, 12000)}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMsg }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      res.status(response.status).json({ error: `Anthropic API error: ${errText}` });
      return;
    }

    const data = await response.json();
    const textBlock = (data.content || []).map(c => c.text || '').join('\n');
    const cleaned = textBlock.replace(/```json|```/g, '').trim();
    const jsonStart = cleaned.indexOf('{');
    const jsonEnd = cleaned.lastIndexOf('}');
    if (jsonStart === -1 || jsonEnd === -1) {
      res.status(502).json({ error: 'Model did not return parseable JSON', raw: textBlock });
      return;
    }
    const parsed = JSON.parse(cleaned.slice(jsonStart, jsonEnd + 1));
    res.status(200).json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
