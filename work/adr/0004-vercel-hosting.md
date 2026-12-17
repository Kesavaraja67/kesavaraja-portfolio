# ADR-0004: Vercel Hosting and Preview-First Deployment

- **Status:** Accepted
- **Date:** 2026-12-17
- **Context:** Kesavaraja's existing portfolio (`kesavaraja.vercel.app`) and flagship apps (`75-club.vercel.app`, Telex dashboard) run on Vercel, and Next.js App Router + `opengraph-image.tsx` + Route Handlers integrate natively with zero custom server config.
- **Decision:** Deploy to **Vercel** via preview deployment first (`vercel` preview URL), gating production alias (`kesavaraja.vercel.app` or custom domain) on Kesavaraja's confirmation in `work/CONFIRM.md`.
- **Alternatives Considered:**
  - Cloudflare Pages / Railway: Rejected because Next.js App Router image optimization, dynamic OG image routes, and Route Handlers work out of the box on Vercel with zero adapter shims.
- **Consequences & Implementation Plan:**
  - Affected paths: `next.config.ts`, `.env.example`, `README.md`.
  - Verification: Production `next build` passes locally, preview deployment serves all routes and metadata, and Lighthouse checks meet `>= 90` mobile / `>= 95` desktop performance targets.
