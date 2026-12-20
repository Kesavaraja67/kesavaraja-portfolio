"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Z_INDEX } from "@/lib/constants";
import { ActionButton } from "@/components/ui/action-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface NavProps {
  resumeHref: string;
  resumeDownload?: boolean;
}

export function Nav({ resumeHref, resumeDownload = false }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";

      const overlay = overlayRef.current;
      if (overlay) {
        const focusables = overlay.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        focusables[0]?.focus();
      }
    } else {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleButtonRef.current?.focus();
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key === "Tab" && overlayRef.current) {
        const focusables = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        style={{ zIndex: Z_INDEX.header }}
        className="fixed inset-x-0 top-0 h-[72px] border-b-[1.5px] border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md"
      >
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-2 items-center gap-4 px-4 sm:px-6 lg:grid-cols-3 lg:px-10">
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative inline-flex h-10 items-center overflow-hidden text-sm font-semibold tracking-wide text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
              >
                <span className="inline-flex h-5 flex-col overflow-hidden">
                  <span className="block h-5 leading-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 motion-reduce:group-hover:translate-y-0">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-5 leading-5 text-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 motion-reduce:hidden"
                  >
                    {item.label}
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center lg:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[10px] text-base font-bold text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-semibold tracking-tighter text-[var(--ink)]"
              >
                {siteConfig.monogram}
              </span>
              <span className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em]">
                {siteConfig.name}
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center justify-end gap-3">
            <Link
              href={resumeHref}
              download={resumeDownload ? true : undefined}
              className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap"
            >
              {siteConfig.resumeLabel}
            </Link>
            <ThemeToggle />
            <ActionButton href="/#contact" label={siteConfig.ctaPrimary} />
          </div>

          <div className="flex items-center justify-end gap-2 lg:hidden">
            <ThemeToggle />
            <button
              ref={toggleButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] cta-ease focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-[-1.5px] h-[2px] bg-[var(--accent)]"
        />
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          style={{ zIndex: Z_INDEX.mobileMenu }}
          className="surface-lines fixed inset-0 flex flex-col justify-between bg-[var(--bg)] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[var(--ink)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-semibold">
                {siteConfig.monogram}
              </span>
              <span className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em]">
                {siteConfig.name}
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span aria-hidden="true" className="absolute h-[1.5px] w-5 rotate-45 bg-current" />
              <span aria-hidden="true" className="absolute h-[1.5px] w-5 -rotate-45 bg-current" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-col gap-2 py-8">
            {siteConfig.navLinks.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                style={{ transitionDelay: `${idx * 45}ms` }}
                className="font-display inline-flex min-h-[54px] items-center text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--ink)] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={resumeHref}
              download={resumeDownload ? true : undefined}
              onClick={closeMenu}
              className="font-display inline-flex min-h-[48px] items-center text-3xl font-bold uppercase tracking-[-0.02em] text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {siteConfig.resumeLabel}
            </Link>
          </nav>

          <div className="flex flex-col gap-4 border-t-[1.5px] border-[var(--border)] pt-6">
            <ActionButton
              href="/#contact"
              label={siteConfig.ctaPrimary}
              onClick={closeMenu}
              className="w-fit"
            />
            <p className="text-sm text-[var(--muted)]">{siteConfig.email}</p>
          </div>
        </div>
      )}
    </>
  );
}
