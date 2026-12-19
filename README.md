# Swapnil Dekate — Independent Software Engineer Portfolio

Next.js 16 (App Router + Turbopack + Tailwind CSS v4) landing page and project inquiry system backed by the Notion API.

## Architecture

- `app/` — App Router layout, SEO metadata (`robots.ts`, `sitemap.ts`), error boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`), and `/api/contact` route handler.
- `components/` — Modular landing page sections (`Navbar`, `Hero`, `Ownership`, `Services`, `Solutions`, `HowItWorks`, `Philosophy`, `ProcessAccordion`, `ContactSection`, `Footer`).
- `lib/` — Shared domain logic and configuration:
  - `lib/site.ts` — Canonical site URL and metadata constants.
  - `lib/contact.ts` — Contact payload validation/sanitization, Notion 2,000-char rich-text chunking, and bounded sliding-window rate limiting.
- `data/countries.ts` — ISO country list ordered by nominal GDP.
- `tests/` — Unit tests executed with Node's native test runner.

## Environment Variables

Configure these in `.env.local` for local development and in your hosting provider (e.g. Vercel) for production:

```bash
NEXT_PUBLIC_SITE_URL=https://swapnildekate.dev
NOTION_API_KEY=your_notion_integration_secret
NOTION_DATABASE_ID=your_notion_database_id
```

> **Note:** In development, if Notion credentials are omitted, `/api/contact` falls back to local logging. In production, missing Notion credentials return HTTP `503` so inquiries are never silently dropped.

## Scripts

```bash
npm run dev        # Start local dev server (http://localhost:3000)
npm run build      # Build production bundle
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check
npm test           # Run unit tests (node --test)
```
