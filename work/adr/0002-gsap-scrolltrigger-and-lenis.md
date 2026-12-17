# ADR-0002: GSAP ScrollTrigger + Lenis Smooth Scroll in Isolated Client Leaves

- **Status:** Accepted
- **Date:** 2026-12-17
- **Context:** The Zuppo reference (`https://zuppo.webflow.io/`) relies on GSAP 3.15 (`ScrollTrigger`, text reveals) paired with `Lenis` (`lerp: 0.1`) for damped editorial momentum. Prompt Section 8.1 specifies GSAP + ScrollTrigger without mixing a second animation library in the same component tree, and Section 9 requires strict `prefers-reduced-motion: reduce` deactivation.
- **Decision:** Use **GSAP + ScrollTrigger** inside isolated `'use client'` leaf components (`components/motion/*`, `components/work.tsx`, `components/hero.tsx`) with `gsap.context()` cleanup on unmount. Include **Lenis** in a single root client wrapper (`components/motion/smooth-scroll.tsx`) **only for pointer/desktop devices when `(prefers-reduced-motion: reduce)` is false**, synced directly to `ScrollTrigger.update` via `gsap.ticker` (never `window.addEventListener('scroll')`).
- **Alternatives Considered:**
  - Mixing `motion/react` + GSAP: Rejected to avoid two animation runtimes competing over frames and bloating the home JS bundle.
  - Pure CSS animations only: Rejected because `MOTION_INTENSITY: 7` requires real pinned scroll choreography (`start: "top top"`, `pin: true`) for Selected Work.
- **Consequences & Implementation Plan:**
  - Affected paths: `components/motion/smooth-scroll.tsx`, `components/motion/use-reduced-motion.ts`, `components/hero.tsx`, `components/work.tsx`.
  - Verification: Playwright tests verify `ScrollTrigger` pinning works at `1440px` and collapses cleanly to static layout under `emulateMedia({ reducedMotion: 'reduce' })` with zero marquee/pin movement.
