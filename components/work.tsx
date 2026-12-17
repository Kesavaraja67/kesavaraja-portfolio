"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !pinTargetRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: pinTargetRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        const cards = gsap.utils.toArray<HTMLElement>(".work-card");
        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 45%",
            end: "bottom 45%",
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          });

          const frame = card.querySelector<HTMLElement>(".work-image-frame");
          if (frame) {
            gsap.fromTo(
              frame,
              { scale: 0.96 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 85%",
                  end: "top 30%",
                  scrub: true,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-4">
          <div ref={pinTargetRef} className="pt-4 lg:pt-20">
            <h2 className="text-[clamp(1.875rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
              Selected work
            </h2>
            <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-[var(--muted)]">
              Client stores shipped for real businesses first, followed by full-stack and backend
              systems.
            </p>

            <ol className="mt-8 hidden space-y-2 lg:block">
              {projects.map((project, index) => {
                const isActive = activeIndex === index;
                return (
                  <li key={project.slug}>
                    <a
                      href={`#project-${project.slug}`}
                      className={`inline-flex min-h-[40px] items-center gap-3 text-sm font-medium cta-ease focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        isActive
                          ? "text-[var(--ink)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs ${
                          isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span>{project.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="space-y-12 lg:col-span-8 lg:space-y-16">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="work-card scroll-mt-24 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
            >
              <div className="work-image-frame overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface-tint)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.desktopImage}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 60vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-[56ch]">
                  <p className="font-mono text-xs font-medium text-[var(--accent)]">
                    {project.kind}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                    {project.blurb}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                    {project.stack.slice(0, 4).join(" / ")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                  {project.hasCaseStudy && (
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface-tint)] px-3.5 text-sm font-medium text-[var(--ink)] cta-ease hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                    >
                      Case study
                    </Link>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--ink)] cta-ease hover:border-[var(--border-strong)] hover:bg-[var(--surface-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                    >
                      <span>Live</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--muted)] cta-ease hover:border-[var(--border-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}

          <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--muted)]">{siteConfig.moreOnGithub.note}</p>
            <a
              href={siteConfig.moreOnGithub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
            >
              <span>{siteConfig.moreOnGithub.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
