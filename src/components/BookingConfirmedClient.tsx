"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import {
  businessConfig,
  formatINR,
  formatSlotLabel,
  VEHICLE_LABELS,
} from "@/config/business";
import {
  buildWhatsAppBookingUrl,
  useBookingStore,
} from "@/store/bookingStore";

export function BookingConfirmedClient() {
  const { latestBooking, resetDraft } = useBookingStore();

  if (!latestBooking) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8">
            <h1 className="font-display text-[28px] font-medium text-[var(--text-primary)]">
              No active booking found
            </h1>
            <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
              Pick a date, slot, and vehicle package on our booking page to
              generate your bay ticket.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-5 text-[14px] font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Book a wash slot
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-5 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const pkgLabel = latestBooking.isMonthlyPass
    ? businessConfig.monthlyPlan.name
    : (businessConfig.packages.find((p) => p.tier === latestBooking.packageTier)
        ?.name ?? latestBooking.packageTier);

  const addOnNames = latestBooking.addOnIds
    .map((id) => businessConfig.addOns.find((a) => a.id === id)?.name)
    .filter(Boolean) as string[];

  const whatsappUrl = buildWhatsAppBookingUrl(latestBooking);

  return (
    <section
      aria-labelledby="confirmed-heading"
      className="py-12 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--positive)]">
                <CheckCircle2 className="h-[18px] w-[18px]" strokeWidth={1.75} />
                <span>Slot reserved</span>
              </div>
              <h1
                id="confirmed-heading"
                className="mt-2 font-display text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[34px]"
              >
                Bay ticket ready for {latestBooking.name}
              </h1>
              <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
                Send this ticket on WhatsApp so our bay supervisor holds your
                slot and shares live wash updates.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-2.5 text-right">
              <p className="text-[11px] text-[var(--text-muted)]">Booking ref</p>
              <p
                data-testid="confirmed-ref"
                className="font-mono-tabular text-[16px] font-medium text-[var(--text-primary)]"
              >
                {latestBooking.bookingId}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid gap-4 text-[14px] sm:grid-cols-2">
            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">
                Date & time slot
              </dt>
              <dd className="mt-1 font-mono-tabular font-medium text-[var(--text-primary)]">
                {latestBooking.dateISO} at {formatSlotLabel(latestBooking.slot)}
              </dd>
            </div>

            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">Phone</dt>
              <dd className="mt-1 font-mono-tabular font-medium text-[var(--text-primary)]">
                {latestBooking.phone}
              </dd>
            </div>

            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">Vehicle</dt>
              <dd className="mt-1 font-medium text-[var(--text-primary)]">
                {VEHICLE_LABELS[latestBooking.vehicleType]} —{" "}
                {latestBooking.vehicleModel}
              </dd>
            </div>

            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">Package</dt>
              <dd className="mt-1 font-medium text-[var(--text-primary)]">
                {pkgLabel}
              </dd>
            </div>

            <div className="sm:col-span-2">
              <dt className="text-[12px] text-[var(--text-muted)]">Add-ons</dt>
              <dd className="mt-1 text-[var(--text-primary)]">
                {addOnNames.length > 0 ? addOnNames.join(", ") : "None"}
              </dd>
            </div>

            <div className="sm:col-span-2">
              <dt className="text-[12px] text-[var(--text-muted)]">Location</dt>
              <dd className="mt-1 flex items-start gap-2 text-[var(--text-primary)]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  strokeWidth={1.5}
                />
                <span>
                  {latestBooking.serviceMode === "doorstep"
                    ? `Doorstep van: ${latestBooking.address}`
                    : `${businessConfig.legalName}, ${businessConfig.address}`}
                </span>
              </dd>
            </div>

            {latestBooking.notes.trim() && (
              <div className="sm:col-span-2">
                <dt className="text-[12px] text-[var(--text-muted)]">Notes</dt>
                <dd className="mt-1 text-[var(--text-secondary)]">
                  {latestBooking.notes}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-6 flex items-baseline justify-between border-t border-[var(--border-hairline)] pt-5">
            <div>
              <p className="text-[13px] font-medium text-[var(--text-secondary)]">
                Payable after walkaround
              </p>
              <p className="text-[12px] text-[var(--text-muted)]">
                UPI, card, or cash
              </p>
            </div>
            <span
              data-testid="confirmed-total"
              className="font-mono-tabular text-[32px] font-medium leading-none text-[var(--text-primary)]"
            >
              {formatINR(latestBooking.totalPrice)}
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="confirm-whatsapp-link"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span>Confirm on WhatsApp</span>
            </a>

            <Link
              href="/booking"
              onClick={() => resetDraft()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Book another vehicle</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
