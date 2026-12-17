import {
  siDocker,
  siFastapi,
  siGithub,
  siMysql,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

const STACK_LOGOS = [
  { name: "Next.js", path: siNextdotjs.path },
  { name: "React", path: siReact.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "Tailwind CSS", path: siTailwindcss.path },
  { name: "Python", path: siPython.path },
  { name: "FastAPI", path: siFastapi.path },
  { name: "Spring Boot", path: siSpringboot.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "MySQL", path: siMysql.path },
  { name: "Redis", path: siRedis.path },
  { name: "Docker", path: siDocker.path },
  { name: "Vercel", path: siVercel.path },
  { name: "GitHub", path: siGithub.path },
] as const;

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate ? "true" : undefined}
      className={`flex items-center gap-10 pr-10 sm:gap-14 sm:pr-14 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {STACK_LOGOS.map((item) => (
        <div
          key={`${duplicate ? "dup" : "main"}-${item.name}`}
          title={item.name}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--muted)] cta-ease hover:text-[var(--ink)]"
        >
          <svg
            role={duplicate ? undefined : "img"}
            aria-label={duplicate ? undefined : item.name}
            viewBox="0 0 24 24"
            className="h-6 w-6 fill-current"
          >
            <path d={item.path} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function ProofBar() {
  return (
    <section
      aria-label="Core technology stack"
      className="border-y border-[var(--border)] bg-[var(--surface)] py-6 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="marquee-track items-center gap-y-4">
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </section>
  );
}
