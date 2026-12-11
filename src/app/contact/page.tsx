import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: `Contact & Directions — Car Wash in ${businessConfig.area}, ${businessConfig.city}`,
  description: `Directions, opening hours, doorstep coverage zones, and WhatsApp bay desk for ${businessConfig.name}, a car wash in ${businessConfig.area}, ${businessConfig.city}.`,
};

const DOORSTEP_ZONES = [
  "Indiranagar (HAL 2nd & 3rd Stage)",
  "Domlur & EGL",
  "Koramangala (1st–4th Block)",
  "Ulsoor & Cambridge Layout",
  "CV Raman Nagar & Jeevan Bhima Nagar",
  "Old Airport Road",
];

export default function ContactPage() {
  return (
    <>
      <ContactSection headingLevel="h1" showContactPageLink={false} />

      <section className="border-t border-[var(--border-hairline)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[28px] font-normal text-[var(--text-primary)]">
            Doorstep RO van coverage
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] text-[var(--text-secondary)]">
            Our self-contained wash van visits apartment basements and driveways
            within 5 km of 12th Main with its own 250-litre soft-water tank.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DOORSTEP_ZONES.map((zone) => (
              <li
                key={zone}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)]"
              >
                {zone}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
