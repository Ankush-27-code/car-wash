"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import {
  businessConfig,
  formatINR,
  PackageTier,
  VEHICLE_EXAMPLES,
  VEHICLE_LABELS,
  VehicleType,
} from "@/config/business";
import { useBookingStore } from "@/store/bookingStore";
import { CraftButton } from "@/components/ui/CraftButton";

const VEHICLE_TABS: VehicleType[] = ["hatchback", "sedan", "suv", "bike"];

interface PricingSectionProps {
  /** On `/` we prefill and scroll to `#booking`; on `/pricing` we navigate to `/booking`. */
  bookingBehavior?: "scroll" | "navigate";
  headingLevel?: "h1" | "h2";
}

export function PricingSection({
  bookingBehavior = "scroll",
  headingLevel = "h2",
}: PricingSectionProps) {
  const router = useRouter();
  const { pricingVehicleTab, setPricingVehicleTab, prefillFromPackage } =
    useBookingStore();

  const HeadingTag = headingLevel;

  const handleBookThis = (opts: {
    packageTier?: PackageTier;
    isMonthlyPass?: boolean;
  }) => {
    prefillFromPackage({
      vehicleType: pricingVehicleTab,
      packageTier: opts.packageTier,
      isMonthlyPass: opts.isMonthlyPass,
    });

    if (bookingBehavior === "navigate") {
      const params = new URLSearchParams({
        vehicle: pricingVehicleTab,
        ...(opts.packageTier ? { package: opts.packageTier } : {}),
        ...(opts.isMonthlyPass ? { monthly: "1" } : {}),
      });
      router.push(`/booking?${params.toString()}`);
      return;
    }

    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              Transparent menu
            </p>
            <HeadingTag
              id="pricing-heading"
              className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
            >
              Fixed rates by vehicle size, zero surprise surcharges
            </HeadingTag>
            <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
              Pick your vehicle class to see exact bay times and package rates
              including GST.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Vehicle type pricing"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1.5"
          >
            {VEHICLE_TABS.map((vehicle) => {
              const selected = pricingVehicleTab === vehicle;
              return (
                <button
                  key={vehicle}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`pricing-tab-${vehicle}`}
                  onClick={() => setPricingVehicleTab(vehicle)}
                  className={`min-h-[44px] rounded-lg px-4 text-[14px] font-medium transition-colors duration-150 ${
                    selected
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {VEHICLE_LABELS[vehicle]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--text-muted)]">
          <p>
            Showing {VEHICLE_LABELS[pricingVehicleTab]} rates (examples:{" "}
            {VEHICLE_EXAMPLES[pricingVehicleTab]})
          </p>
          {bookingBehavior === "scroll" && (
            <Link
              href="/pricing"
              className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
            >
              <span>Dedicated pricing page</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          )}
        </div>

        {/* 3 Package columns */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {businessConfig.packages.map((pkg) => {
            const price = pkg.prices[pricingVehicleTab];
            const duration = pkg.durations[pricingVehicleTab];
            const isPopular = Boolean(pkg.mostPopular);

            return (
              <div
                key={pkg.tier}
                data-testid={`pricing-card-${pkg.tier}`}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  isPopular
                    ? "border-[var(--accent)] bg-[var(--bg-card)] shadow-[0_8px_24px_rgba(13,82,196,0.08)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-card)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[19px] font-semibold text-[var(--text-primary)]">
                      {pkg.name}
                    </h3>
                    {isPopular && (
                      <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-medium text-[var(--accent)]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
                    {pkg.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline justify-between border-y border-[var(--border-hairline)] py-4">
                    <span
                      data-testid={`pricing-amount-${pkg.tier}`}
                      className="font-mono-tabular text-[32px] font-medium leading-none text-[var(--text-primary)]"
                    >
                      {formatINR(price)}
                    </span>
                    <span className="font-mono-tabular text-[13px] text-[var(--text-muted)]">
                      {duration}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <CraftButton
                    dataTestId={`book-this-${pkg.tier}`}
                    variant={isPopular ? "primary" : "light"}
                    onClick={() => handleBookThis({ packageTier: pkg.tier })}
                    className="w-full !min-h-[44px]"
                  >
                    Book This
                  </CraftButton>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-ons + Monthly Plan split row */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 lg:col-span-7">
            <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
              Optional add-ons
            </h3>
            <p className="mt-1 text-[13px] text-[var(--text-muted)]">
              Attach any single job inside the booking form.
            </p>

            <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
              {businessConfig.addOns.map((addon) => (
                <li
                  key={addon.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <p className="text-[14px] font-medium text-[var(--text-primary)]">
                      {addon.name}
                    </p>
                    <p className="text-[13px] text-[var(--text-muted)]">
                      {addon.description}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono-tabular text-[14px] font-medium text-[var(--text-primary)]">
                      {formatINR(addon.price)}
                    </p>
                    <p className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                      {addon.duration}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Monthly subscription plan using Temporal-10 dark gradient */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-bay-hairline)] grainient-temporal-10 p-6 text-[var(--text-bay-primary)] lg:col-span-5">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grainient-noise opacity-50" />
            <div className="relative z-10">
              <p className="text-[12px] font-medium text-[var(--accent-on-dark)]">
                Monthly subscription
              </p>
              <h3 className="mt-1 font-display text-[28px] leading-[1.08] font-normal">
                {businessConfig.monthlyPlan.name}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--text-bay-secondary)]">
                {businessConfig.monthlyPlan.savingsNote}
              </p>

              <div className="mt-5 flex items-baseline justify-between border-y border-[var(--border-bay-hairline)] py-4">
                <span className="font-mono-tabular text-[30px] font-medium">
                  {formatINR(businessConfig.monthlyPlan.prices[pricingVehicleTab])}
                </span>
                <span className="font-mono-tabular text-[13px] text-[var(--text-bay-muted)]">
                  per month · {VEHICLE_LABELS[pricingVehicleTab]}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {businessConfig.monthlyPlan.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2.5 text-[14px] text-[var(--text-bay-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-on-dark)]"
                      strokeWidth={1.75}
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-6">
              <CraftButton
                dataTestId="book-this-monthly"
                variant="primary"
                onClick={() => handleBookThis({ isMonthlyPass: true })}
                className="w-full !min-h-[44px]"
              >
                Book This
              </CraftButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
