"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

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
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || disabled || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: +(relX * 4.5).toFixed(2), y: +(relY * 3.5).toFixed(2) });
  };

  const handlePointerLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const style: React.CSSProperties | undefined =
    reducedMotion || (offset.x === 0 && offset.y === 0)
      ? undefined
      : { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` };

  const baseClass =
    variant === "primary"
      ? "group relative inline-flex min-h-[46px] items-center gap-1.5 overflow-hidden rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-1 text-sm font-semibold text-[var(--ink)] cta-ease hover:shadow-[0_10px_24px_var(--shadow-tint)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
      : "group relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--surface)] hover:shadow-[0_8px_18px_var(--shadow-tint)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap";

  const content =
    variant === "primary" ? (
      <>
        <span className="inline-flex min-h-[36px] items-center rounded-[6px] px-4 py-1 text-[var(--ink)]">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="relative inline-flex h-9 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-[var(--accent)] text-[var(--accent-ink)] cta-ease group-hover:w-12 group-hover:bg-[var(--accent-hover)]"
        >
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-20deg] bg-white/30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[260%]" />
          <ArrowUpRight
            size={17}
            weight="bold"
            className="relative cta-ease group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110"
          />
        </span>
      </>
    ) : (
      <span>{label}</span>
    );

  if (href) {
    return (
      <Link
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        style={style}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`${baseClass} ${className}`}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      disabled={disabled}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${baseClass} ${className}`}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
