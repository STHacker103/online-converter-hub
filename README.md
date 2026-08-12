# Online Converter Hub

A premium SaaS workspace for PDF productivity — convert, compress, merge, protect, edit, and ask documents questions. Designed as serious software, not a download farm.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- pdf-lib / @cantoo/pdf-lib (in-browser processing)
- Lucide icons

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Product notes

- Core PDF actions (merge, split, extract, delete, organize, watermark, sign, annotate, protect, unlock, images → PDF) run **in the browser**. Files do not need to leave the device.
- `/api/process` demonstrates a secure, no-retention worker for server-side rewrite.
- Auth and history persist in `localStorage` so the workspace can be evaluated without a remote database.
- Free plan: 5 actions / day, 15 MB. Pro and Business unlock higher ceilings in the UI.

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — serve the build
