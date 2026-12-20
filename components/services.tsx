"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "@phosphor-icons/react";
import { servicesContent } from "@/content/services";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

const SLICE_BG_VARS = [
  "bg-[var(--slice-1)]",
  "bg-[var(--slice-2)]",
  "bg-[var(--slice-3)]",
] as const;

export function Services() {
  const [activeId, setActiveId] = useState<string>(servicesContent.items[0]?.id ?? "websites");

  return (
    <section
      id="services"
      className="border-b-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="font-display max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-[var(--ink)]">
            {servicesContent.heading}
          </h2>
        </Reveal>

        {/* Desktop horizontal accordion slices */}
        <Reveal delay={0.06} className="mt-10 hidden lg:flex lg:min-h-[390px] lg:gap-3.5">
          {servicesContent.items.map((service, idx) => {
            const active = activeId === service.id;
            const bgVar = SLICE_BG_VARS[idx % SLICE_BG_VARS.length] ?? SLICE_BG_VARS[0];
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className={`surface-lines relative flex flex-col justify-between rounded-[16px] border-[1.5px] p-7 transition-[flex-grow,transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${bgVar} ${
                  active
                    ? "flex-[2.4] border-[var(--border-strong)] shadow-[7px_7px_0_var(--plate-shadow)]"
                    : "flex-1 border-[var(--border-strong)] hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span className="font-display block text-4xl font-extrabold uppercase tracking-[-0.02em] text-[var(--ink)]">
                      {service.title}
                    </span>
                  </button>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "rotate-180 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    {active ? <Minus size={15} weight="bold" /> : <Plus size={15} weight="bold" />}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="max-w-[44ch] text-base leading-relaxed text-[var(--ink)] opacity-85">
                    {service.summary}
                  </p>

                  {active && (
                    <div
                      key={`${service.id}-active`}
                      className="slice-content-in mt-5 space-y-4 border-t-[1.5px] border-[var(--border-strong)]/25 pt-4"
                    >
                      <ul className="space-y-2">
                        {service.deliverables.map((line, lineIdx) => (
                          <li
                            key={line}
                            style={{ animationDelay: `${lineIdx * 65}ms` }}
                            className="deliverable-in text-sm font-medium text-[var(--ink)]"
                          >
                            + {line}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4 pt-1">
                        <p className="font-mono text-xs text-[var(--muted)]">{service.stackNote}</p>
                        <Link
                          href="/#contact"
                          className="group inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
                        >
                          <span>{siteConfig.ctaPrimary}</span>
                          <ArrowUpRight
                            size={15}
                            weight="bold"
                            aria-hidden="true"
                            className="cta-ease group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  )}

                  {!active && (
                    <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                      {service.stackNote}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Mobile / tablet tap-to-expand vertical stack */}
        <div className="mt-8 space-y-3 lg:hidden">
          {servicesContent.items.map((service, idx) => {
            const active = activeId === service.id;
            const bgVar = SLICE_BG_VARS[idx % SLICE_BG_VARS.length] ?? SLICE_BG_VARS[0];
            return (
              <div
                key={service.id}
                className={`surface-lines rounded-[16px] border-[1.5px] p-5 cta-ease ${bgVar} ${
                  active
                    ? "border-[var(--border-strong)] shadow-[5px_5px_0_var(--plate-shadow)]"
                    : "border-[var(--border-strong)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setActiveId(service.id)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--ink)]">
                    {service.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "rotate-180 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    {active ? <Minus size={15} weight="bold" /> : <Plus size={15} weight="bold" />}
                  </span>
                </button>

                {active && (
                  <div className="slice-content-in mt-4 space-y-3 border-t-[1.5px] border-[var(--border-strong)]/25 pt-4">
                    <p className="text-base leading-relaxed text-[var(--ink)] opacity-85">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((line, lineIdx) => (
                        <li
                          key={line}
                          style={{ animationDelay: `${lineIdx * 60}ms` }}
                          className="deliverable-in text-sm font-medium text-[var(--ink)]"
                        >
                          + {line}
                        </li>
                      ))}
                    </ul>
                    <p className="font-mono text-xs text-[var(--muted)]">{service.stackNote}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Reveal
          delay={0.08}
          className="mt-10 flex flex-col gap-6 border-t-[1.5px] border-[var(--border)] pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="max-w-[54ch] text-base leading-relaxed text-[var(--muted)]">
            {servicesContent.welitoNote}
          </p>

          <div
            aria-label="Working sequence"
            className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-[var(--ink)]"
          >
            {servicesContent.processVerbs.map((verb, idx) => (
              <span key={verb} className="inline-flex items-center gap-2.5">
                <span>{verb}</span>
                {idx < servicesContent.processVerbs.length - 1 && (
                  <ArrowRight size={14} className="text-[var(--accent)]" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
