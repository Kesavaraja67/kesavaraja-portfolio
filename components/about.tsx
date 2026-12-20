import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  return (
    <section
      id="about"
      className="surface-lines border-b-[1.5px] border-[var(--border-strong)] bg-[var(--band-about)] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="group rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-[8px_8px_0_var(--portrait-mat)] cta-ease hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[11px_11px_0_var(--portrait-mat)]">
            <div className="overflow-hidden rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)]">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait of Kesavaraja M"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="scale-[1.08] object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.12] motion-reduce:group-hover:scale-[1.08]"
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <h2 className="font-display max-w-2xl text-[clamp(2.5rem,4.6vw,4.15rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.025em] text-[var(--ink)]">
            {siteConfig.about.heading}
          </h2>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {siteConfig.about.bio}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t-[1.5px] border-[var(--border-strong)] pt-8 sm:grid-cols-3">
            {siteConfig.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
