# Pakistan: A History in Layers

A single-page Next.js 14 + Tailwind CSS site telling the history of Pakistan as seven
chronological "strata" — Indus Valley → Gandhara → early Islamic era → Mughal Empire →
British Raj → Partition → the modern republic — with a scroll-tracking timeline spine.

## Run it locally (Windows / PowerShell)

```powershell
cd pakistan-history
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

```powershell
git init
git add .
git commit -m "Initial commit: Pakistan history site"
git remote add origin https://github.com/alixahmed17-svg/YOUR-REPO-NAME.git
git push -u origin main
```

Then import the repo at vercel.com — no config needed, it's a standard Next.js app.

## Editing the content

All historical copy lives in one place: `data/eras.ts`. Each entry is an era object
with `title`, `body` paragraphs, `facts`, and a `palette` key. To add or edit an era,
edit that file only — the layout, colors, and motifs update automatically.

Colors for each palette live in `lib/palette.ts`.
