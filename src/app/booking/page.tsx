import type { Metadata } from "next";
import { Suspense } from "react";
import { businessConfig } from "@/config/business";
import { BookingSection } from "@/components/sections/BookingSection";
import { BookingQuerySync } from "@/components/BookingQuerySync";

export const metadata: Metadata = {
  title: `Book a Slot — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Reserve a timed car wash in ${businessConfig.area}, ${businessConfig.city} at our 12th Main bay or with our doorstep RO-water van.`,
};

export default function BookingPage() {
  return (
    <>
      <Suspense fallback={null}>
        <BookingQuerySync />
      </Suspense>
      <BookingSection headingLevel="h1" />
    </>
  );
}
