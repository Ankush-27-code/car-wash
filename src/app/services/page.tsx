import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CraftButton } from "@/components/ui/CraftButton";

export const metadata: Metadata = {
  title: `Services — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `All 10 car wash and detailing services in ${businessConfig.area}, ${businessConfig.city}: snow foam wash, interior steam, ceramic coating, seat shampoo, underbody anti-rust, and doorstep van.`,
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSection headingLevel="h1" showDirectoryLink={false} />
      <WhyChooseUsSection />
      <HowItWorksSection />

      <section className="py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-[28px] font-normal text-[var(--text-primary)]">
              Ready to reserve a bay or doorstep van?
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Compare Hatchback, Sedan, SUV, and Bike rates or jump straight to
              slot selection.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CraftButton href="/pricing" variant="light">
              View vehicle pricing
            </CraftButton>
            <CraftButton href="/booking" variant="primary">
              Book a wash slot
            </CraftButton>
          </div>
        </div>
      </section>
    </>
  );
}
