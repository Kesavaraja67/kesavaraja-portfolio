import { UserFocus } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
        <Reveal className="lg:col-span-5">
          {/* Portrait slot awaiting Kesavaraja's real portrait image (work/CONFIRM.md) */}
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)] p-1.5">
            <div
              role="img"
              aria-label="Portrait slot for Kesavaraja M, pending photo upload"
              className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[6px] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 text-center"
            >
              <UserFocus
                size={40}
                weight="light"
                className="text-[var(--muted)]"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm font-medium text-[var(--ink)]">{siteConfig.name}</p>
              <p className="mt-1 max-w-[26ch] text-xs leading-relaxed text-[var(--muted)]">
                Portrait photo slot ready. Add portrait image at public/images/portrait.webp.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <h2 className="max-w-xl text-[clamp(1.875rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
            {siteConfig.about.heading}
          </h2>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {siteConfig.about.bio}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
            {siteConfig.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs font-medium text-[var(--accent)]">{fact.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
