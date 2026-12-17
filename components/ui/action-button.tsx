"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";

interface ActionButtonProps {
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  label: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export function ActionButton({
  href,
  type = "button",
  disabled = false,
  label,
  variant = "primary",
  className = "",
  onClick,
}: ActionButtonProps) {
  const baseClass =
    variant === "primary"
      ? "group inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] p-1 text-sm font-medium text-[var(--ink)] cta-ease hover:border-[var(--accent)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
      : "group inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] cta-ease hover:border-[var(--border-strong)] hover:bg-[var(--surface-tint)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap";

  const content =
    variant === "primary" ? (
      <>
        <span className="inline-flex min-h-[36px] items-center rounded-[6px] bg-[var(--accent)] px-4 py-1.5 text-[var(--accent-ink)] cta-ease group-hover:bg-[var(--accent-hover)]">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[var(--surface-tint)] text-[var(--ink)] cta-ease group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]"
        >
          <ArrowUpRight
            size={16}
            weight="bold"
            className="cta-ease group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </>
    ) : (
      <span>{label}</span>
    );

  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${className}`} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClass} ${className}`}
    >
      {content}
    </button>
  );
}
