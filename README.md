# ATE Fire Protection — demo site

A single-page marketing site for **ATE Fire Protection Ltd** (passive fire protection, Colchester). Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**. Static, no backend — deploys clean on Vercel with zero config.

## Sections

Hero · Services (6) · Manufacturer vs installer · Why ATE · Compliance & accreditation · Recent work · Reviews · Service areas · Contact / survey request · Footer.

Scroll-reveal animations between sections, mobile-first throughout, and an image component that degrades to a styled panel if any photo URL ever fails — so a broken image can never reach a client.

## Run locally

```bash
cd ate-fire-protection
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.

> Requires Node 18.17+ (Node 20 recommended).

## Deploy to GitHub + Vercel

1. **Create the repo and push:**

   ```bash
   cd ate-fire-protection
   git init
   git add .
   git commit -m "ATE Fire Protection demo site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/ate-fire-protection.git
   git push -u origin main
   ```

2. **Deploy:** go to [vercel.com/new](https://vercel.com/new), import the repo. Vercel auto-detects Next.js — leave all settings default and click **Deploy**. Live URL in ~1 minute. Every push to `main` redeploys.

   (Or, from the project folder: `npx vercel` then `npx vercel --prod`.)

## What to swap before sending to ATE

Everything below is marked `[A]` in the code:

- **`lib/site.ts`** — real phone and email (currently placeholders), and the service-areas list.
- **`components/Compliance.tsx`** — ATE's actual accreditation schemes and live certificate numbers.
- **`components/Work.tsx`** — real project photos, sectors and figures (currently illustrative).
- **`components/Reviews.tsx`** — real attributable client quotes, and client logos in place of the sector band.
- **Images** — curated Unsplash CDN links in `lib/site.ts`; drop in ATE's own site photography to remove the stock feel entirely.

## Notes

- Fonts (Inter + Archivo) load via Google Fonts `<link>` for portability.
- No login, database, or payment integration. The contact form is visually complete and shows a success state, but does not submit anywhere — wire it to Formspree, Resend, or a Next route handler when you go live.
