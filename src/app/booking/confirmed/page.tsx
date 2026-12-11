import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { BookingConfirmedClient } from "@/components/BookingConfirmedClient";

export const metadata: Metadata = {
  title: `Booking Confirmed — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Your ${businessConfig.name} car wash slot summary in ${businessConfig.area}, ${businessConfig.city}. Confirm on WhatsApp or review bay arrival details.`,
};

export default function BookingConfirmedPage() {
  return <BookingConfirmedClient />;
}
