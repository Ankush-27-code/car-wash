"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  CloudRain,
  Cog,
  Disc,
  Droplets,
  Layers,
  MapPin,
  Shield,
  ShieldCheck,
  Wind,
} from "lucide-react";
import {
  businessConfig,
  formatINR,
  ServiceIconKey,
  ServiceItem,
} from "@/config/business";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const ICON_MAP: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  droplets: Droplets,
  armchair: Armchair,
  layers: Layers,
  cloudRain: CloudRain,
  disc: Disc,
  shieldCheck: ShieldCheck,
  cog: Cog,
  wind: Wind,
  shield: Shield,
  mapPin: MapPin,
};

type CategoryFilter = "All" | ServiceItem["category"];
const CATEGORIES: CategoryFilter[] = ["All", "Wash", "Protection", "Deep Care"];

interface ServicesSectionProps {
  headingLevel?: "h1" | "h2";
  showDirectoryLink?: boolean;
}

export function ServicesSection({
  headingLevel = "h2",
  showDirectoryLink = true,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const HeadingTag = headingLevel;

  const visibleServices =
    filter === "All"
      ? businessConfig.services
      : businessConfig.services.filter((s) => s.category === filter);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Bay services
            </p>
            <HeadingTag
              id="services-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              Ten focused jobs, timed by the bay clock
            </HeadingTag>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Every job uses RO-filtered water under 60 ppm, separate wheel
              brushes, and fresh microfibers. Pick a single task or pair them
              inside a package below.
            </p>

            <div
              role="group"
              aria-label="Filter services by category"
              className="mt-6 flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(category)}
                    className={`min-h-[44px] rounded-lg px-3.5 text-[14px] font-medium transition-colors duration-150 ${
                      active
                        ? "bg-[var(--bg-bay)] text-white"
                        : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {showDirectoryLink && (
              <Link
                href="/services"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[var(--accent)] hover:underline"
              >
                <span>Open full service specs & standards</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleServices.map((service, idx) => {
                const Icon = ICON_MAP[service.icon];
                const indexLabel = String(idx + 1).padStart(2, "0");
                return (
                  <SpotlightCard
                    key={service.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-raised)] text-[var(--accent)]">
                            <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                          </span>
                          <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                            {service.name}
                          </h3>
                        </div>
                        <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                          {indexLabel}
                        </span>
                      </div>

                      <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[13px]">
                      <span className="font-mono-tabular text-[var(--text-muted)]">
                        {service.duration}
                      </span>
                      <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                        from {formatINR(service.fromPrice)}
                      </span>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
