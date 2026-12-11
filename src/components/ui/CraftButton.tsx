"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "light";

interface CraftButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: Variant;
  className?: string;
  dataTestId?: string;
  showArrow?: boolean;
}

/**
 * Tactile layered CTA button inspired by uiverse.io craft:
 * crisp inner top highlight, smooth dual-arrow slide on hover,
 * and 0.98 press feedback with zero neon glow slop.
 */
export function CraftButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  dataTestId,
  showArrow = true,
}: CraftButtonProps) {
  const variantClasses: Record<Variant, string> = {
    primary:
      "bg-[var(--accent)] text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_6px_rgba(5,9,26,0.22)] hover:bg-[var(--accent-hover)]",
    secondary:
      "bg-[var(--bg-bay-raised)]/90 text-[var(--text-bay-primary)] border border-[var(--border-bay-hairline)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#1a2552]",
    light:
      "bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-[0_1px_2px_rgba(17,24,39,0.05)] hover:bg-[var(--bg-raised)]",
  };

  const baseClasses = `group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-lg px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded bg-white/12"
        >
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5"
            strokeWidth={1.75}
          />
          <ArrowRight
            className="absolute h-3.5 w-3.5 -translate-x-5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
            strokeWidth={1.75}
          />
        </span>
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={dataTestId}
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} data-testid={dataTestId} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-testid={dataTestId}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
