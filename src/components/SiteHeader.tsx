"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { businessConfig } from "@/config/business";
import { CraftButton } from "@/components/ui/CraftButton";

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  const bookNowHref = isHome ? "#booking" : "/booking";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-bay)] text-white font-mono-tabular text-xs font-medium"
          >
            B4
          </span>
          <span className="text-[16px] font-semibold tracking-[-0.02em]">
            {businessConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--bg-raised)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]/70 hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${businessConfig.phoneHref}`}
            aria-label={`Call ${businessConfig.name} at ${businessConfig.phone}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)] md:hidden lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
            <span className="hidden lg:inline font-mono-tabular">
              {businessConfig.phone}
            </span>
          </a>

          <CraftButton
            href={bookNowHref}
            className="!min-h-[44px] !px-4 !text-[14px]"
            showArrow={false}
          >
            Book Now
          </CraftButton>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${businessConfig.phoneHref}`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[14px] font-medium text-[var(--text-primary)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
              <span className="font-mono-tabular">{businessConfig.phone}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
