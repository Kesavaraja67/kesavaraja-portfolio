# Items Requiring Kesavaraja's Confirmation or Supply

Only facts directly verified in `content-source/SKILLS.md`, section 6 of the prompt, or verified public repositories/live deployments appear on the site. Everything below cannot be invented and requires your input:

1. **Portrait photo (`public/images/portrait.webp` or `.jpg`):** Needed for the About section portrait slot (currently built as a clean empty slot component).
2. **Resume PDF (`public/resume.pdf`):** Needed so the `Resume` link in the navigation and footer downloads your actual one-page PDF.
3. **Welito details:**
   - Welito website URL (if live; currently omitted with no link).
   - Welito logo file (if you want it shown and want us to include it; per instructions, we will not design one unless asked).
   - Classmate's name (only if you want your co-builder named on the site).
   - Any confirmed Welito services nuances beyond websites, automations, and apps.
4. **Grocery store client project (Pandian Store):**
   - Verified from `https://github.com/Kesavaraja67/grocerry-store` and live site `https://pandianstore.vercel.app`.
   - Confirm whether you want any client quotes or extra store background added later.
5. **PPR Fruits & Vegetables:**
   - GitHub repo verified: `https://github.com/Kesavaraja67/ppr` and live site verified: `https://www.pprfruitsandvegetables.shop`.
   - Client relationship kept strictly generic ("client freelance project for a local store").
6. **Existing portfolio domain (`kesavaraja.vercel.app`):**
   - Confirmed by Kesavaraja: deploy to a **new Vercel project / new domain** (leave `kesavaraja.vercel.app` untouched).
7. **Real client quotes / testimonials:**
   - `SHOW_TESTIMONIALS` is `false`. Supply any real, permitted client quote (with attribution permission) if you want to enable testimonials later.
8. **Contact form email backend:**
   - Confirm your Resend API key and verified sender/recipient email (`CONTACT_TO_EMAIL=krkesavaraja67@gmail.com`) when deploying to Vercel.
9. **API Rate Limiter live URLs:**
   - During Phase 4 verification, `https://ratelimiterui.pages.dev` failed DNS resolution (`ERR_NAME_NOT_RESOLVED`) and `/health` on Railway returned `404`. Currently linking directly to the verified GitHub repos (`Kesavaraja67/ratelimiter` and `Kesavaraja67/ratelimiterui`) unless you confirm active live URLs.
