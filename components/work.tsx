"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

export function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !stackRef.current) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const timer = window.setTimeout(async () => {
      if (!stackRef.current) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !stackRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        mm.add("(min-width: 1024px)", () => {
          const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
          cards.forEach((card, i) => {
            if (i === cards.length - 1) return;
            ScrollTrigger.create({
              trigger: card,
              start: "top top",
              endTrigger: cards[cards.length - 1],
              end: "top top",
              pin: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
            gsap.to(card, {
              scale: 0.93,
              y: -14,
              rotate: i % 2 === 0 ? -0.8 : 0.8,
              ease: "none",
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            });
            const veil = card.querySelector<HTMLElement>("[data-stack-veil]");
            if (veil) {
              gsap.to(veil, {
                opacity: 0.14,
                ease: "none",
                scrollTrigger: {
                  trigger: cards[i + 1],
                  start: "top bottom",
                  end: "top top",
                  scrub: true,
                },
              });
            }
          });
        });
      }, stackRef);

      cleanup = () => {
        mm.revert();
        ctx.revert();
      };
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, [reducedMotion]);

  return (
    <section
      id="work"
      className="border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-[var(--ink)]">
              Selected work
            </h2>
            <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[var(--muted)]">
              Full-stack products, AI developer tooling, and a live client storefront built end to
              end.
            </p>
          </div>

          <a
            href={siteConfig.moreOnGithub.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-fit items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
          >
            <span>{siteConfig.moreOnGithub.label}</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>

        <div ref={stackRef} className="relative space-y-8 lg:space-y-0">
          {projects.map((project, index) => {
            const isTinted = index % 2 === 1;
            return (
              <div
                key={project.slug}
                id={`project-${project.slug}`}
                style={{ zIndex: index + 1 }}
                className="stack-card relative lg:flex lg:min-h-[88dvh] lg:items-center lg:py-8"
              >
                <article
                  className={`group relative grid w-full grid-cols-1 items-center gap-8 overflow-hidden rounded-[16px] border-[1.5px] border-[var(--border-strong)] p-5 shadow-[8px_8px_0_var(--plate-shadow)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 ${
                    isTinted ? "bg-[var(--work-b)]" : "bg-[var(--work-a)]"
                  }`}
                >
                  <div
                    data-stack-veil
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-[var(--ink)] opacity-0"
                  />
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <p
                        className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                          isTinted ? "text-[var(--work-b-accent)]" : "text-[var(--accent)]"
                        }`}
                      >
                        {project.kind}
                      </p>
                      <h3 className="font-display mt-2 text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--muted)]">
                        {project.blurb}
                      </p>
                      <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                        {project.stack.slice(0, 4).join(" / ")}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      {project.hasCaseStudy && (
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--ink)] px-4 text-sm font-semibold text-[var(--bg)] cta-ease hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                        >
                          Case study
                        </Link>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                        >
                          <span>Live</span>
                          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border-[1.5px] border-[var(--border)] bg-transparent px-4 text-sm font-semibold text-[var(--muted)] cta-ease hover:border-[var(--border-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[12px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] lg:col-span-7">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.desktopImage}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 56vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                      />
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <p className="mt-10 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">
          {siteConfig.moreOnGithub.note}
        </p>
      </div>
    </section>
  );
}
