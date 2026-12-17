import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { caseStudyProjects, getNextProject, getProjectBySlug } from "@/content/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.blurb,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <main
      id="main-content"
      className="min-h-[100dvh] w-full max-w-full overflow-x-hidden pt-24 pb-20 lg:pt-28 lg:pb-28"
    >
      <article className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <Link
          href="/#work"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--muted)] cta-ease hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to selected work</span>
        </Link>

        <header className="mt-8 border-b border-[var(--border)] pb-8">
          <p className="font-mono text-xs font-medium text-[var(--accent)]">{project.kind}</p>
          <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[var(--muted)]">
            {project.caseStudy.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-ink)] cta-ease hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>Visit live site</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] cta-ease hover:border-[var(--border-strong)] hover:bg-[var(--surface-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </header>

        <section
          aria-label="Project screenshots"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)] p-1.5 md:col-span-8">
            <div className="overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.desktopImage}
                  alt={`${project.title} desktop view`}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 66vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-tint)] p-1.5 md:col-span-4">
            <div className="overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative mx-auto aspect-[9/16] max-h-[380px] w-full">
                <Image
                  src={project.mobileImage}
                  alt={`${project.title} mobile view`}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-10 border-b border-[var(--border)] pb-12 md:grid-cols-12">
          <div className="space-y-8 md:col-span-8">
            <div>
              <h2 className="text-xl font-bold text-[var(--ink)]">The problem</h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--muted)]">
                {project.caseStudy.problem}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--ink)]">What I built</h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.whatIBuilt.map((bullet) => (
                  <li
                    key={bullet}
                    className="border-l-2 border-[var(--accent)] pl-4 text-base leading-relaxed text-[var(--ink)]"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-8 md:col-span-4">
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">Stack</h2>
              <p className="mt-2 font-mono text-sm leading-relaxed text-[var(--muted)]">
                {project.stack.join(", ")}
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">Result</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {project.caseStudy.result}
              </p>
            </div>
          </aside>
        </section>

        {nextProject && (
          <section className="mt-10">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex min-h-[72px] items-center justify-between gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 cta-ease hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <div>
                <p className="font-mono text-xs text-[var(--muted)]">Next project</p>
                <p className="mt-1 text-xl font-bold text-[var(--ink)]">{nextProject.title}</p>
              </div>
              <ArrowRight
                size={22}
                className="text-[var(--ink)] cta-ease group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </section>
        )}
      </article>
    </main>
  );
}
