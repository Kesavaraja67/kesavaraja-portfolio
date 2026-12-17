import Link from "next/link";
import { ActionButton } from "@/components/ui/action-button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[100dvh] w-full max-w-full flex-col items-start justify-center px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="font-mono text-xs text-[var(--accent)]">404</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[var(--ink)]">Page not found</h1>
        <p className="mt-3 max-w-[44ch] text-base text-[var(--muted)]">
          The page you requested does not exist or moved to another route.
        </p>
        <div className="mt-6 flex items-center gap-4">
          <ActionButton href="/" label="Return home" />
          <Link
            href="/#work"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]"
          >
            View work
          </Link>
        </div>
      </div>
    </main>
  );
}
