# CareerVista

CareerVista is a dual-mode AI platform built with Next.js and TypeScript.

- FitRank: HR resume screener for ranking multiple candidates against one job description.
- TalentLens: Job seeker resume coach for fit scoring, skill-gap analysis, and rewrite guidance.

## Product Goal

Build a production-grade, client-facing app that helps:

- Recruiters shortlist faster using relevance scoring, skill highlights, and CSV exports.
- Candidates improve role alignment using fit scores, keyword suggestions, and actionable tips.

## Core Features

### FitRank (HR Mode)

- Multi-PDF resume upload
- Single job description input
- Cosine similarity ranking
- Skill match and skill gap highlights
- Ranked candidate dashboard
- Similarity distribution chart
- CSV export of ranked list

### TalentLens (Candidate Mode)

- Single resume upload
- Job description benchmarking
- Overall fit score
- Category score breakdown
- Skill matches and missing skills
- Keyword suggestions
- Improvement plan with resume coaching tips

## Production Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn UI
- Lucide React
- Anthropic SDK
- pdf-parse
- react-dropzone
- Recharts + Tremor
- Zustand
- TanStack React Query
- Zod

## Security and Architecture

- AI API keys are kept server-side through Next.js API routes.
- PDF parsing and scoring pipelines are designed for server-side execution.
- Input validation is planned with schema-safe parsing.

## Project Structure

```text
careervista/
	app/
		api/
			fitrank/route.ts
			talentlens/route.ts
		fitrank/page.tsx
		talentlens/page.tsx
		globals.css
		layout.tsx
		page.tsx
	components/
		fitrank/
		talentlens/
		shared/
		ui/
	constants/
	hooks/
	lib/
	store/
	types/
	public/
	next.config.mjs
	package.json
```

## Current Implementation Status

- UI and UX scaffold for both modes is in place.
- Product-aligned copy and dashboard sections are implemented.
- API routes expose integration-ready response contracts.
- End-to-end AI pipeline wiring is the next implementation phase.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` in the project root and add:

```bash
ANTHROPIC_API_KEY=your_key_here
NEXT_PUBLIC_APP_NAME=CareerVista
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Run the app:

```bash
npm run dev
```

Open http://localhost:3000.

## Build and Quality

```bash
npm run lint
npm run build
```

## Deployment

- Recommended: Vercel
- Source control: GitHub

## Next Roadmap

- Wire upload flows to API routes
- Parse PDFs and normalize resume text
- Run scoring pipeline and return typed results
- Connect live results to chart, table, and export actions
