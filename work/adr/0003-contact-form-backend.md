# ADR-0003: Contact Form Backend Pipeline (Route Handler + Zod + Resend)

- **Status:** Accepted
- **Date:** 2026-12-17
- **Context:** Prospective freelance clients need a reliable way to submit project inquiries (`Name`, `Email`, `What do you need`, `Message`) without exposing credentials, storing personal messages, or falling victim to bot spam. Per `system-design` failure-mode analysis, the pipeline must handle spam, burst abuse, validation errors, and third-party email API downtime gracefully.
- **Decision:** Implement `POST /api/contact` as a Next.js Route Handler with:
  1. **Schema validation (`zod`):** Reject malformed/oversized inputs with field-level JSON errors.
  2. **Silent honeypot (`website` hidden field):** If filled, return `200 { ok: true }` immediately without sending email.
  3. **Sliding-window IP rate limiter (in-memory):** Cap at 5 submissions per IP per 10-minute window (`429` JSON response when exceeded, zero unbounded memory growth via stale-entry pruning).
  4. **Email delivery via Resend REST API (`resend` SDK or `fetch`):** Uses `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` from environment variables only. Never logs message bodies or stores submissions.
  5. **Graceful failure fallback:** If Resend is unconfigured or returns an error/timeout (8s `AbortController`), return `503` with a safe code so the client UI surfaces a direct `mailto:krkesavaraja67@gmail.com` fallback link.
- **Alternatives Considered:**
  - Formspree / Web3Forms third-party embed: Rejected to avoid external branding/tracking and keep full validation/error UI control.
  - Database persistence: Rejected per Section 8.5 ("Do not store submissions").
- **Consequences & Implementation Plan:**
  - Affected paths: `app/api/contact/route.ts`, `lib/rate-limit.ts`, `lib/contact-schema.ts`, `components/contact.tsx`, `.env.example`.
  - Verification: Playwright tests cover valid submit (mocked/test mode), invalid validation errors, honeypot silent rejection, and 503 `mailto:` fallback.
