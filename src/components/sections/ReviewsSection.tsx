"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { businessConfig } from "@/config/business";

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const reviews = businessConfig.reviews;
  const total = reviews.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const visiblePair = [reviews[index], reviews[(index + 1) % total]];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Customer notes
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              4.9 average across 410 Google reviews
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={businessConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
            >
              <span>Read on Google Reviews</span>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={prev}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={next}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          {visiblePair.map((rev) => (
            <blockquote
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    role="img"
                    aria-label={`${rev.rating} out of 5 stars`}
                    className="flex items-center gap-1 text-[var(--accent)]"
                  >
                    {Array.from({ length: rev.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    {rev.date}
                  </span>
                </div>

                <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-primary)]">
                  “{rev.quote}”
                </p>
              </div>

              <footer className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-[13px]">
                <span className="font-medium text-[var(--text-primary)]">
                  {rev.author}
                </span>
                <span className="text-[var(--text-muted)]">
                  {rev.vehicle} · {rev.service}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          {reviews.map((rev, i) => (
            <button
              key={rev.id}
              type="button"
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="inline-flex min-h-[44px] min-w-[32px] items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-colors ${
                  i === index
                    ? "w-6 bg-[var(--accent)]"
                    : "w-2 bg-[var(--border-strong)]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
