import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)] p-1.5">
            <div className="overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait of Kesavaraja M"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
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
