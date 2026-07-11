# Md Tausif Ahmad — Portfolio

A Next.js 14 (App Router) portfolio built for a senior full-stack developer, themed around the
tools of the trade: a terminal hero, a `package.json`-style skills grid, a `git log` commit
timeline for experience, and npm-registry-style project cards. Animated with Framer Motion.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens in `tailwind.config.ts`)
- Framer Motion (page-load choreography, scroll reveals, hover micro-interactions)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing your content

Everything on the page is driven by **`lib/data.ts`** — your name, summary, skills, experience,
projects, and education. Edit that one file and every section updates. No need to touch the
components unless you want to change layout or style.

## Deploying

The fastest path is [Vercel](https://vercel.com) (built by the makers of Next.js):

```bash
npm i -g vercel
vercel
```

Or push this repo to GitHub and import it at vercel.com/new — it auto-detects Next.js and deploys
on every push.

## Notes

- Fonts (`Inter`, `JetBrains Mono`) load via `next/font/google` at build time, so you'll need
  normal internet access when you run `npm run build` or `npm run dev` for the first time.
- Reduced-motion preference is respected globally (see `app/globals.css`).
- Update the metadata (title/description) in `app/layout.tsx` and add a real `public/og.png` if
  you want a custom social share preview.
