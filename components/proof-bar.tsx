"use client";

import { useEffect, useRef } from "react";
import { STACK_LOGOS } from "@/content/tech-logos";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

const MANIFESTO_WORDS =
  "I TURN BUSINESS NEEDS AND COMPLEX SYSTEMS INTO FAST WEBSITES, AUTOMATIONS AND APPS THAT SHIP.".split(
    " "
  );

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate ? "true" : undefined}
      className={`flex items-center gap-12 pr-12 sm:gap-16 sm:pr-16 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {STACK_LOGOS.map((item) => (
        <div
          key={`${duplicate ? "dup" : "main"}-${item.name}`}
          title={item.name}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--marquee-ink)] cta-ease hover:text-white"
        >
          <svg
            role={duplicate ? undefined : "img"}
            aria-label={duplicate ? undefined : item.name}
            viewBox="0 0 24 24"
            className="h-7 w-7 fill-current"
          >
            <path d={item.path} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function ProofBar() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !statementRef.current) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const timer = window.setTimeout(async () => {
      if (!statementRef.current) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !statementRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: true,
            },
          }
        );
      }, statementRef);

      revert = () => ctx.revert();
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      revert?.();
    };
  }, [reducedMotion]);

  return (
    <section
      aria-label="Core technology stack and positioning"
      className="bg-[var(--band-primary)]"
    >
      <div className="overflow-hidden border-y-[1.5px] border-[var(--border-strong)] bg-[var(--marquee-bg)] py-5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="marquee-track items-center gap-y-4">
            <LogoRow />
            <LogoRow duplicate />
          </div>
        </div>
      </div>

      <div className="surface-lines border-b-[1.5px] border-[var(--border-strong)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
          <p
            ref={statementRef}
            className="font-display text-center text-[clamp(2rem,4.3vw,3.95rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-[var(--band-primary-ink)]"
          >
            {MANIFESTO_WORDS.map((word, index) => (
              <span key={`${word}-${index}`} className="manifesto-word inline-block mr-[0.26em]">
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
