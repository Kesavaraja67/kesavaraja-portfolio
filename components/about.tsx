import Image from "next/image";
import { siteConfig } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-10">
        <div className="lg:col-span-5">
          <div className="rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface-tint)] p-2 shadow-[0_18px_48px_var(--shadow-tint)]">
            <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait of Kesavaraja M"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="scale-[1.08] object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display max-w-2xl text-[clamp(2.5rem,4.6vw,4.15rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.025em] text-[var(--ink)]">
            {siteConfig.about.heading}
          </h2>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {siteConfig.about.bio}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t-[1.5px] border-[var(--border-strong)] pt-8 sm:grid-cols-3">
            {siteConfig.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
