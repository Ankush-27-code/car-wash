import Link from "next/link";
import { Tag } from "lucide-react";
import { businessConfig } from "@/config/business";

export function OffersStripSection() {
  return (
    <section
      id="offers"
      aria-labelledby="offers-heading"
      className="relative overflow-hidden border-b border-[var(--border-bay-hairline)] grainient-temporal-10 py-14 text-[var(--text-bay-primary)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grainient-noise opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Tag className="h-[18px] w-[18px] text-[var(--accent-on-dark)]" strokeWidth={1.5} />
            <h2
              id="offers-heading"
              className="font-display text-[26px] font-normal tracking-[-0.01em]"
            >
              Current bay offers
            </h2>
          </div>
          <Link
            href="#booking"
            className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--accent-on-dark)] hover:underline"
          >
            Mention code in booking notes
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {businessConfig.offers.map((offer) => (
            <div
              key={offer.id}
              className="rounded-xl border border-[var(--border-bay-hairline)] bg-[var(--bg-bay-card)]/85 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[var(--bg-bay-raised)] px-2.5 py-1 font-mono-tabular text-[12px] font-medium text-[var(--accent-on-dark)]">
                  {offer.code}
                </span>
                <span className="text-[12px] text-[var(--text-bay-muted)]">
                  {offer.validNote}
                </span>
              </div>
              <h3 className="mt-3 text-[16px] font-semibold text-[var(--text-bay-primary)]">
                {offer.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-bay-secondary)]">
                {offer.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
