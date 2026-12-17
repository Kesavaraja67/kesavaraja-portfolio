import Link from "next/link";
import { siteConfig } from "@/content/site";

interface FooterProps {
  resumeHref: string;
  resumeDownload?: boolean;
}

export function Footer({ resumeHref, resumeDownload = false }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] font-semibold text-[var(--ink)]"
          >
            {siteConfig.monogram}
          </span>
          <span className="text-sm font-semibold text-[var(--ink)]">{siteConfig.name}</span>
          <span className="text-sm text-[var(--muted)]">{year}</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            LinkedIn
          </a>
          <Link
            href={resumeHref}
            download={resumeDownload ? true : undefined}
            className="inline-flex min-h-[44px] items-center text-sm text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {siteConfig.resumeLabel}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
