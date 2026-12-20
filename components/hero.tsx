"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";
import { ActionButton } from "@/components/ui/action-button";

const heroShowcase = projects.filter((item) => item.liveUrl);

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = heroShowcase[activeIdx] ?? heroShowcase[0];

  return (
    <section className="surface-lines relative flex min-h-[100dvh] items-center pt-24 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-7">
          <h1 className="font-display max-w-none text-[clamp(1.95rem,4.35vw,4.35rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-[var(--ink)]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-1 block">{siteConfig.hero.headlineLine1}</span>
            </span>
            <span className="block overflow-hidden pb-1 text-[var(--muted)]">
              <span className="hero-line-2 block">{siteConfig.hero.headlineLine2}</span>
            </span>
          </h1>

          <p className="hero-fade-sub mt-5 max-w-[46ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {siteConfig.hero.subtext}
          </p>

          <div className="hero-fade-cta mt-7 flex flex-wrap items-center gap-3.5">
            <ActionButton href="/#contact" label={siteConfig.ctaPrimary} />
            <ActionButton href="/#work" label={siteConfig.ctaSecondary} variant="secondary" />
          </div>
        </div>

        <div className="lg:col-span-5">
          {activeProject && (
            <div className="rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-[0_18px_48px_var(--shadow-tint)]">
              <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)]">
                <div className="relative aspect-[16/10] w-full">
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

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1">
                <div className="min-w-0">
                  <p className="font-display truncate text-xl font-extrabold uppercase tracking-tight text-[var(--ink)]">
                    {activeProject.title}
                  </p>
                  <p className="font-mono text-xs text-[var(--accent)]">{activeProject.kind}</p>
                </div>
                {activeProject.liveUrl && (
                  <Link
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-[8px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Visit live</span>
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Preview live projects"
                className="mt-2 grid grid-cols-3 gap-1.5 px-1 pb-1"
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
                      className={`min-h-[38px] truncate rounded-[8px] px-2 text-xs font-semibold cta-ease focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        selected
                          ? "border-[1.5px] border-[var(--border-strong)] bg-[var(--surface-tint)] text-[var(--ink)]"
                          : "border border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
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
