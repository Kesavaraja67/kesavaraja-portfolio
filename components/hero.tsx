"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";
import { ActionButton } from "@/components/ui/action-button";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

// Keep hero preview strictly locked to the top 3 showcase projects: Telex, 75 Club, PPR.
const heroShowcase = projects.slice(0, 3);

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const activeProject = heroShowcase[activeIdx] ?? heroShowcase[0];

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: +(-y * 7).toFixed(2),
      ry: +(x * 8).toFixed(2),
    });
  };

  const handlePointerLeave = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const tiltStyle: React.CSSProperties | undefined =
    reducedMotion || (tilt.rx === 0 && tilt.ry === 0)
      ? undefined
      : {
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        };

  return (
    <section className="surface-lines relative flex min-h-[100dvh] items-center pt-24 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="hero-scroll-copy lg:col-span-7">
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

        <div className="hero-card-in hero-scroll-card lg:col-span-5">
          {activeProject && (
            <div
              ref={cardRef}
              style={tiltStyle}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="group rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-[8px_8px_0_var(--hero-mat)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
            >
              <div
                key={activeProject.slug}
                className="hero-preview-swap relative overflow-hidden rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface-tint)]"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={activeProject.desktopImage}
                    alt={activeProject.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="hero-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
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
                    className="group/live inline-flex min-h-[38px] items-center gap-1 rounded-[8px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Visit live</span>
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                      className="cta-ease group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                    />
                  </Link>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Preview live projects"
                className="relative mt-2 grid grid-cols-3 rounded-[10px] bg-[var(--bg)] p-1"
              >
                <span
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(${activeIdx * 100}%, 0, 0)`,
                  }}
                  className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-[8px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface-tint)] transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
                {heroShowcase.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIdx(idx)}
                      className={`relative z-10 min-h-[38px] truncate rounded-[8px] px-2 text-xs font-semibold cta-ease focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        selected
                          ? "text-[var(--ink)]"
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
