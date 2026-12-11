import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { CraftButton } from "@/components/ui/CraftButton";

export function SiteFooter() {
  const waHref = `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${businessConfig.name}, I'd like to book a bay slot.`,
  )}`;

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-bay-hairline)] grainient-temporal-10 text-[var(--text-bay-primary)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grainient-noise opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        {/* Top CTA Split Row (footer.design pattern) */}
        <div className="flex flex-col gap-6 border-b border-[var(--border-bay-hairline)] pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-[12px] text-[var(--accent-on-dark)]">
              {businessConfig.area} · {businessConfig.city}
            </p>
            <h2 className="mt-2 font-display text-[36px] leading-[1.04] tracking-[-0.02em] text-[var(--text-bay-primary)] sm:text-[48px]">
              Pull into Bay 4, or book our RO-water doorstep van
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CraftButton href="/booking" variant="primary">
              Reserve a bay slot
            </CraftButton>
            <CraftButton href={waHref} external variant="secondary" showArrow={false}>
              <MessageCircle className="h-4 w-4 text-[var(--accent-on-dark)]" strokeWidth={1.5} />
              <span>WhatsApp desk</span>
            </CraftButton>
          </div>
        </div>

        {/* Multi-column Sitemap + Studio Desk */}
        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white font-mono-tabular text-xs font-medium"
              >
                B4
              </span>
              <span className="text-[16px] font-semibold tracking-[-0.02em]">
                {businessConfig.legalName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[var(--text-bay-secondary)]">
              {businessConfig.tagline}. RO soft water under 60 ppm, fresh
              microfiber per panel, and fixed walkaround rates.
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-[13px] text-[var(--text-bay-secondary)]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-on-dark)]"
                strokeWidth={1.5}
              />
              <span>{businessConfig.address}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-medium text-[var(--text-bay-primary)]">
              Pages
            </h3>
            <ul className="mt-3 space-y-0.5 text-[14px] text-[var(--text-bay-secondary)]">
              <li>
                <Link href="/" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Before & after
                </Link>
              </li>
              <li>
                <Link href="/booking" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Book a slot
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-[var(--text-bay-primary)]">
              Popular jobs
            </h3>
            <ul className="mt-3 space-y-0.5 text-[14px] text-[var(--text-bay-secondary)]">
              <li>
                <Link href="/services#exterior-wash" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Exterior foam wash
                </Link>
              </li>
              <li>
                <Link href="/services#combo" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Full combo detail
                </Link>
              </li>
              <li>
                <Link href="/services#ceramic-coating" className="inline-flex min-h-[40px] items-center hover:text-white">
                  9H ceramic coating
                </Link>
              </li>
              <li>
                <Link href="/services#seat-shampoo" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Seat shampoo extraction
                </Link>
              </li>
              <li>
                <Link href="/services#doorstep-wash" className="inline-flex min-h-[40px] items-center hover:text-white">
                  Doorstep RO van
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-[var(--text-bay-primary)]">
              Bay hours & desk
            </h3>
            <p className="mt-3 text-[14px] text-[var(--text-bay-secondary)]">
              {businessConfig.hours.summary}
            </p>
            <p className="mt-1 text-[13px] text-[var(--text-bay-muted)]">
              {businessConfig.hours.closedSummary}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`tel:${businessConfig.phoneHref}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-bay-hairline)] bg-[var(--bg-bay-card)]/75 px-3.5 text-[14px] text-[var(--text-bay-primary)] transition-colors duration-150 hover:bg-[var(--bg-bay-raised)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent-on-dark)]" strokeWidth={1.5} />
                <span className="font-mono-tabular">{businessConfig.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Display Wordmark (footer.design) */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-[var(--border-bay-hairline)] pt-6 pb-4"
        >
          <p className="font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.88] tracking-[-0.03em] text-white/14">
            Bay 4 · Indiranagar
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border-bay-hairline)] pt-6 text-[12px] text-[var(--text-bay-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {businessConfig.legalName}. {businessConfig.landmark}.
          </p>
          <div className="flex flex-wrap gap-4">
            {businessConfig.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-[var(--text-bay-primary)]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
