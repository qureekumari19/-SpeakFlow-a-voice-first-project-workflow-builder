# SpeakFlow : https://teal-kleicha-abe899.netlify.app/

# Google Cloud: https://speakflow-460300800672.asia-south1.run.app/

# Demo Video: https://drive.google.com/file/d/1DS6Bx6c5dpA0a5sAZGMCQIEdM2CTs0Lk/view?usp=drive_link

Voice-driven project workflow builder. Speak or type a project brief, get a phased, scheduled,
risk-checked plan with a critical path, then edit it with commands. Export to JSON, CSV or Markdown.

## Structure
- `public/index.html`: the whole frontend (vanilla JS, no build step). Voice uses the browser Web Speech API.
- `netlify/edge-functions/ai.js`: server-side proxy to the Claude API (`/api/ai`). Keeps your key secret.
- `netlify.toml`: publishes `public/`.

## Deploy to Netlify (Git, recommended)
1. Push this folder to a GitHub repo.
2. Netlify > Add new site > Import an existing project > pick the repo. No build command; publish dir is `public`.
3. Site configuration > Environment variables > add `ANTHROPIC_API_KEY` (from console.anthropic.com).
   Optional: `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`).
4. Deploy (trigger a redeploy after adding the variable).

## Deploy with the CLI
    npm i -g netlify-cli
    netlify login
    netlify init            # or: netlify link
    netlify env:set ANTHROPIC_API_KEY sk-ant-...
    netlify deploy --prod

Note: drag-and-drop (Netlify Drop) only serves static files, so the edge function will not run. Use Git or the CLI.

## Run locally
    echo "ANTHROPIC_API_KEY=sk-ant-..." > .env
    netlify dev             # http://localhost:8888

## Before sharing the URL publicly
The `/api/ai` endpoint spends your API credits. Add a password (Netlify site protection), auth, or rate limiting
before sharing widely, and set a spend limit in the Anthropic console.

## Browser notes
Voice input works in Chrome, Edge and Safari (needs HTTPS, which Netlify provides). Firefox falls back to typing.
