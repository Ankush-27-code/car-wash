"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { businessConfig } from "@/config/business";
import { CraftButton } from "@/components/ui/CraftButton";

export function HeroSection() {
  const waHref = `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${businessConfig.name}, I'd like to book a wash in ${businessConfig.area}.`,
  )}`;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-bay-hairline)] grainient-temporal-10 text-[var(--text-bay-primary)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grainient-noise opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[540px] items-center gap-8 py-12 sm:py-16 lg:min-h-[620px] lg:grid-cols-12 lg:py-20">
          {/* Calm left text column — always visible immediately at opacity 1 */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-bay-secondary)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-on-dark)]"
              />
              <span>{businessConfig.hero.bayTag}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[44px] font-normal leading-[0.98] tracking-[-0.02em] text-[var(--text-bay-primary)] sm:text-[60px] lg:text-[68px]"
            >
              {businessConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-[1.55] text-[var(--text-bay-secondary)] sm:text-[18px]">
              {businessConfig.hero.subheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CraftButton href="#booking" variant="primary">
                {businessConfig.hero.primaryCta}
              </CraftButton>

              <CraftButton href={waHref} external variant="secondary" showArrow={false}>
                <MessageCircle
                  className="h-[18px] w-[18px] text-[var(--accent-on-dark)]"
                  strokeWidth={1.5}
                />
                <span>{businessConfig.hero.secondaryCta}</span>
              </CraftButton>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-bay-hairline)] pt-6 sm:grid-cols-3 sm:gap-6">
              {businessConfig.hero.trustStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[12px] text-[var(--text-bay-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-mono-tabular text-[18px] font-medium text-[var(--text-bay-primary)]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right studio bay visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-bay-hairline)] bg-[var(--bg-bay-card)] shadow-[0_24px_48px_rgba(3,7,20,0.45)]">
              <Image
                src={businessConfig.hero.image}
                alt={businessConfig.hero.imageAlt}
                fill
                priority
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#05091a]/55 via-transparent to-transparent"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[var(--text-bay-muted)]">
              <span>{businessConfig.hours.summary}</span>
              <span className="font-mono-tabular">
                {businessConfig.closedDayNames.join(", ")} closed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
