# ADR-0001: Next.js App Router with Strict TypeScript and Tailwind CSS v4

- **Status:** Accepted
- **Date:** 2026-12-17
- **Context:** Kesavaraja's portfolio requires sub-2.5s LCP, static/fast home rendering, dedicated `/work/[slug]` case-study routes, dynamic Open Graph images (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, and a contact API route (`/api/contact`).
- **Decision:** Use **Next.js (latest stable App Router)** with React, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, and `next/font/google` (`Geist` and `Geist_Mono`). Keep pages and data files as Server Components by default; isolate interactive UI and GSAP motion into `'use client'` leaf components.
- **Alternatives Considered:**
  - Vite + React SPA: Rejected because SSR/metadata/OG generation and `/api/contact` route handlers require extra custom tooling.
  - Astro: Viable for static sites, rejected because Next.js matches Kesavaraja's core production stack (75 Club, Telex) and Section 8.1 specification.
- **Consequences & Implementation Plan:**
  - Affected paths: `app/layout.tsx`, `app/page.tsx`, `app/work/[slug]/page.tsx`, `app/api/contact/route.ts`, `content/*.ts`.
  - Verification: `npm run build` succeeds with zero TypeScript/ESLint errors and all routes render cleanly.
