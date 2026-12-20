import Link from "next/link";
import { siteConfig } from "@/content/site";

interface FooterProps {
  resumeHref: string;
  resumeDownload?: boolean;
}

export function Footer({ resumeHref, resumeDownload = false }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t-[1.5px] border-[var(--border-strong)] bg-[var(--band-footer)] pt-10 text-[var(--band-footer-ink)]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--band-footer-ink)] bg-[var(--band-footer)] font-mono text-xs font-semibold text-[var(--band-footer-ink)]"
          >
            {siteConfig.monogram}
          </span>
          <span className="text-sm font-semibold text-[var(--band-footer-ink)]">
            {siteConfig.name}
          </span>
          <span className="text-sm text-[var(--band-footer-muted)]">{year}</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--band-footer-muted)] cta-ease hover:text-[var(--band-footer-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--band-footer-muted)] cta-ease hover:text-[var(--band-footer-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--band-footer-muted)] cta-ease hover:text-[var(--band-footer-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            LinkedIn
          </a>
          <Link
            href={resumeHref}
            download={resumeDownload ? true : undefined}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--band-footer-muted)] cta-ease hover:text-[var(--band-footer-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {siteConfig.resumeLabel}
          </Link>
        </nav>
      </div>

      {/* Architectural oversized closing wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto mt-8 max-w-[1400px] select-none px-2 pt-2 sm:px-6 lg:px-10"
      >
        <p className="footer-wordmark-rise font-display text-center text-[clamp(4.5rem,17.5vw,16.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.04em] text-[var(--band-footer-watermark)]">
          KESAVARAJA<span className="text-[var(--accent)]">.</span>
        </p>
      </div>
    </footer>
  );
}
