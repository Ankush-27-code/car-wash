import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { OffersStripSection } from "@/components/sections/OffersStripSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: `${businessConfig.name} — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Looking for a reliable car wash in ${businessConfig.area}, ${businessConfig.city}? Book a 40-minute RO soft-water wash, interior steam detail, ceramic coating, or doorstep van at ${businessConfig.name}.`,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PricingSection bookingBehavior="scroll" headingLevel="h2" />
      <BookingSection headingLevel="h2" />
      <HowItWorksSection />
      <BeforeAfterSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <OffersStripSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
