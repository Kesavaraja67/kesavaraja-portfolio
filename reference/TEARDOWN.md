# Reference Teardown: `https://zuppo.webflow.io/`

Observed live in headless Chromium on December 17, 2026 across `1440x900`, `1024x768`, `768x1024`, and `390x844` viewports (read-only analysis per `work/scope.md`).

---

## 1. Page inventory

Reachable routes from the top navigation, 4-dot drawer menu, section CTAs, and footer:

1. `/` — Home (single-scroll showcase)
2. `/about-us` — About Us
3. `/project` — Project index
4. `/project/[slug]` — Project case study (e.g. `/project/good-juice-club`, `/project/happy-pixels`, `/project/odd-socks-club`, `/project/sunday-people`, `/project/fresh-harvest`)
5. `/pricing` — Pricing
6. `/blog` — Blog index
7. `/blog/[slug]` — Blog article details
8. `/contact-us` — Contact Us
9. `/career/ui-ux-designer` — Career details (footer "Inner Pages")
10. Utility/template pages in footer: `/privacy-policy`, `/terms-condition`, `/404`, `/style-guide`, `/licenses`, `/changelog`, `/401`, `/instructions`

---

## 2. Section order

Top to bottom on `/`:

1. **Navbar (`97px` desktop)**: Left 4-dot menu drawer button + 4 uppercase links (`HOME`, `ABOUT US`, `PROJECT`, `BLOG`), centered wordmark (`ZUPPO`), right split-arrow CTA (`Let's Talk`).
2. **Hero + Manifesto Intro (`.main`, `y: 0–2159px`)**:
   - **Hero stage**: Centered uppercase condensed display headline (`GOOD IDEAS THAT MAKE PEOPLE LOOK TWICE`), floating tilted service pills (`UIUX DESGN`, `2D/3D DESIGN`), bottom-left micro-tagline, bottom-center "Meet the CEO" pill card, bottom-right cartoon sticker.
   - **Curved transition + Manifesto (`WHO WE ARE`)**: Curved arch cutout transitions from dark green into warm cream, revealing a large scroll-scrubbed opacity-fill statement (`AT ZUPPO, WE TURN BIG IDEAS INTO...`) and a 6-logo trust marquee (`Trusted by 200+ brands...`).
3. **Gallery Strip (`.gallery`, `y: 2159–2719px`)**: Horizontal row of 5 rounded visual showcase tiles.
4. **Featured Projects (`.project.small`, `y: 2719–4705px`)**: Eyebrow (`FEATURED PROJECTS`), 2-line display heading (`LESS ORDINARY. MORE ZUPPO.`) with right-aligned CTA (`View All Project`), followed by a 2x2 grid of 4 rounded case-study cards with centered client logo overlay and bottom brand/category metadata row.
5. **Services Accordion (`.services`, `y: 4705–6037px`)**: Centered heading (`GOOD THINGS HAPPEN RIGHT HERE.`) above 4 full-width color-blocked accordion rows (`+ 01 BRAND IDENTITY`, `+ 02 WEBSITE DESIGN`, `+ 03 CREATIVE CAMPAIGN`, `+ 04 MOTION DESIGN`), where the active row expands to show delivery estimate, pricing anchor, illustration, description, deliverables list, and `Start A Project` link.
6. **Kinetic Statement Marquee (`.motion`, `y: 6037–6387px`)**: Giant orange condensed marquee (`A LITTLE ODD A LOT OF THOUGHTS`) interspersed with floating sticker graphics.
7. **Simple Pricing (`.pricing`, `y: 6387–8888px`)**: Centered heading above stacked folder-tab pricing cards (`THE LITTLE POP`, `THE BIG POP`) with interactive add-on toggles and nested two-column "What's included / Add-ons" panels.
8. **Client Stories (`.stories`, `y: 8888–9781px`)**: Centered heading above a 3-visible-card horizontal testimonial slider with previous/next square arrow controls.
9. **FAQ Accordion (`.faq`, `y: 9781–10823px`)**: Centered heading above chat-bubble-style staggered left/right Q&A accordion items (question aligned left, expanded answer card tinted yellow and offset to the right).
10. **Blog & Insights (`.blog.space`, `y: 10823–11652px`)**: Heading + right CTA above a 3-column article card grid.
11. **Footer CTA & Directory (`.footer`, `y: 11652–13661px`)**: Inverted dark-green upper CTA (`LET'S MAKE SOMETHING WEIRDLY WONDERFUL` + `Let's Talk`), 2-column mid band (blurb + founder badge on left, newsletter form on right), 4-column contact/links directory, legal bar, and oversized full-width `ZUPPO` wordmark at the bottom edge.

---

## 3. Layout families

| Section | Layout family |
|---|---|
| Hero | Centered poster display with floating radial badges and bottom 3-slot utility bar |
| Manifesto + Logo Strip | Centered full-width text block + single-row horizontal logo marquee |
| Visual Strip (`.gallery`) | Full-bleed horizontal card strip (5 columns / scrolling track) |
| Featured Projects | 2x2 uniform image-card grid below a split section header |
| Services | Full-width stacked color-block accordion |
| Kinetic Strip (`.motion`) | Full-bleed typographic marquee with inline sticker graphics |
| Pricing | Stacked folder-tabbed cards + 2-column feature/add-on sub-cards |
| Testimonials | Horizontal card carousel with prev/next controls |
| FAQ | Offset left/right conversational accordion |
| Blog | 3-column equal media cards below a split section header |
| Footer | Centered CTA banner + 2-column newsletter split + 4-column directory + oversized wordmark |

---

## 4. Type system

- **Display family**: `"Fira Sans Condensed", sans-serif` (weights 400-900 loaded; 800 ExtraBold used for display headlines).
- **Body / UI family**: `Urbanist, sans-serif` (weights 400-800; 400 regular and 500 medium used for body, buttons, nav).
- **Secondary loaded font**: `Merriweather` (loaded in stylesheet for accents/editorial touches).
- **Sizes at `1440px`**:
  - `H1`: `125px` / line-height `100px` (`0.8` tight leading), tracking `-3.75px` (`-0.03em`), weight `800`, uppercase.
  - `H2`: `62px` / line-height `62px` (`1.0`), tracking `-1.24px` (`-0.02em`), weight `800`, uppercase.
  - `Body`: `16px` / line-height `24px` (`1.5`), tracking `-0.16px`, weight `400`.
- **Sizes at `390px`**:
  - `H1`: `36px` / line-height `36px` (`1.0`).
  - `Body`: `16px` / line-height `24px`.
- **Emphasis**: Done through **opacity contrast** within the same condensed display family (trailing phrases rendered at ~40-50% ink opacity, e.g., `MORE ZUPPO.`, `A LITTLE UNEXPECTED MAGIC.`, `SEE WHY`, `MINDS`), rather than font-family mixing.

---

## 5. Color tokens

The reference is **predominantly light-mode warm cream** framed by deep forest green at the hero and footer, with saturated multi-color service/pricing blocks:

- **Primary light background**: `#FAF4DF` (`rgb(250, 244, 223)`)
- **Secondary warm surface**: `#F5EED6` (`rgb(245, 238, 214)`)
- **Dark hero / footer surface**: `#204C39` (`rgb(32, 76, 57)`)
- **Near-black ink / button frame**: `#03200C` (`rgb(3, 32, 12)`) and `#0B110D` (`rgb(11, 17, 13)`)
- **Muted ink**: `rgba(3, 32, 12, 0.8)` and ~40% opacity ink for display emphasis
- **Primary CTA accent (vermilion-orange)**: `#E4572C` (`rgb(228, 87, 44)`)
- **Secondary block accents**: Yellow `#FBDA26`, Lime `#B3F426`, Espresso Brown `#482825`
- **Borders**: `rgba(3, 32, 12, 0.1)` (light surface hairlines), `rgba(250, 244, 223, 0.1)` and `rgba(245, 238, 214, 0.6)` (dark surface dividers)

---

## 6. Spacing and shape

- **Container & padding**: Full-bleed `1440px` sections with generous vertical section spacing (`80px-140px` between blocks) and subtle diagonal-line CSS background texture (`Texture.avif`).
- **Radius system**: Consistent crisp-soft `8px` (`border-radius: 8px`) on cards, accordion bars, buttons, and FAQ items; `100px` pill radius on floating hero/founder badges; asymmetrical tab notch (`100px 2px 40px 100px`) on the split CTA button's inner fill + arrow cap.
- **Border & shadow style**: Flat editorial surfaces without heavy drop shadows; relies on `1px` low-opacity borders (`rgba(3, 32, 12, 0.1)`) and crisp `1.5px-2px` solid dark outlines around primary CTAs (`#0B110D`).

---

## 7. Navigation

- **Height**: `97px` at `1440px` and `1024px`; `60.7px` at `768px`; `57px` at `390px`.
- **Positioning**: `position: relative` at top of hero (not sticky across the page in observed initial DOM), transparent over the hero green surface.
- **Desktop structure**: 3-zone bar: left 4-dot drawer trigger + 4 uppercase links (`HOME`, `ABOUT US`, `PROJECT`, `BLOG`) with an orange dot on the active item; center `ZUPPO` SVG wordmark; right `Let's Talk` split-icon CTA button.
- **Mobile (`390x844`)**: Collapses left links and right CTA into a 2-slot header (left `ZUPPO` wordmark, right 4-dot menu icon). Clicking opens a multi-column overlay/drawer grouping `Quick Links`, `Inner Pages`, and `Utility Pages` plus contact links.

---

## 8. Motion inventory

Loaded animation stack from script inspection: **GSAP 3.15.0** (`gsap.min.js`, `SplitText.min.js`, `ScrollTrigger.min.js`, `Observer.min.js`), **Lenis 1.1.14** (`lenis.min.js` with `lerp: 0.1`), and **Webflow IX2** (`webflow.7dbd3d3a...js`).

1. **Page preloader (`initZuppoLoader`)**: Full-screen overlay (`100% Hold that pop!`) with logo/background that animates out on load.
2. **Hero headline SplitText reveal**: Character/word opacity + vertical reveal (`SplitText` + `gsap`) staggered across the 4 lines; communicates kinetic entrance energy.
3. **Scroll-linked hero-to-cream arch transition**: Curved SVG/arch corners scale on scroll via `ScrollTrigger` to transition from hero green into cream canvas.
4. **Manifesto scroll-scrubbed text fill**: Words in `.split-text` transition from muted grey/low opacity to full ink `#03200C` as the user scrolls (`ScrollTrigger` scrub), pacing the reading cadence.
5. **Logo & statement marquees**: Continuous horizontal loops (`Trusted by 200+ brands` and `A LITTLE ODD A LOT OF THOUGHTS`) driven by CSS/GSAP.
6. **Accordion expand/collapse**: Services and FAQ rows toggle smoothly (`0.3s-0.6s` transitions) to reveal nested deliverables and offset answer cards.
7. **Smooth inertia scrolling**: `Lenis` (`lerp: 0.1`) gives scroll-linked reveals a damped, weighty feel.

---

## 9. Cursor and hover behavior

- **Cursor**: Standard pointer (no custom cursor DOM overlay).
- **Split-arrow button hover**: Two-compartment CTA (`Let's Talk` + `->|` arrow box) inside a solid dark border uses `0.3s` color/transform transitions where the text block and arrow block feel physically coupled.
- **Nav link hover**: `color 0.3s` with duplicated text layers (vertical text-roll/swap hover pattern visible in DOM `"HOME HOME"`).
- **Project cards**: Full-bleed imagery with centered client mark and bottom metadata row; scale/reveal on hover.

---

## 10. Mobile adaptation (`1440px` -> `390px`)

- **Total page height**: Condenses from `13,689px` (`1440px`) to `10,117px` (`390px`) with zero horizontal overflow (`scrollWidth === innerWidth` across all 4 tested viewports: `1440`, `1024`, `768`, `390`).
- **Hero**: Floating tilted pills (`UIUX DESGN`, `2D/3D DESIGN`), bottom-left tagline, and bottom-right mascot sticker are hidden/removed on `390px`; H1 shrinks from `125px` to `36px`; only eyebrow, headline, subtext, and "Meet the CEO" pill remain.
- **Grids**: 2-column project grid and 3-column blog grid collapse to single-column vertical stacks (`390_03_y2025.png`).
- **Pricing**: Dual-column "What's included / Add-ons" stacks vertically (`390_06_y4050.png`).
- **Footer**: Multi-column directory and newsletter split stack into single column (`390_13_y8775.png`).

---

## 11. Performance snapshot

- **Document status**: `200 OK`, `48` total network resources observed.
- **Initial reported transfer**: `~40.8 KB` cached/reported resource entries on script/link init plus external CDN assets (Google Fonts `woff2` files ~`347 KB` across Fira Sans Condensed, Urbanist, Merriweather; Webflow AVIF images ~`3-76 KB` each except `Loading Bg.avif` at `281 KB`; GSAP 3.15 + SplitText + ScrollTrigger + Observer + Lenis + jQuery 3.5.1 + Webflow runtime + Cloudflare Turnstile).
- **Image formats**: Modern `image/avif` for photos/textures and `image/svg+xml` for logos/dividers.
- **Font loading**: `webfont.js` + Google Fonts `<link>` (runtime network fetch, non-optimal vs build-time `next/font`).
- **Rough LCP**: `2,564ms - 3,012ms` (`IMG.loading-logo` / `IMG.navbar-logo` reported by `PerformanceObserver`), delayed by the blocking JS preloader screen.

---

## 12. What makes it feel premium

1. **Disciplined typographic contrast**: Condensed ExtraBold display headlines (`-0.03em` tracking) paired against crisp geometric body type (`16px / 24px`) create immediate editorial hierarchy without needing heavy drop shadows.
2. **Opacity-based headline emphasis**: Muting the trailing words of major headings (`MORE ZUPPO.`, `SEE WHY`, `MINDS`) creates depth and focal rhythm without mixing font families.
3. **Scroll-scrubbed reading momentum**: The manifesto statement fills in word-by-word on scroll while Lenis dampens scroll velocity, making the page feel physically responsive.
4. **Tactile two-part CTA framing**: Coupling the label compartment and icon compartment inside a crisp border gives interactive buttons a bespoke hardware-switch feel.
5. **High-craft AVIF/SVG asset discipline**: Crisp vector marks and lightweight AVIF photography keep visual surfaces sharp on high-DPI displays.

---

## 13. What not to inherit

1. **Blocking preloader (`Hold that pop!`)**: Delays real LCP past 3 seconds and hides hero content on first paint.
2. **Theme inversion mid-page**: Switching from dark green hero (`#204C39`) to warm cream (`#FAF4DF`) and back to dark green footer breaks Page Theme Lock.
3. **Multi-color block chaos & fake pricing/testimonials**: Using 5 unrelated card colors (`#FBDA26`, `#204C39`, `#482825`, `#0B110D`, `#E4572C`) plus fictional testimonials, fake stats (`200+ brands`), and placeholder copy ("UIUX DESGN" typo!) hurts credibility.
4. **Oversized `97px` navbar & cluttered hero stickers**: Floating rotated pills, cartoon mascot stickers, and no primary conversion CTA in the hero weaken conversion focus.
5. **Decorative orange dots on every eyebrow & duplicated section headers**: Every section uses `dot + UPPERCASE EYEBROW` above a centered H2, creating repetitive template rhythm, and hero SplitText animation left mobile/desktop mid-fade on initial paint (`1440_00_top.png` / `390_00_top.png`).

---

## PATTERN MAP

| Observed pattern (Zuppo) | Our original reinterpretation | Why it fits Kesavaraja |
|---|---|---|
| Two-part framed CTA button (`Let's Talk` + arrow compartment) | Double-bezel pill/soft-radius CTA (`Start a project`) with crisp `1px` inner hairline and directional cursor-aware arrow slide in our single accent color | Gives small-business buyers a tactile, premium conversion cue without copying Zuppo's exact notched shape or orange/cream colors |
| Condensed sans display + clean geometric sans body with opacity-contrast emphasis | Cool-mineral editorial sans display (`Space Grotesk` or `Plus Jakarta Sans` / `Bricolage Grotesque` / `Geist`, locked in Phase 2) paired with `Geist` + `Geist Mono`, emphasizing key phrase via reduced ink opacity on the same family | Matches Zuppo's bold typographic confidence while replacing condensed agency posters with crisp engineering clarity |
| SplitText hero reveal + scroll-triggered momentum | Clean, non-blocking `< 1.2s` masked line reveal for a left-aligned 2-line `<h1>` in the hero (`min-h-[100dvh]`, CTAs visible immediately at 1440 and 390, zero preloader) | Ensures instant first-impression clarity for recruiters and business owners while keeping kinetic polish |
| Stacked color-block service accordions with pricing/checklists | Horizontal-expanding service slices on desktop (`Websites`, `Automations`, `Apps`) that expand smoothly on hover/tap with subtle tonal elevation (one locked theme, zero multi-color chaos) + Welito studio note | Communicates Kesavaraja's and Welito's three core offerings in one scannable interactive band without fake pricing |
| 2x2 uniform project grid with overlaid client logos | Canonical GSAP pinned sticky-stack / editorial showcase (`start: "top top"`, `pin: true`) for Selected Work (`PPR Fruits & Vegetables`, Grocery Store, `75 Club`, `Telex`, `API Rate Limiter`), placing real Playwright screenshots cleanly beside/above metadata with zero pills overlaid on images | Client projects sit first for buyers, while recruiters verify stack, live URLs, and 294 tests / 95+ Lighthouse in under 60 seconds |
| Brand logo marquee (`Trusted by 200+ brands`) | Single tech-stack marquee directly under the hero using real Simple Icons / devicon SVG marks (Next.js, React, TypeScript, FastAPI, Spring Boot, PostgreSQL, Redis, Docker, etc.) with zero text labels underneath and static grid fallback on `prefers-reduced-motion` | Proves real full-stack breadth honestly without inventing client logos |
| Multi-page footer + newsletter + giant wordmark + phone number | Compact single-band contact split (validated `zod` + Resend form + plain Tiruchirappalli availability & GitHub/LinkedIn/email links) above a minimal single-row footer | Focuses every visitor on one action (`Start a project`) with zero clutter or fictional metadata |
