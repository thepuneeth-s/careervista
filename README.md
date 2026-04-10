# CareerVista

CareerVista is a dual-mode AI platform for resume intelligence.

- FitRank: rank multiple candidates against a single job description.
- TalentLens: analyze one resume and generate role-aligned coaching insights.

## Product Scope

CareerVista helps:

- Recruiters shortlist faster with ranked candidate scoring and export-ready data.
- Candidates improve resume quality with clear strengths, gaps, and actionable tips.

## Core Features

### FitRank

- Multi-PDF upload
- Job description benchmarking
- Similarity scoring and ranking
- Skill matches and gaps
- Score distribution visualization
- CSV export

### TalentLens

- Single resume upload
- Job description benchmarking
- Overall fit score
- Score breakdown
- Skill matches and skill gaps
- Keyword suggestions
- Improvement tips and strength summary

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Zustand
- pdf-parse
- Gemini API (server-side)

## Environment Setup

Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_key_here
NEXT_PUBLIC_APP_NAME=CareerVista
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## API Routes

- `POST /api/fitrank`
: accepts multipart form data (`jobDescription`, `resumes[]`) and returns ranked candidates, summary, distribution, and CSV rows.
- `POST /api/talentlens`
: accepts multipart form data (`jobDescription`, `resume`) and returns fit score, breakdown, skills, keywords, and coaching tips.
