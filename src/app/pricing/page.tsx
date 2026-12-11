import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig } from "@/config/business";
import { PricingSection } from "@/components/sections/PricingSection";

export const metadata: Metadata = {
  title: `Pricing & Packages — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Compare transparent car wash in ${businessConfig.area}, ${businessConfig.city} rates for Hatchback, Sedan, SUV, and Bike packages, add-ons, and monthly bay passes.`,
};

export default function PricingPage() {
  return (
    <>
      <PricingSection bookingBehavior="navigate" headingLevel="h1" />

      <section className="py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-[20px] font-medium text-[var(--text-primary)]">
              Need ceramic coating or two-car apartment pricing?
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Call our bay desk or mention GARAGE2 in your booking notes for 10%
              off the second vehicle.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
          >
            Go to booking calendar
          </Link>
        </div>
      </section>
    </>
  );
}
