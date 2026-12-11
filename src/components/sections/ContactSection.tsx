import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { CraftButton } from "@/components/ui/CraftButton";

interface ContactSectionProps {
  headingLevel?: "h1" | "h2";
  showContactPageLink?: boolean;
}

export function ContactSection({
  headingLevel = "h2",
  showContactPageLink = true,
}: ContactSectionProps) {
  const HeadingTag = headingLevel;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[13px] font-medium text-[var(--accent)]">
                Visit the bay
              </p>
              <HeadingTag
                id="contact-heading"
                className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
              >
                Find us off 100 Feet Road, {businessConfig.area}
              </HeadingTag>
              <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
                Drive in directly or book a slot to skip waiting.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[13px] font-medium text-[var(--text-primary)]">
                      Address
                    </p>
                    <p className="mt-0.5 text-[14px] text-[var(--text-secondary)]">
                      {businessConfig.address}
                    </p>
                    <p className="text-[13px] text-[var(--text-muted)]">
                      {businessConfig.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[13px] font-medium text-[var(--text-primary)]">
                      Opening hours
                    </p>
                    <p className="mt-0.5 text-[14px] text-[var(--text-secondary)]">
                      {businessConfig.hours.summary}
                    </p>
                    <p className="text-[13px] text-[var(--text-muted)]">
                      {businessConfig.hours.closedSummary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${businessConfig.phoneHref}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                  <span className="font-mono-tabular">{businessConfig.phone}</span>
                </a>
                <CraftButton
                  href={`https://wa.me/${businessConfig.whatsappNumber}`}
                  external
                  variant="primary"
                  showArrow={false}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>Message on WhatsApp</span>
                </CraftButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--text-secondary)]">
                <div className="flex flex-wrap gap-3">
                  {businessConfig.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                    >
                      {social.label}: {social.handle}
                    </a>
                  ))}
                </div>
                {showContactPageLink && (
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Directions & coverage area</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <iframe
                src={businessConfig.googleMapsEmbedUrl}
                title={`Google Map showing ${businessConfig.name} in ${businessConfig.area}, ${businessConfig.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
