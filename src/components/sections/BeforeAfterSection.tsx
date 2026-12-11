"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { businessConfig } from "@/config/business";

interface BeforeAfterSectionProps {
  headingLevel?: "h1" | "h2";
  showGalleryLink?: boolean;
}

export function BeforeAfterSection({
  headingLevel = "h2",
  showGalleryLink = true,
}: BeforeAfterSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const HeadingTag = headingLevel;
  const current = businessConfig.beforeAfterItems[activeIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, Math.round(pct)));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((p) => Math.max(5, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((p) => Math.min(95, p + 4));
    }
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Before & after
            </p>
            <HeadingTag
              id="gallery-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              Drag across real bay finishes
            </HeadingTag>
            <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
              Slide left or right to compare pre-wash road grime and swirls
              against our finished bay work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Before and after comparisons"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1.5"
          >
            {businessConfig.beforeAfterItems.map((item, idx) => {
              const selected = activeIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setSliderPos(52);
                  }}
                  className={`min-h-[44px] rounded-lg px-4 text-[14px] font-medium transition-colors duration-150 ${
                    selected
                      ? "bg-[var(--bg-bay)] text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-bay)] touch-pan-y"
          >
            <Image
              src={current.afterImage}
              alt={current.afterAlt}
              fill
              loading="eager"
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="pointer-events-none object-cover"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src={current.beforeImage}
                alt={current.beforeAlt}
                fill
                loading="eager"
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
              />
            </div>

            <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-[var(--bg-bay)]/90 px-3 py-1.5 text-[12px] font-medium text-[#f3f6fb]">
              {current.beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-md bg-[var(--bg-bay)]/90 px-3 py-1.5 text-[12px] font-medium text-[#f3f6fb]">
              {current.afterLabel}
            </span>

            <div
              role="slider"
              tabIndex={0}
              aria-label="Comparison slider"
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={sliderPos}
              onKeyDown={handleKeyDown}
              style={{ left: `${sliderPos}%` }}
              className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]"
            >
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(17,24,39,0.2)] bg-white text-[var(--text-primary)] shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
                <MoveHorizontal className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--text-secondary)]">
            <div>
              <span className="font-medium text-[var(--text-primary)]">
                {current.vehicle}
              </span>
              <span className="mx-2 text-[var(--text-muted)]">·</span>
              <span>{current.workDone}</span>
            </div>
            {showGalleryLink && (
              <Link
                href="/gallery"
                className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
              >
                <span>Open dedicated gallery page</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
