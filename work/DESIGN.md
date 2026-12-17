# Design System: Kesavaraja M Portfolio (Editorial Kinetic Redesign)

## Design Read & Dials

**Design Read:** Reading this as: freelance developer and Welito studio-builder portfolio for small-business clients and recruiters, with a bold, kinetic Zuppo-inspired poster-editorial language, leaning toward Tailwind v4 + Barlow Condensed / Plus Jakarta Sans + GSAP ScrollTrigger & StickyStack.

**Dials:**
- `DESIGN_VARIANCE: 8` (Asymmetric split hero, GSAP StickyStack project plates, horizontal service slices, oversized editorial footer wordmark)
- `MOTION_INTENSITY: 7` (Masked hero line reveal, scroll-scrubbed opacity-fill manifesto, GSAP StickyStack `pin: true`, Lenis desktop smooth scroll, two-compartment button hover physics)
- `VISUAL_DENSITY: 4` (Airy editorial whitespace paired with concise, recruiter-scannable stack lines and verified metrics)

---

## 1. Visual Theme & Atmosphere

A bold, tactile architectural studio aesthetic inspired by Zuppo's kinetic typography and poster framing, re-skinned completely with an original **Chalk-Slate + Deep Ink + Signal Crimson** palette and **Page Theme Lock** (one consistent light or dark theme across the entire scroll, never inverting mid-page). Subtle 45-degree CSS micro-line texture and `1.5px` solid ink borders give every frame physical print weight.

---

## 2. Color Palette & Roles

**Color Consistency Lock:** Single accent (`Signal Crimson`) across the entire site. All saturation values stay under 75% (below the 80% ceiling). Pure `#000000` and beige+brass+espresso families are excluded.

### Light Mode (`:root` / `[data-theme="light"]`)
- **Chalk Concrete** (`#ECEEF0`): Primary page background
- **Crisp Paper** (`#F8F9FA`): Elevated plates, cards, inputs
- **Cool Stone Tint** (`#DFE3E8`): Secondary tonal surface for alternating StickyStack plates and active slices
- **Obsidian Ink** (`#0E1116`): Primary headlines, body text, and crisp `1.5px` structural borders (`16.26:1` contrast)
- **Muted Slate** (`#4A5360`): Secondary copy, manifesto unlit state, metadata (`6.69:1` contrast)
- **Hairline Border** (`#CBD2DA`): Subtle internal dividers
- **Signal Crimson** (`#B8293D`, HSL sat `63.6%`): Single accent for CTA arrow compartment, active slice indicators, and focus highlights (`5.82:1` on surface, `4.76:1` on tint)
- **Signal Crimson Hover** (`#9E2133`): Pressed/hover accent state
- **Error Crimson** (`#B91C1C`) & **Success Emerald** (`#15803D`)
- **Watermark Slate** (`#7E8794`): Oversized closing footer wordmark (`3.12:1` large-text WCAG AA contrast)

### Dark Mode (`@media (prefers-color-scheme: dark)` / `[data-theme="dark"]`)
- **Deep Slate** (`#0C0F14`): Primary page background
- **Elevated Charcoal** (`#141921`): Elevated plates, cards, inputs
- **Tonal Gunmetal** (`#1C232E`): Secondary tonal surface for alternating plates and active slices
- **Chalk Ink** (`#EEF1F4`): Primary headlines, body text, and crisp `1.5px` structural borders (`16.93:1` contrast)
- **Steel Grey** (`#98A2B0`): Secondary copy and metadata (`7.43:1` contrast)
- **Dark Hairline** (`#283241`): Subtle internal dividers
- **Signal Coral-Crimson** (`#E86A7B`, HSL sat `73.3%`): Single dark-mode accent (`5.69:1` on surface, `5.10:1` on tint, `6.20:1` against `#0C0F14` label)
- **Signal Coral Hover** (`#F0808F`): Pressed/hover dark accent state
- **Error Coral** (`#F87171`) & **Success Mint** (`#4ADE80`)
- **Watermark Steel** (`#5C6675`): Oversized dark-mode footer wordmark (`3.25:1` large-text WCAG AA contrast)

---

## 3. Typography Rules

- **Display Font (`--font-display`):** `Barlow Condensed` (weights `700`, `800` via `next/font/google`, `display: swap`). Used for `<h1>`, section `<h2>`, manifesto statement, service slice headings, case-study titles, and bottom architectural wordmark. Tight tracking (`-0.025em` to `-0.035em`), tight poster leading (`0.92` to `1.02`).
- **Body & UI Font (`--font-sans`):** `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700` via `next/font/google`, `display: swap`). Body `16px-17px`, `line-height: 1.6`, `max-w-[62ch]`.
- **Mono Font (`--font-mono`):** `JetBrains Mono` (`400`, `500`). Used strictly for project kind labels, stack lines, and tabular numbers.
- **Emphasis Rule:** Opacity contrast or accent text within the same display family (`Barlow Condensed`), never mixed serif/sans headline fragments.

---

## 4. Shape & Surface System (Shape Consistency Lock)

- **Large showcase plates & service containers:** `16px` (`rounded-[16px]`) with `1.5px solid var(--ink)` outer framing.
- **Buttons, form inputs & nested media frames:** `10px` (`rounded-[10px]`) outer / `6px` (`rounded-[6px]`) inner compartments.
- **Circular toggles (`ThemeToggle`, mobile menu button, accordion `+`/`-` indicator):** `9999px` (`rounded-full`, minimum `44x44px` tap target on interactive controls).
- **Texture:** Subtle CSS 45-degree micro-diagonal grid texture (`repeating-linear-gradient`) on hero and service panels plus fixed `pointer-events-none` subtle grain overlay.

---

## 5. Component States & Interactive Behavior

- **Two-Compartment Framed CTA (`Start a project`):** Inspired by Zuppo's split-compartment button, reinterpreted in `1.5px solid var(--ink)` `rounded-[10px]` housing a high-contrast label compartment and a `Signal Crimson` arrow compartment that slides diagonally on hover (`cubic-bezier(0.22, 1, 0.36, 1)`) and depresses (`scale-[0.98]`) on `:active`.
- **Dual-Line Nav Roll Hover:** Desktop nav links slide smoothly upward to reveal a duplicate label on hover (instant static under `prefers-reduced-motion`).
- **Forms & Empty States:** Labels above inputs, helper text in markup, inline errors below, `mailto:` fallback on server failure.

---

## 6. Layout Principles & 7 Section Families

1. **Hero (`Editorial Poster Split`):** Massive 2-line condensed `<h1>`, 14-word subtext, `Start a project` + `View work` buttons left; bold `16px` live project preview stage right. Fits `1440x900` and `390x844` above the fold.
2. **Proof Bar & Manifesto (`Single Marquee + Scroll-Scrubbed Opacity Fill`):** Tech-stack SVG logos (`simple-icons`, logos only) directly below the hero, flowing into a bold full-width condensed manifesto whose words scrub from `0.22` to `1.0` opacity on scroll.
3. **Selected Work (`GSAP StickyStack`, `start: "top top"`, `pin: true`):** 5 full-width tonal showcase plates (`PPR Fruits & Vegetables`, `Pandian Store`, `75 Club`, `Telex`, `API Rate Limiter`) pinning and scaling cleanly on desktop (`lg:`), stacking vertically on `< 1024px` and reduced motion.
4. **Services (`Horizontal Accordion Slices`):** 3 bold bordered slices (`Websites`, `Automations`, `Apps`) expanding horizontally on desktop hover/click and vertically on mobile tap, followed by the Welito studio note and `Discuss -> Design -> Build -> Launch`.
5. **About (`Asymmetric Editorial Portrait + Facts`):** `4:5` framed portrait (`public/images/portrait.jpg`) alongside condensed heading, 75-word bio, and 3-column fact grid.
6. **Contact (`Split Form + Direct Channels`):** Bold closing heading, Tiruchirappalli plain availability, direct links, and `zod` + Resend form.
7. **Footer (`Minimal Bar + Oversized Wordmark`):** Clean single-row links anchored by a full-width condensed `KESAVARAJA.` architectural wordmark.

---

## 7. Anti-Patterns & Skill Conflicts

- **Zero em/en dashes (U+2014, U+2013), zero banned filler words, zero unverified metrics.**
- **Conflict resolved (`Zuppo` theme flips vs `design-taste-frontend` Page Theme Lock):** Kept Zuppo's bold condensed poster typography, diagonal micro-texture, split-compartment buttons, scroll-scrubbed manifesto, and oversized footer wordmark, while enforcing strict Page Theme Lock (unified light `#ECEEF0` / dark `#0C0F14` modes) and a completely original `Signal Crimson` + `Barlow Condensed` + `Plus Jakarta Sans` system.
- **Conflict resolved (`redesign-existing-projects` font & surface audit):** Replaced `Geist` + `#F6F7F9` + `#2258C8` generic SaaS palette with `Barlow Condensed` + `Plus Jakarta Sans` + `#ECEEF0` + `1.5px` ink borders + `#B8293D` Signal Crimson after Gate B user critique.
