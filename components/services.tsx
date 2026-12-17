"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "@phosphor-icons/react";
import { servicesContent } from "@/content/services";
import { siteConfig } from "@/content/site";

export function Services() {
  const [activeId, setActiveId] = useState<string>(servicesContent.items[0]?.id ?? "websites");

  return (
    <section
      id="services"
      className="border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <h2 className="font-display max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-[var(--ink)]">
          {servicesContent.heading}
        </h2>

        {/* Desktop horizontal accordion slices */}
        <div className="mt-10 hidden lg:flex lg:min-h-[380px] lg:gap-3">
          {servicesContent.items.map((service) => {
            const active = activeId === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className={`surface-lines relative flex flex-col justify-between rounded-[16px] border-[1.5px] p-7 transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "flex-[2.4] border-[var(--accent)] bg-[var(--surface-tint)]"
                    : "flex-1 border-[var(--border-strong)] bg-[var(--bg)]"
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
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    {active ? <Minus size={15} weight="bold" /> : <Plus size={15} weight="bold" />}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="max-w-[44ch] text-base leading-relaxed text-[var(--muted)]">
                    {service.summary}
                  </p>

                  {active && (
                    <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4">
                      <ul className="space-y-2">
                        {service.deliverables.map((line) => (
                          <li key={line} className="text-sm font-medium text-[var(--ink)]">
                            + {line}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4 pt-1">
                        <p className="font-mono text-xs text-[var(--muted)]">{service.stackNote}</p>
                        <Link
                          href="/#contact"
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
                        >
                          <span>{siteConfig.ctaPrimary}</span>
                          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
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
        </div>

        {/* Mobile / tablet tap-to-expand vertical stack */}
        <div className="mt-8 space-y-3 lg:hidden">
          {servicesContent.items.map((service) => {
            const active = activeId === service.id;
            return (
              <div
                key={service.id}
                className={`surface-lines rounded-[16px] border-[1.5px] p-5 cta-ease ${
                  active
                    ? "border-[var(--accent)] bg-[var(--surface-tint)]"
                    : "border-[var(--border-strong)] bg-[var(--bg)]"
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
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    {active ? <Minus size={15} weight="bold" /> : <Plus size={15} weight="bold" />}
                  </span>
                </button>

                {active && (
                  <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-4">
                    <p className="text-base leading-relaxed text-[var(--muted)]">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((line) => (
                        <li key={line} className="text-sm font-medium text-[var(--ink)]">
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

        <div className="mt-10 flex flex-col gap-6 border-t border-[var(--border)] pt-8 md:flex-row md:items-center md:justify-between">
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
        </div>
      </div>
    </section>
  );
}
