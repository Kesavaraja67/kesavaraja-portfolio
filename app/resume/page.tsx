import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Academic, project, and open-source summary for Kesavaraja M.",
};

export default function ResumePage() {
  const hasResumePdf = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  return (
    <main
      id="main-content"
      className="min-h-[100dvh] w-full max-w-full overflow-x-hidden pt-24 pb-20"
    >
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-base text-[var(--muted)]">{siteConfig.role}</p>

        <div className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6">
          {hasResumePdf ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-base text-[var(--ink)]">One-page PDF resume is available.</p>
              <a
                href="/resume.pdf"
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                <span>Download resume.pdf</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-base font-medium text-[var(--ink)]">PDF resume upload pending.</p>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                A formatted one-page PDF file has not been added to public/resume.pdf yet. You can
                request the latest copy directly at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-[var(--accent)] underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          )}
        </div>

        <dl className="mt-10 space-y-6 border-t border-[var(--border)] pt-8">
          {siteConfig.about.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-xs font-medium text-[var(--accent)]">{fact.label}</dt>
              <dd className="mt-1 text-base text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
