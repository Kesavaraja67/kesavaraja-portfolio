"use client";

import { useState } from "react";
import { ArrowRight, Plus, Minus } from "@phosphor-icons/react";
import { servicesContent } from "@/content/services";
import { Reveal } from "@/components/motion/reveal";

export function Services() {
  const [activeId, setActiveId] = useState<string>(servicesContent.items[0]?.id ?? "websites");

  return (
    <section
      id="services"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="max-w-xl text-[clamp(1.875rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
            {servicesContent.heading}
          </h2>
        </Reveal>

        {/* Desktop horizontal accordion slices */}
        <div className="mt-10 hidden lg:flex lg:min-h-[340px] lg:gap-3">
          {servicesContent.items.map((service, idx) => {
            const active = activeId === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className={`relative flex flex-col justify-between rounded-[10px] border p-6 transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "flex-[2.2] border-[var(--accent)] bg-[var(--surface-tint)]"
                    : "flex-1 border-[var(--border)] bg-[var(--bg)]"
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
                    <span className="block font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                    <span className="mt-2 block text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {service.title}
                    </span>
                  </button>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                  >
                    {active ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </div>

                <div
                  className={`mt-6 transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-80"
                  }`}
                >
                  <p className="max-w-[44ch] text-base leading-relaxed text-[var(--muted)]">
                    {service.summary}
                  </p>

                  {active && (
                    <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                      {service.deliverables.map((line) => (
                        <li key={line} className="text-sm text-[var(--ink)]">
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-4 font-mono text-xs text-[var(--muted)]">{service.stackNote}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / tablet tap-to-expand vertical stack */}
        <div className="mt-8 space-y-3 lg:hidden">
          {servicesContent.items.map((service, idx) => {
            const active = activeId === service.id;
            return (
              <div
                key={service.id}
                className={`rounded-[10px] border p-4 cta-ease ${
                  active
                    ? "border-[var(--accent)] bg-[var(--surface-tint)]"
                    : "border-[var(--border)] bg-[var(--bg)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setActiveId(service.id)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                    <span className="text-xl font-bold text-[var(--ink)]">{service.title}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                  >
                    {active ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                {active && (
                  <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
                    <p className="text-base leading-relaxed text-[var(--muted)]">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((line) => (
                        <li key={line} className="text-sm text-[var(--ink)]">
                          {line}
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
            className="flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--ink)]"
          >
            {servicesContent.processVerbs.map((verb, idx) => (
              <span key={verb} className="inline-flex items-center gap-2">
                <span>{verb}</span>
                {idx < servicesContent.processVerbs.length - 1 && (
                  <ArrowRight size={14} className="text-[var(--muted)]" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
