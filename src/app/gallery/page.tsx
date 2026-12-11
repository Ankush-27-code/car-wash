import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { CraftButton } from "@/components/ui/CraftButton";

export const metadata: Metadata = {
  title: `Before & After Gallery — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Real before-and-after paint correction, ceramic coating, and steam cabin extraction results from ${businessConfig.name}, a car wash in ${businessConfig.area}, ${businessConfig.city}.`,
};

export default function GalleryPage() {
  return (
    <>
      <BeforeAfterSection headingLevel="h1" showGalleryLink={false} />

      <section className="border-b border-[var(--border-hairline)] py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <p className="font-mono-tabular text-[12px] text-[var(--accent)]">
              01 · Lighting check
            </p>
            <h2 className="mt-2 text-[16px] font-semibold text-[var(--text-primary)]">
              5000K CRI bay tubes
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              Overhead neutral-white inspection strips reveal swirl marks and
              holograms before a single polish pad spins.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <p className="font-mono-tabular text-[12px] text-[var(--accent)]">
              02 · Rinse quality
            </p>
            <h2 className="mt-2 text-[16px] font-semibold text-[var(--text-primary)]">
              Under 60 ppm RO water
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              Removes Bengaluru borewell mineral rings on black trim, emblems,
              and windshields.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <p className="font-mono-tabular text-[12px] text-[var(--accent)]">
              03 · Cabin extraction
            </p>
            <h2 className="mt-2 text-[16px] font-semibold text-[var(--text-primary)]">
              Dry steam + extractor
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              Pulls monsoon dampness and coffee spills out of seat foam without
              soaking airbags or wiring.
            </p>
          </div>
        </div>
      </section>

      <ReviewsSection />

      <section className="py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-[28px] font-normal text-[var(--text-primary)]">
              Want this finish on your daily driver?
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Book a 65-minute Premium Detail or 6-hour Ceramic Coating bay.
            </p>
          </div>
          <CraftButton href="/booking" variant="primary">
            Reserve a bay slot
          </CraftButton>
        </div>
      </section>
    </>
  );
}
