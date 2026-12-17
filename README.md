# Kesavaraja M Portfolio

Personal portfolio for Kesavaraja M: final-year B.Tech Computer Science (AI and ML) student at SRMIST Tiruchirappalli, freelance full-stack web developer, and co-builder of Welito. Built with Next.js App Router, TypeScript strict mode, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, and Resend.

## Getting started

Install dependencies and start the webpack development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: `dev` and `build` run with `--webpack` in `package.json` for deterministic Tailwind v4 / PostCSS behavior on Windows.

## Environment variables

Copy `.env.example` to `.env.local` and supply your values:

| Variable               | Required   | Purpose                                                                      |
| ---------------------- | ---------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes        | Canonical base URL for metadata, `sitemap.xml`, `robots.txt`, and Open Graph |
| `RESEND_API_KEY`       | Production | Resend API key used by `POST /api/contact`                                   |
| `CONTACT_FROM_EMAIL`   | Production | Verified sender address in Resend                                            |
| `CONTACT_TO_EMAIL`     | Production | Recipient inbox (for example `krkesavaraja67@gmail.com`)                     |

If email credentials are not configured locally, `/api/contact` returns HTTP `503` and the contact form automatically shows a direct `mailto:` fallback link.

## Project structure and architecture

```mermaid
flowchart LR
  Visitor[Visitor Browser] --> Home[Home Page /]
  Visitor --> WorkPage[Case Study /work/slug]
  Visitor --> ResumePage[Resume Route /resume]

  Home --> ContactForm[Contact Form Component]
  ContactForm -->|POST JSON| ContactAPI[/api/contact Route Handler/]

  subgraph APIValidation [Server Pipeline]
    ContactAPI --> ZodCheck{Zod Validation + Honeypot}
    ZodCheck -->|Honeypot filled| SilentOK[200 OK Silent Drop]
    ZodCheck -->|Invalid payload| ClientErr[400 Field Errors]
    ZodCheck -->|Valid payload| RateLimit{Sliding-Window IP Limiter}
    RateLimit -->|Exceeded| TooMany[429 Retry-After]
    RateLimit -->|Allowed| ResendCall[Resend Email Delivery]
    ResendCall -->|Success| Delivered[200 OK Confirmation]
    ResendCall -->|Unconfigured or Error| Fallback[503 UI Shows mailto Fallback]
  end
```

## Editing content

All visible site copy, case studies, and navigation links live inside typed files under `content/`:

- [content/site.ts](content/site.ts): Hero headlines, subtext, CTA labels, About bio, facts, credentials, and Welito statement.
- [content/projects.ts](content/projects.ts): Selected Work cards and full `/work/[slug]` case studies. Add one object and place matching `desktop` and `mobile` screenshots in `public/images/projects/`.
- [content/services.ts](content/services.ts): Service slice titles, bullets, stack tags, and process verbs.
- [content/tech-logos.ts](content/tech-logos.ts): Extracted Simple Icons vector paths used in the proof marquee.

To enable one-click PDF resume downloads:

1. Add your one-page PDF as `public/resume.pdf`.
2. Verify it opens cleanly; `app/layout.tsx` and the navigation bar detect `public/resume.pdf` automatically and switch the `Resume` link to download mode.

## Verification commands

Run static checks, production build, and Playwright end-to-end verification before deploying:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run test:e2e
```

## Deploying to Vercel

1. Push this repository to GitHub (make sure `reference/screens/` and `.env*` files other than `.env.example` stay ignored).
2. Import the repository as a **new project** in Vercel so `kesavaraja.vercel.app` remains untouched unless you explicitly choose to replace it later.
3. Add the four environment variables from `.env.example` in Vercel Project Settings.
4. Deploy with the default Next.js build command (`npm run build`).
