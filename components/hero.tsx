"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";
import { ActionButton } from "@/components/ui/action-button";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

const heroShowcase = projects.slice(0, 4);

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeProject = heroShowcase[activeIdx] ?? heroShowcase[0];

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100dvh] items-center pt-24 pb-12 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-7">
          <h1 className="hero-stagger max-w-3xl text-[clamp(1.85rem,4.1vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--ink)]">
            <span className="block">{siteConfig.hero.headlineLine1}</span>
            <span className="block text-[var(--muted)]">{siteConfig.hero.headlineLine2}</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-[48ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {siteConfig.hero.subtext}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <ActionButton href="/#contact" label={siteConfig.ctaPrimary} />
            <ActionButton href="/#work" label={siteConfig.ctaSecondary} variant="secondary" />
          </div>
        </div>

        <div className="lg:col-span-5">
          {activeProject && (
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)] p-1.5 shadow-[0_14px_40px_var(--shadow-tint)]">
              <div className="overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]">
                <div className="relative aspect-[16/10] w-full bg-[var(--surface-tint)]">
                  <Image
                    src={activeProject.desktopImage}
                    alt={activeProject.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-2 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--ink)]">
                    {activeProject.title}
                  </p>
                  <p className="text-xs text-[var(--muted)]">{activeProject.kind}</p>
                </div>
                {activeProject.liveUrl && (
                  <Link
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink)] cta-ease hover:border-[var(--border-strong)] hover:bg-[var(--bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    Visit live
                  </Link>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Preview live projects"
                className="mt-1 grid grid-cols-4 gap-1 px-1 pb-1"
              >
                {heroShowcase.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIdx(idx)}
                      className={`min-h-[36px] truncate rounded-[6px] px-2 text-xs font-medium cta-ease focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        selected
                          ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs ring-1 ring-[var(--border-strong)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {item.title.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
