# Hasan Ahmed portfolio

A Next.js and TypeScript implementation of Hasan Ahmed's IDE-inspired portfolio. It uses Tailwind CSS, a shadcn/ui-style Button component, Motion, and locally bundled JetBrains Mono and Inter fonts.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. To check a production build, run `npm run build` and then `npm start`.

## Deploy to Vercel

Import this folder as a Next.js project in Vercel, or run `vercel` from this directory after connecting a Vercel account. The default Next.js build settings are sufficient. Set the production domain in `app/layout.tsx` when it is known if you want canonical and social sharing URLs.

Portfolio content is in `app/page.tsx`; the theme and responsive layout are in `app/globals.css`.
