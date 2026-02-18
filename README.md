# FlexForge Studio (Next.js Production Scaffold)

A production-oriented Next.js App Router starter for a no-code website SaaS platform targeting retailers and service businesses.

## What is included

- Next.js App Router with TypeScript (`app/` directory)
- Reusable component architecture (`components/`)
- Typed business template model (`lib/types.ts`)
- Industry template library (`lib/templates.ts`)
- Live customization studio page (`/studio`)
- API route for template data (`/api/templates`)
- SEO starter files (`app/robots.ts`, `app/sitemap.ts`)
- Strict TypeScript + ESLint baseline

## Project structure

- `app/page.tsx`: SaaS landing page
- `app/studio/page.tsx`: live no-code editor experience
- `app/api/templates/route.ts`: template JSON API
- `components/`: UI sections and editor/preview components
- `lib/`: typed domain models and helpers

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run start
```

## Next production steps

1. Add authentication (`NextAuth`, Clerk, Auth0, etc.).
2. Add persistent tenant storage (Postgres + Prisma or Supabase).
3. Add RBAC for owner/manager/staff editing rights.
4. Add payment + plan gating (Stripe).
5. Add audit logs and version history for website edits.
