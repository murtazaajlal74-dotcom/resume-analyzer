# CareerLens: Resume Analyzer & Career Recommendation System

A web app that analyzes a resume and recommends career paths that match the candidate's skills.
Everything runs in the browser: the resume is never uploaded to a server.

## Features

- **Resume upload**: PDF, DOCX or TXT (drag and drop), or paste the text directly.
- **Resume score (0–100)** with a breakdown:
  contact details, structure and sections, skills, impact (action verbs and quantified results),
  length and formatting, and language (clichés, first-person pronouns).
- **Information extraction**: name, email, phone, LinkedIn, GitHub/portfolio, sections, estimated years of experience and career level.
- **Skill detection**: a taxonomy of skills (with aliases) across 10 categories, from programming and data to marketing, finance and soft skills.
- **Improvement suggestions**, ranked high, medium or low priority.
- **Career recommendations**: 28 career paths scored by how well the resume's skills cover each role's core and bonus skills,
  with the skills to learn next and a link to a free learning roadmap.
- **Job description matching**: paste a job posting to get a match score plus missing skills and keywords.
- **Save as PDF**: print-friendly report.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- `pdfjs-dist` for PDF text extraction, `mammoth` for DOCX

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/                    Next.js layout and page
  components/
    ResumeAnalyzer.tsx    Upload UI and results report
  lib/
    parse.ts              Extracts text from PDF / DOCX / TXT
    skills.ts             Skills taxonomy and skill extraction
    careers.ts            Career paths with core and bonus skills
    analyze.ts            Scoring, suggestions, career matching, job matching
    sample.ts             Sample resume for the demo button
scripts/
  copy-pdf-worker.mjs     Copies the pdf.js worker into /public
```

## How it works

1. **Text extraction**: the file is read in the browser and converted to plain text.
2. **Parsing**: regular expressions find contact details, section headings and date ranges
   (overlapping jobs are merged to estimate experience).
3. **Skill extraction**: each skill and its aliases are matched with word-boundary rules
   (short terms such as "C", "R" and "Go" use stricter rules to avoid false matches).
4. **Scoring**: six weighted criteria add up to 100.
5. **Career matching**: for each career, `match = 80% × (core skills covered) + 20% × (bonus skills covered)`,
   where knowing about half of the bonus skills earns the full 20%.
6. **Job matching**: `75%` skill overlap + `25%` overlap of the posting's most frequent keywords.

## Extending

- Add skills in `src/lib/skills.ts` (name, category, aliases).
- Add careers in `src/lib/careers.ts`, using skill names that exist in the taxonomy.
