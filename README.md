<p align="center">
	<picture>
		<source media="(prefers-color-scheme: dark)" srcset="assets/cv-logo2.png">
		<img src="assets/cv-logo.png" alt="CareerVista" width="150">
	</picture>
</p>

<h1 align="center">CareerVista</h1>

<p align="center">
	<strong>AI career intelligence for recruiters and candidates.</strong><br>
	Rank a resume batch against a role, or get focused coaching for one application.
</p>

<p align="center">
	<a href="#fitrank-candidate-screening"><img src="https://img.shields.io/badge/FitRank-Recruiter%20screening-2563EB?style=for-the-badge" alt="FitRank recruiter screening"></a>
	<a href="#talentlens-resume-coaching"><img src="https://img.shields.io/badge/TalentLens-Candidate%20coaching-059669?style=for-the-badge" alt="TalentLens candidate coaching"></a>
</p>

<p align="center">
	<img src="https://img.shields.io/badge/Next.js-14-black?logo=next.js" alt="Next.js 14">
	<img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5">
	<img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
	<img src="https://img.shields.io/badge/Google_Gemini-API-8E75B2?logo=googlegemini&logoColor=white" alt="Google Gemini API">
	<img src="https://img.shields.io/badge/Recharts-Dashboard-22A699" alt="Recharts dashboard">
</p>

<p align="center">
	<a href="https://career-vistaai.vercel.app/"><strong>Open the live app</strong></a> ·
	<a href="#local-setup">Get started</a> ·
	<a href="#how-it-works">How it works</a> ·
	<a href="#api-reference">API reference</a>
</p>

CareerVista is a dual-mode career intelligence platform built with Next.js 14 and TypeScript. **FitRank** screens multiple PDF resumes for a recruiter, while **TalentLens** gives an individual candidate role-specific fit insights and resume coaching.

| FitRank | TalentLens |
| --- | --- |
| Rank candidates with local cosine similarity; use Gemini for skill matches and gaps. Review score distributions and export the shortlist to CSV. | Get a role-fit score, skill breakdown, keyword suggestions, strengths, and practical resume improvements, powered by Gemini when available. |

> **Scoring, plainly:** FitRank's ranking score is local cosine similarity, not a Gemini-generated score or semantic embedding. TalentLens uses Gemini for its fit score and insights when available, with a local-score fallback.

## Project At A Glance

| Item | Details |
| --- | --- |
| Application | CareerVista |
| Type | Full-stack web application |
| Framework | Next.js 14 App Router |
| Language | TypeScript with strict type checking |
| Runtime | Node.js 26.x |
| AI provider | Google Gemini API, called from server-side API routes |
| Resume input | PDF files |
| Live application | [career-vistaai.vercel.app](https://career-vistaai.vercel.app/) |
| Deployment target | Vercel (`vercel.json`) |

## Features

### FitRank: Candidate Screening

FitRank compares multiple candidate resume PDFs against one job description.

- Add, remove, or clear multiple PDF files before analysis.
- Extract text from each resume on the server.
- Calculate a 0-100 similarity score for each resume and sort candidates from highest to lowest.
- Show skill matches and potential gaps for each candidate.
- Display the number of resumes, highest score, median score, and score distribution.
- Export ranked candidates as a CSV file with rank, candidate name, score, matched skills, and gaps.
- Candidate names in the results are derived from the uploaded file names.

### TalentLens: Resume Coaching

TalentLens compares one resume PDF with one target job description.

- Show an overall role-fit score and a score breakdown for skills, experience, keywords, and impact clarity.
- Present skill matches, skill gaps, keyword suggestions, and a strength summary.
- Provide concise, actionable resume improvement tips.

### Shared Experience

- Introductory screen and feature-selection page.
- Dedicated pages for FitRank and TalentLens, with navigation between modes.
- Responsive layouts, animated transitions, upload feedback, loading states, and error messages.
- PDF parsing and Gemini requests are handled by Next.js server routes; the Gemini API key is not intended for client-side use.

## How It Works

```mermaid
flowchart TD
	A[Choose FitRank or TalentLens] --> B[Upload resume PDF and enter job description]
	B --> C[Next.js server route extracts resume text]
	C --> D{Workflow}
	D --> E[FitRank]
	E --> F[Local cosine similarity ranking]
	E --> G[Gemini skill matches and gaps]
	G -. Gemini unavailable .-> H[Keyword-based fallback]
	F --> I[Ranked candidates and dashboard]
	G --> I
	H --> I
	I --> J[Export results to CSV]
	D --> K[TalentLens]
	K --> L[Gemini fit score and coaching]
	K -. Gemini unavailable .-> M[Local cosine score and baseline feedback]
	L --> N[Personalized analysis]
	M --> N
```

### Scoring and AI Behavior

- FitRank's ranking score is calculated locally with cosine similarity over normalized word tokens from the resume and job description. It is not a trained model or a semantic embedding score.
- FitRank uses Gemini to suggest matched skills and gaps. If the Gemini request fails, it falls back to keyword overlap and job-description keywords.
- TalentLens uses Gemini for its score and written insights when a valid response is available. If Gemini is unavailable, the route returns the local cosine similarity score and baseline feedback. Its fallback category scores are derived from that overall score; they are not independent measurements.
- Gemini requests use `GEMINI_MODEL` when set and otherwise default to `gemini-2.5-flash`.
- Resume text and job descriptions are sent to Gemini when the API key is configured. Do not upload sensitive personal data unless you have approval to process it with the configured provider.

## Technology

| Area | Technology |
| --- | --- |
| Web framework and routing | Next.js 14, React 18, App Router |
| Language and validation | TypeScript, Zod dependency available |
| Styling | Tailwind CSS 4, PostCSS |
| Animation and icons | Framer Motion, Lucide React |
| PDF text extraction | `pdf-parse` |
| AI-generated analysis | Google Gemini REST API via server-side `fetch` |
| Charts | Recharts and Tremor dependencies |
| CSV output | Papa Parse |
| Client state | React component state; Zustand stores are also present in the repository |
| Deployment | Vercel (`vercel.json`) |

## Application Routes

| Path | Purpose |
| --- | --- |
| `/` | Animated intro screen; navigates to `/features` after about 4.2 seconds |
| `/features` | Product overview and links to the two workflows |
| `/fitrank` | Multi-resume candidate ranking and CSV export |
| `/talentlens` | Single-resume analysis and coaching |

## API Reference

Both endpoints accept `multipart/form-data` and return JSON. The client hooks in `hooks/` create these requests.

### `POST /api/fitrank`

Form fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobDescription` | string | Yes | Shared role description for the candidate batch |
| `resumes` | one or more PDF files | Yes | Candidate resumes; the field is repeated for each file |

Successful response fields:

| Field | Contents |
| --- | --- |
| `candidates` | Ranked candidate objects with `id`, `name`, `score`, `matchSkills`, and `gapSkills` |
| `summary` | Resume count, top match score, and median score |
| `distribution` | Counts grouped into score ranges: 90-100, 80-89, 70-79, 60-69, and below 60 |
| `csvRows` | Export-ready rows containing rank, candidate, score, match skills, and gap skills |

### `POST /api/talentlens`

Form fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobDescription` | string | Yes | Target role description |
| `resume` | PDF file | Yes | One candidate resume |

Successful response fields: `overallScore`, `scoreBreakdown`, `skillMatches`, `skillGaps`, `keywordSuggestions`, `improvementTips`, and `strengthSummary`.

Missing required fields or unreadable resume text return a 400 response. Unexpected processing errors return a 500 response. Error responses include a `message` field.

## Requirements

- Node.js 26.x
- npm
- A Google Gemini API key for AI-generated insights. Without it, the routes attempt their built-in fallback behavior; Gemini-specific insight quality is unavailable.

## Local Setup

1. Install dependencies:

	 ```bash
	 npm install
	 ```

2. Create `.env.local` in the repository root and add:

	 ```dotenv
	 GEMINI_API_KEY=your_gemini_api_key
	 GEMINI_MODEL=gemini-2.5-flash
	 ```

	 `GEMINI_MODEL` is optional. The server defaults to `gemini-2.5-flash` if it is omitted. Keep `.env.local` out of source control.

3. Start the development server:

	 ```bash
	 npm run dev
	 ```

4. Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The live application is available at [career-vistaai.vercel.app](https://career-vistaai.vercel.app/). The repository includes Vercel settings that use `npm install` and `npm run build`. No separate backend service is required because the API routes run in the Next.js application. Configure `GEMINI_API_KEY` and, optionally, `GEMINI_MODEL` in the deployment environment before deploying. Ensure deployment request and runtime limits are suitable for the size and number of uploaded PDFs.

## Repository Structure

```text
app/
	api/fitrank/route.ts       FitRank multipart API and ranking response
	api/talentlens/route.ts    TalentLens multipart API and coaching response
	features/page.tsx          Feature overview and workflow links
	fitrank/page.tsx           FitRank dashboard page
	talentlens/page.tsx        TalentLens coaching page
	page.tsx                   Intro screen
components/
	fitrank/                   Upload, candidate results, charts, summary, export
	shared/                    Navigation, page headers, loading/error, motion
	talentlens/                Upload, score, skills, keywords, coaching panels
	ui/                        Reusable UI primitives
hooks/                       Client-side requests to analysis API routes
lib/
	exporter.ts                CSV serialization
	gemini.ts                  Gemini request and JSON response parsing
	pdf-parser.ts              Server-side PDF text extraction
	scorer.ts                  Tokenization and cosine similarity
store/                       Zustand stores
types/                       Shared and workflow-specific TypeScript types
```

## Current Scope and Limitations

- PDF is the supported upload format. The current parser extracts embedded text; scanned/image-only PDFs may produce no usable text because OCR is not implemented.
- The upload UI does not define a file-size limit or a maximum number of resumes. Actual limits can be imposed by the hosting platform and should be considered for production deployments.
- The application has no account system, database, or persistent analysis history in the current implementation. Results live in the active page session, and FitRank CSV is generated in the browser.
- Similarity scores are useful for triage, not a measure of candidate quality or a hiring recommendation. They can reflect wording overlap and should be reviewed by a person.
- Gemini output can vary and may be incomplete. The API sanitizes response shapes and applies fallback values, but generated feedback should still be reviewed.
- This README describes the current repository implementation. It does not claim integrations with applicant tracking systems or other HR platforms.
