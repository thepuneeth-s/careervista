# CareerVista ✨

CareerVista is a dual-mode AI career intelligence platform that turns resumes and job descriptions into hiring decisions and improvement guidance.

## What It Does 🔍

CareerVista serves two related workflows:

| Mode | For | Outcome |
| --- | --- | --- |
| FitRank | Recruiters and hiring teams | Rank multiple candidates against one job description with scores, skill matches, and export-ready results |
| TalentLens | Candidates and job seekers | Analyze one resume against one role and generate practical resume feedback |

## Product Snapshot 🧭

```mermaid
flowchart LR
	A[Upload resumes or a single resume] --> B[Paste job description]
	B --> C[Parse PDFs on the server]
	C --> D[Compare text with AI + similarity scoring]
	D --> E[Render scores, gaps, and recommendations]
	E --> F[Export or iterate]
```

CareerVista is built to feel fast and visual, so users can immediately understand:

- who is the best match ✅
- what skills are missing 🧩
- how strong the candidate fit is 📊
- and what actions should happen next 🚀

## Core Features ⚙️

### FitRank 🎯

FitRank is the bulk-ranking workflow for recruiters.

- 📄 Upload multiple resumes as PDFs
- 🧠 Compare every candidate against a single job description
- 📈 Compute similarity-based ranking
- 🔎 Surface matching skills and skill gaps
- 📊 Show score distribution for quick screening
- 📤 Export ranked data for HR workflows

### TalentLens 🌱

TalentLens is the personalized resume review workflow.

- 📄 Upload one resume as a PDF
- 🧠 Analyze it against a target job description
- ⭐ Generate an overall fit score
- 🪄 Break down the score into readable categories
- 🔍 Highlight strengths, weak spots, and keyword opportunities
- ✍️ Produce improvement tips for resume rewriting

## Visual Understanding 🎨

The UI is designed to communicate the product at a glance:

- animated landing and feature screens to introduce the platform,
- dashboard-style score visuals for rank interpretation,
- skill chips and breakdown panels for fast scanning,
- export actions for recruiter workflow integration,
- and coaching cards for candidate improvement.

## How The App Works 🔄

1. The user uploads PDF resumes or a single resume.
2. The app sends the form data to a Next.js API route.
3. The server parses PDF text with `pdf-parse`.
4. Gemini generates structured insights from the parsed text.
5. The client displays ranks, charts, gaps, and recommendations in real time.

## Architecture 🏗️

| Layer | Details |
| --- | --- |
| Frontend | Next.js App Router, React, Tailwind CSS, Framer Motion |
| State | Zustand for lightweight local app state |
| Charts | Recharts for score and distribution visuals |
| File Handling | PDF upload and parsing on the server |
| AI | Gemini API for structured resume analysis |
| Export | CSV generation for ranked candidate results |

## API Routes 🔗

| Route | Purpose |
| --- | --- |
| `POST /api/fitrank` | Accepts `jobDescription` and `resumes[]`, then returns ranked candidates, summary stats, distribution data, and CSV rows |
| `POST /api/talentlens` | Accepts `jobDescription` and `resume`, then returns fit score, breakdown, skill matches, gaps, keyword suggestions, and coaching tips |

## Tech Stack 🧰

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Zustand
- `pdf-parse`
- Gemini API on the server

## Environment Setup 🔧

Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
NEXT_PUBLIC_APP_NAME=CareerVista
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Local Development 💻

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deployment Notes 🚀

- No separate backend service is required.
- The API routes run inside the Next.js app.
- Set the same environment variables in Vercel before deploying.
- Update `NEXT_PUBLIC_APP_URL` to your production domain after deployment.

## Folder Guide 📁

- `app/` holds the Next.js routes, pages, and API handlers.
- `components/` contains the FitRank, TalentLens, and shared UI building blocks.
- `hooks/` contains the client-side data and upload hooks.
- `lib/` contains PDF parsing, scoring, Gemini integration, and utility logic.
- `store/` contains the Zustand stores.
- `types/` contains shared TypeScript types.
