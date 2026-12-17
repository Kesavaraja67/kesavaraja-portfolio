# Design System: Kesavaraja M Portfolio

## Design Read & Dials

**Design Read:** Reading this as: freelance developer and Welito studio-builder portfolio for small-business clients and recruiters, with an editorial kinetic-type language, leaning toward custom Tailwind v4 tokens + Geist + restrained GSAP choreography.

**Dials:**
- `DESIGN_VARIANCE: 8` (Asymmetric split hero, pinned sticky work index, horizontal service slices, asymmetric about block)
- `MOTION_INTENSITY: 7` (Orchestrated hero reveal, GSAP ScrollTrigger pinned work section, Lenis damped scroll with reduced-motion bypass, tactile cursor-aware hover physics)
- `VISUAL_DENSITY: 4` (Adjusted from `3` to `4` after teardown: Zuppo's `3` works for pure brand posters, whereas Kesavaraja's portfolio needs recruiters to scan tech stacks, 294 tests, and 95+ Lighthouse in under 60 seconds alongside airy whitespace)

---

## 1. Visual Theme & Atmosphere

A crisp, architectural light-mineral studio aesthetic paired with a calibrated obsidian-slate dark mode. Unlike Zuppo's warm cream (`#FAF4DF`) and forest-green theme-flipping sections, this site locks **one consistent theme per page** (`prefers-color-scheme` with manual `[data-theme]` toggle), eliminating visual disorientation while keeping Zuppo's kinetic typographic confidence and tactile button framing.

---

## 2. Color Palette & Roles

**Color Consistency Lock:** Single accent (`Signal Cobalt`) across the entire site. All saturation values stay strictly under 80%. Pure `#000000` and pure `#FFFFFF` canvas backgrounds are avoided.

### Light Mode (`:root` / `[data-theme="light"]`)
- **Mineral Canvas** (`#F6F7F9`) — Primary page background
- **Elevated Paper** (`#FFFFFF`) — Elevated surface cards, form fields, project frames
- **Soft Slate Tint** (`#ECEFF4`) — Secondary surface bands, expanded accordion slice base, subtle chips
- **Deep Slate Ink** (`#11161D`) — Primary headlines and body text (`16.94:1` contrast on canvas)
- **Muted Graphite** (`#525C6A`) — Secondary descriptions, metadata, stack lists (`6.32:1` contrast on canvas)
- **Hairline Border** (`#DCE1E8`) — `1px` structural dividers and frame edges
- **Signal Cobalt** (`#2258C8`, HSL sat `70.9%`) — Single accent for primary CTA fill, active focus rings, and key interactive highlights (`6.37:1` contrast with `#FFFFFF` label)
- **Signal Cobalt Hover** (`#1B48A6`) — Hover/pressed accent fill
- **Error Crimson** (`#B91C1C`) — Inline validation and error states
- **Success Emerald** (`#15803D`) — Form submission confirmation state

### Dark Mode (`@media (prefers-color-scheme: dark)` / `[data-theme="dark"]`)
- **Obsidian Slate** (`#0D1117`) — Primary page background
- **Elevated Charcoal** (`#151B23`) — Elevated surface cards, form fields, project frames
- **Muted Surface** (`#1D2530`) — Secondary surface bands and active accordion slices
- **Chalk Ink** (`#EEF2F6`) — Primary headlines and body text (`16.82:1` contrast on obsidian)
- **Steel Grey** (`#94A0B2`) — Secondary descriptions and metadata (`7.15:1` contrast on obsidian)
- **Slate Hairline** (`#27313F`) — `1px` structural dividers and frame edges
- **Signal Cobalt Dark** (`#648FE0`, HSL sat `66.7%`) — Single accent calibrated for dark surfaces (`5.90:1` contrast on obsidian; `#0D1117` text on accent button is `5.90:1`)
- **Signal Cobalt Dark Hover** (`#7AA1EA`) — Hover accent state
- **Error Coral** (`#F87171`) — Dark-mode inline error text
- **Success Mint** (`#4ADE80`) — Dark-mode confirmation state

---

## 3. Typography Rules

- **Display & UI Sans:** `Geist` (loaded via `next/font/google`, subset `latin`, `display: swap`).
  - Hero `<h1>`: `clamp(2.5rem, 4.6vw, 4.25rem)` (`40px` mobile to `68px` desktop), `font-weight: 700`, `letter-spacing: -0.035em`, `line-height: 1.06`, max 2 lines on desktop.
  - Section `<h2>`: `clamp(1.875rem, 3.2vw, 2.875rem)` (`30px` to `46px`), `font-weight: 700`, `letter-spacing: -0.03em`, `line-height: 1.1`.
  - Emphasis inside headings: Same `Geist` family using muted opacity (`opacity-50` or `text-muted`), never mixed serif/sans family swaps.
  - Italic descender clearance: Minimum `leading-[1.1]` and `pb-1` whenever italic styling is applied.
- **Body Copy:** `Geist`, `1rem` (`16px`) to `1.0625rem` (`17px`), `line-height: 1.6`, `max-w-[65ch]`, `font-weight: 400`.
- **Monospace:** `Geist Mono` (`next/font/google`) — Reserved strictly for subtle project kind tags, metric readouts, and keyboard focus/code labels.
- **Banned:** `Inter`, `Fraunces`, `Instrument Serif`, decorative all-caps eyebrow spam, and em/en dashes (`—`, `–`).

---

## 4. Shape & Surface System (Shape Consistency Lock)

**Shape Consistency Lock:** One architectural radius rule applied site-wide:
- **Primary structural radius (`10px` / `0.625rem`):** All buttons, form inputs, project screenshot frames, service accordion slices, and case-study panels use `rounded-[10px]`.
- **Inner nested compartment radius (`6px` / `0.375rem`):** Inner icon compartments inside primary CTAs (inspired by Zuppo's coupled split-button feel, reinterpreted cleanly in our single accent + `1px` double-bezel hairline) and small tag chips.
- **Circular (`9999px`):** Strictly limited to the mobile menu icon button and theme toggle button (`44x44px` minimum tap target).
- **Borders & Shadows:** `1px solid var(--border)` hairlines everywhere; shadows only on elevated floating frames, tinted with `rgba(17, 22, 29, 0.06)` in light mode and `rgba(0, 0, 0, 0.35)` in dark mode. Zero neon outer glows.

---

## 5. Component States & Interactive Behavior

- **Primary CTA (`Start a project`):** Double-bezel crisp outer border (`1px solid var(--border-strong)`) wrapping a `Signal Cobalt` primary label segment and an inner arrow compartment (`ArrowUpRight` / `ArrowRight` from `@phosphor-icons/react`). Hover shifts arrow diagonally (`2px`) with `cubic-bezier(0.22, 1, 0.36, 1)`; `:active` applies `scale-[0.98]`. Contrast verified `>= 5.9:1` in both themes.
- **Secondary CTA (`View work`):** `1px solid var(--border)` surface button with subtle fill shift on hover; `44px` min height; single-line `whitespace-nowrap`.
- **Inputs & Contact Form:** Label always above input (`gap-2`), helper text in markup (`aria-describedby`), inline error below input, visible `2px` accent focus ring (`focus-visible:outline-2 focus-visible:outline-offset-2`). Loading state disables submit and shows inline status; success replaces form with confirmation; error displays `mailto:krkesavaraja67@gmail.com` fallback.
- **Empty / Missing Asset States:** Portrait slot renders an intentional bordered placeholder frame (`aspect-[4/5]`, subtle grid hairline, clean caption noting pending portrait) rather than stock people or SVG eggs.

---

## 6. Layout Principles

- **Page Theme Lock:** Light and dark modes switch cleanly at `:root` / `[data-theme]` across the entire document. No section inverts mid-page.
- **Navbar:** Single-line desktop bar (`68px` height, `<= 80px`), transparent-to-frosted backdrop on scroll (`backdrop-blur-md` on fixed header only), `KM` geometric monogram + `Kesavaraja M`, 4 nav links (`Work`, `Services`, `About`, `Contact`), `Resume` link, and `Start a project` button. Collapses at `< 768px` to hamburger-to-X overlay with focus trap and Escape close.
- **7 Distinct Section Layout Families:**
  1. Hero: Asymmetric Editorial Split (`min-h-[100dvh]`, `pt-24` max top padding, 2-line H1 + CTAs left, real project screenshot switcher right).
  2. Proof Bar: Single horizontal SVG logo marquee (`Simple Icons` / `devicon`, logos only, static wrap on reduced motion).
  3. Selected Work: GSAP `ScrollTrigger` pinned sticky left index (`start: "top top"`, `pin: true`) + scrolling right showcase cards with real screenshots.
  4. Services: Horizontal-expanding 3-slice accordion (`Websites`, `Automations`, `Apps`) + 4-verb row (`Discuss, Design, Build, Launch`) + Welito note.
  5. About: Asymmetric split (`4:5` portrait slot left, 75-word bio + compact 3-group fact cluster right).
  6. Contact: 2-column split (direct copy + Tiruchirappalli availability + links left, validated form right).
  7. Footer: Single-band minimal footer bar.
- **Mobile Collapse (`< 768px`):** Every multi-column section declares explicit `grid-cols-1` / `flex-col` fallback in the same component; wrapper enforces `overflow-x-hidden w-full max-w-full`.

---

## 7. Motion Philosophy

- **Engine:** `gsap` + `ScrollTrigger` isolated inside `'use client'` leaf components with `gsap.context()` revert cleanup, paired with `lenis` smooth scroll on desktop pointer devices (disabled on touch and `prefers-reduced-motion: reduce`, synced via `ScrollTrigger.update`).
- **Motivated Animations:**
  1. Hero load mask-reveal (`< 1.2s`) establishes headline-to-CTA reading order immediately with zero preloader.
  2. Selected Work pinning (`start: "top top"`, `pin: true`) keeps section context anchored while comparing 5 projects.
  3. Image subtle scale scrub (`0.96 -> 1.0`) gives depth as project frames enter viewport.
  4. Services horizontal slice expansion (`flex-grow` / `grid-template-columns` or transform/opacity) communicates active selection state on hover/tap.
  5. Directional arrow slide and button press (`scale(0.98)`) provide tactile feedback.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables GSAP pinning, Lenis inertia, marquee scrolling, and transforms, rendering all content immediately visible and readable.

---

## 8. Anti-Patterns (Banned)

- Zero em dashes (`—`, U+2014) and zero en dashes (`–`, U+2013) anywhere visible or in metadata.
- Zero banned filler words (`Elevate`, `Seamless`, `Unleash`, `Next-Gen`, `Revolutionize`, `Game-changer`, `Delve`, `Cutting-edge`, `Passionate`, `Hardworking`, `Team player`).
- Zero invented metrics, testimonials, Welito URLs/logos, or client names.
- Zero div-based fake screenshots, gradient blobs, scroll cues, version badges, decorative status dots, or 3 equal feature cards.
- Zero `h-screen` or `window.addEventListener('scroll')`.

---

## 9. Skill Conflicts & Resolutions

1. **Eyebrow labels (`high-end-visual-design` vs `design-taste-frontend`):** `design-taste-frontend` restricts eyebrows to `<= ceil(sections/3)` and bans numbered labels. **Resolution:** Use zero decorative uppercase eyebrows above section headings; let plain typography and section spacing carry hierarchy.
2. **Serif display (`stitch-design-taste` vs `design-taste-frontend`):** `design-taste-frontend` bans Fraunces/Instrument Serif defaults and favors sans display. **Resolution:** Use `Geist` sans display + `Geist Mono`.
3. **Hero architecture (`gpt-taste` Cinematic Center vs `design-taste-frontend` Anti-Center Bias):** Deterministic seed (`24812 % 3 == 2`) already selected `Editorial Split`, which satisfies `design-taste-frontend` (`DESIGN_VARIANCE: 8 > 4`).
4. **Pill-everything vs Shape Consistency Lock (`high-end-visual-design` vs `design-taste-frontend`):** **Resolution:** Unified `10px` radius across buttons, inputs, frames, and cards (`9999px` strictly for circular utility icon buttons).
5. **Dual-library animation (`design-taste-frontend` Motion vs Prompt Section 8.1 GSAP):** Prompt Section 8.1 mandates GSAP + ScrollTrigger and forbids mixing a second animation library into the same component tree. **Resolution:** Use GSAP + ScrollTrigger + native CSS transitions exclusively across all components; check `window.matchMedia('(prefers-reduced-motion: reduce)')` in a shared hook.
6. **Theme inversion (`Zuppo` reference vs `design-taste-frontend` 4.11 Page Theme Lock):** Zuppo flips from dark green hero to light cream body and back to dark green footer. **Resolution:** Honor Page Theme Lock (`design-taste-frontend` 4.11) by locking one light or dark theme per page via CSS variables (`prefers-color-scheme` + toggle).
