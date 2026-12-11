import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { businessConfig } from "@/config/business";
import { BookingProvider } from "@/store/bookingStore";
import { MotionShell } from "@/components/MotionShell";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${businessConfig.name} — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
    template: `%s | ${businessConfig.name}`,
  },
  description: `Hand car wash in ${businessConfig.area}, ${businessConfig.city}. Hatchback wash in 40 minutes with RO soft water, interior steam, ceramic coating, and doorstep van service.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        <LocalBusinessJsonLd />
        <MotionShell>
          <BookingProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <FloatingWhatsApp />
          </BookingProvider>
        </MotionShell>
      </body>
    </html>
  );
}
