"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Store,
} from "lucide-react";
import {
  businessConfig,
  formatINR,
  formatSlotLabel,
  getSlotTimes,
  getUnavailableSlotsForDate,
  isDateClosed,
  PackageTier,
  toLocalDateISO,
  VEHICLE_EXAMPLES,
  VEHICLE_LABELS,
  VehicleType,
} from "@/config/business";
import {
  calculateBookingBreakdown,
  useBookingStore,
} from "@/store/bookingStore";
import { useClientClock } from "@/hooks/useClientClock";

const WEEKDAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const VEHICLE_OPTIONS: VehicleType[] = ["hatchback", "sedan", "suv", "bike"];

export function validateIndianPhone(raw: string): {
  valid: boolean;
  normalized: string;
} {
  const digitsOnly = raw.replace(/\D/g, "");
  let tenDigits = digitsOnly;
  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
    tenDigits = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    tenDigits = digitsOnly.slice(1);
  }
  const valid = /^[6-9]\d{9}$/.test(tenDigits);
  return { valid, normalized: valid ? `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}` : raw };
}

interface BookingSectionProps {
  headingLevel?: "h1" | "h2";
}

export function BookingSection({ headingLevel = "h2" }: BookingSectionProps) {
  const router = useRouter();
  const clock = useClientClock();
  const { draft, updateDraft, toggleAddOn, submitBooking } = useBookingStore();

  const today = useMemo(
    () => new Date(clock.year, clock.month, clock.day),
    [clock.year, clock.month, clock.day],
  );
  const todayISO = clock.todayISO;

  const [monthOffset, setMonthOffset] = useState(0);
  const viewMonth = useMemo(() => {
    const shifted = new Date(clock.year, clock.month + monthOffset, 1);
    return { year: shifted.getFullYear(), month: shifted.getMonth() };
  }, [clock.year, clock.month, monthOffset]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const HeadingTag = headingLevel;

  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
    const cells: Array<{
      date: Date | null;
      iso: string;
      dayNum: number;
      disabled: boolean;
      reason: string;
    }> = [];

    for (let i = 0; i < startWeekday; i += 1) {
      cells.push({
        date: null,
        iso: `empty-start-${i}`,
        dayNum: 0,
        disabled: true,
        reason: "",
      });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(viewMonth.year, viewMonth.month, day);
      const iso = toLocalDateISO(date);
      const isPast = clock.isClient && date.getTime() < today.getTime();
      const closed = isDateClosed(date);
      let reason = "";
      if (isPast) reason = "Past date";
      else if (closed) reason = "Closed Tuesday";

      cells.push({
        date,
        iso,
        dayNum: day,
        disabled: !clock.isClient || isPast || closed,
        reason,
      });
    }

    return cells;
  }, [viewMonth, today, clock.isClient]);

  const allSlots = useMemo(() => getSlotTimes(), []);
  const unavailableSlots = useMemo(
    () =>
      getUnavailableSlotsForDate(
        draft.dateISO,
        clock.todayISO,
        clock.currentHour,
      ),
    [draft.dateISO, clock.todayISO, clock.currentHour],
  );

  const breakdown = useMemo(
    () => calculateBookingBreakdown(draft),
    [draft],
  );

  const canGoPrevMonth = monthOffset > 0;

  const shiftMonth = (delta: number) => {
    setMonthOffset((prev) => Math.max(0, prev + delta));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (draft.name.trim().length < 2) {
      nextErrors.name = "Enter your full name (at least 2 characters).";
    }

    const phoneCheck = validateIndianPhone(draft.phone);
    if (!phoneCheck.valid) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number starting with 6–9.";
    }

    if (draft.vehicleModel.trim().length < 2) {
      nextErrors.vehicleModel = "Enter your car or bike model (e.g. Swift VXi).";
    }

    if (!draft.dateISO || draft.dateISO < todayISO) {
      nextErrors.dateISO = "Pick an open future date.";
    }

    if (!draft.slot || unavailableSlots.includes(draft.slot)) {
      nextErrors.slot = "Select an available time slot.";
    }

    if (draft.serviceMode === "doorstep" && draft.address.trim().length < 8) {
      nextErrors.address =
        "Enter your apartment name, flat/block, or street address for doorstep service.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await submitBooking();
      router.push("/booking/confirmed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[var(--accent)]">
            Book a bay or van
          </p>
          <HeadingTag
            id="booking-heading"
            className="mt-2 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[42px]"
          >
            Reserve your time slot, pay after inspection
          </HeadingTag>
          <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
            Zero advance needed. Closed {businessConfig.closedDayNames.join("s")}
            ; open {businessConfig.hours.summary}.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          data-testid="booking-form"
          className="mt-8 grid gap-6 lg:grid-cols-12"
        >
          {/* Left 7 cols: Date picker, slots, and vehicle/customer fields */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Calendar + Slot Grid */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Calendar
                    className="h-[18px] w-[18px] text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-display text-[18px] font-medium text-[var(--text-primary)]">
                    1. Pick an open date & slot
                  </h3>
                </div>
                <span className="text-[12px] text-[var(--text-muted)]">
                  Tuesdays closed
                </span>
              </div>

              {/* Month Header */}
              <div className="mt-5 flex items-center justify-between">
                <span className="font-display text-[15px] font-medium text-[var(--text-primary)]">
                  {MONTH_NAMES[viewMonth.month]} {viewMonth.year}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous month"
                    disabled={!canGoPrevMonth}
                    onClick={() => shiftMonth(-1)}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40 hover:bg-[var(--bg-raised)]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => shiftMonth(1)}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Weekday row */}
              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {WEEKDAY_HEADERS.map((wd) => (
                  <span
                    key={wd}
                    className="py-1 text-[12px] font-medium text-[var(--text-muted)]"
                  >
                    {wd}
                  </span>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="mt-1 grid grid-cols-7 gap-1">
                {calendarCells.map((cell) => {
                  if (!cell.date) {
                    return <div key={cell.iso} className="h-10" />;
                  }
                  const selected = draft.dateISO === cell.iso;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      disabled={cell.disabled}
                      data-testid={`calendar-day-${cell.iso}`}
                      aria-pressed={selected}
                      title={cell.reason || undefined}
                      onClick={() => {
                        updateDraft({ dateISO: cell.iso });
                        setErrors((prev) => ({ ...prev, dateISO: "", slot: "" }));
                      }}
                      className={`flex min-h-[44px] items-center justify-center rounded-lg font-mono-tabular text-[13px] transition-colors duration-150 ${
                        selected
                          ? "bg-[var(--accent)] font-medium text-white"
                          : cell.disabled
                            ? "cursor-not-allowed bg-[var(--bg-page)] text-[var(--text-muted)]/45 line-through"
                            : "bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                      }`}
                    >
                      <span>{cell.dayNum}</span>
                      <span className="sr-only">
                        {" "}
                        {MONTH_NAMES[viewMonth.month]} {viewMonth.year}
                        {cell.reason ? `, ${cell.reason}` : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.dateISO && (
                <p role="alert" className="mt-2 text-[13px] text-[var(--negative)]">
                  {errors.dateISO}
                </p>
              )}

              {/* Slot grid */}
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-4 w-4 text-[var(--text-secondary)]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[14px] font-medium text-[var(--text-primary)]">
                      Available slots on{" "}
                      <span className="font-mono-tabular">{draft.dateISO}</span>
                    </span>
                  </div>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    Greyed = booked
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {allSlots.map((slot) => {
                    const isUnavailable = unavailableSlots.includes(slot);
                    const isSelected = draft.slot === slot && !isUnavailable;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isUnavailable}
                        data-testid={`slot-${slot}`}
                        aria-pressed={isSelected}
                        onClick={() => {
                          updateDraft({ slot });
                          setErrors((prev) => ({ ...prev, slot: "" }));
                        }}
                        className={`min-h-[44px] rounded-lg border px-2 font-mono-tabular text-[13px] transition-colors duration-150 ${
                          isSelected
                            ? "border-[var(--accent)] bg-[var(--accent)] font-medium text-white"
                            : isUnavailable
                              ? "cursor-not-allowed border-transparent bg-[var(--bg-raised)] text-[var(--text-muted)]/55 line-through"
                              : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                        }`}
                      >
                        {formatSlotLabel(slot)}
                      </button>
                    );
                  })}
                </div>
                {errors.slot && (
                  <p role="alert" className="mt-2 text-[13px] text-[var(--negative)]">
                    {errors.slot}
                  </p>
                )}
              </div>
            </div>

            {/* 2. Vehicle, Package, Mode & Customer Details */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
              <h3 className="font-display text-[18px] font-medium text-[var(--text-primary)]">
                2. Vehicle & contact details
              </h3>

              {/* Vehicle type selector */}
              <div className="mt-5">
                <label className="block text-[13px] font-medium text-[var(--text-secondary)]">
                  Vehicle type
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {VEHICLE_OPTIONS.map((v) => {
                    const active = draft.vehicleType === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        data-testid={`booking-vehicle-${v}`}
                        aria-pressed={active}
                        onClick={() => updateDraft({ vehicleType: v })}
                        className={`min-h-[44px] rounded-lg border px-3 text-[14px] font-medium transition-colors duration-150 ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                        }`}
                      >
                        {VEHICLE_LABELS[v]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Package or Monthly Pass */}
              <div className="mt-5">
                <label className="block text-[13px] font-medium text-[var(--text-secondary)]">
                  Package
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {businessConfig.packages.map((pkg) => {
                    const active =
                      !draft.isMonthlyPass && draft.packageTier === pkg.tier;
                    return (
                      <button
                        key={pkg.tier}
                        type="button"
                        data-testid={`booking-package-${pkg.tier}`}
                        aria-pressed={active}
                        onClick={() =>
                          updateDraft({
                            packageTier: pkg.tier as PackageTier,
                            isMonthlyPass: false,
                          })
                        }
                        className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2 text-left transition-colors duration-150 ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                        }`}
                      >
                        <span className="text-[14px] font-medium">
                          {pkg.name}
                        </span>
                        <span className="font-mono-tabular text-[14px] font-medium text-[var(--text-primary)]">
                          {formatINR(pkg.prices[draft.vehicleType])}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    data-testid="booking-package-monthly"
                    aria-pressed={draft.isMonthlyPass}
                    onClick={() => updateDraft({ isMonthlyPass: true })}
                    className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2 text-left transition-colors duration-150 ${
                      draft.isMonthlyPass
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                    }`}
                  >
                    <span className="text-[14px] font-medium">
                      Monthly 4-Wash Pass
                    </span>
                    <span className="font-mono-tabular text-[14px] font-medium text-[var(--text-primary)]">
                      {formatINR(
                        businessConfig.monthlyPlan.prices[draft.vehicleType],
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Add-ons */}
              <div className="mt-5">
                <span className="block text-[13px] font-medium text-[var(--text-secondary)]">
                  Add-ons (optional)
                </span>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {businessConfig.addOns.map((addon) => {
                    const checked = draft.addOnIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        data-testid={`booking-addon-${addon.id}`}
                        onClick={() => toggleAddOn(addon.id)}
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors duration-150 ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                                : "border-[var(--border-strong)] bg-white"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={2} />}
                          </span>
                          <span className="font-medium">{addon.name}</span>
                        </span>
                        <span className="font-mono-tabular shrink-0 text-[var(--text-primary)]">
                          +{formatINR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* At-shop vs Doorstep */}
              <div className="mt-5">
                <span className="block text-[13px] font-medium text-[var(--text-secondary)]">
                  Where should we wash?
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="booking-mode-shop"
                    aria-pressed={draft.serviceMode === "shop"}
                    onClick={() => {
                      updateDraft({ serviceMode: "shop" });
                      setErrors((prev) => ({ ...prev, address: "" }));
                    }}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-lg border px-3 text-[14px] font-medium transition-colors duration-150 ${
                      draft.serviceMode === "shop"
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                    }`}
                  >
                    <Store className="h-4 w-4" strokeWidth={1.5} />
                    <span>At {businessConfig.area} bay</span>
                  </button>

                  <button
                    type="button"
                    data-testid="booking-mode-doorstep"
                    aria-pressed={draft.serviceMode === "doorstep"}
                    onClick={() => updateDraft({ serviceMode: "doorstep" })}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-lg border px-3 text-[14px] font-medium transition-colors duration-150 ${
                      draft.serviceMode === "doorstep"
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                    }`}
                  >
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                    <span>Doorstep van</span>
                  </button>
                </div>
              </div>

              {draft.serviceMode === "doorstep" && (
                <div className="mt-4">
                  <label
                    htmlFor="booking-address"
                    className="block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Doorstep apartment / street address
                  </label>
                  <textarea
                    id="booking-address"
                    rows={2}
                    value={draft.address}
                    onChange={(e) => {
                      updateDraft({ address: e.target.value });
                      if (errors.address) {
                        setErrors((prev) => ({ ...prev, address: "" }));
                      }
                    }}
                    placeholder="Flat 402, Skylark Residency, 100 Feet Rd, Indiranagar"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.address && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[13px] text-[var(--negative)]"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>
              )}

              {/* Customer Inputs */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Your name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    value={draft.name}
                    onChange={(e) => {
                      updateDraft({ name: e.target.value });
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: "" }));
                      }
                    }}
                    placeholder="Rohan Kulkarni"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      data-testid="error-name"
                      className="mt-1.5 text-[13px] text-[var(--negative)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Mobile number (India)
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={draft.phone}
                    onChange={(e) => {
                      updateDraft({ phone: e.target.value });
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: "" }));
                      }
                    }}
                    placeholder="98450 12345"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 font-mono-tabular text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      data-testid="error-phone"
                      className="mt-1.5 text-[13px] text-[var(--negative)]"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-model"
                    className="block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Vehicle make & model
                  </label>
                  <input
                    id="booking-model"
                    type="text"
                    value={draft.vehicleModel}
                    onChange={(e) => {
                      updateDraft({ vehicleModel: e.target.value });
                      if (errors.vehicleModel) {
                        setErrors((prev) => ({ ...prev, vehicleModel: "" }));
                      }
                    }}
                    placeholder={`e.g. ${VEHICLE_EXAMPLES[draft.vehicleType].split(",")[0]}`}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.vehicleModel && (
                    <p
                      role="alert"
                      data-testid="error-vehicleModel"
                      className="mt-1.5 text-[13px] text-[var(--negative)]"
                    >
                      {errors.vehicleModel}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[13px] font-medium text-[var(--text-secondary)]"
                  >
                    Notes for the bay team (optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={draft.notes}
                    onChange={(e) => updateDraft({ notes: e.target.value })}
                    placeholder="Pet hair on rear bench, basement B2"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Sticky Job Ticket / Price Total */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    Bay job ticket
                  </p>
                  <h3 className="mt-0.5 font-display text-[19px] font-medium text-[var(--text-primary)]">
                    Booking summary
                  </h3>
                </div>
                <span className="rounded-md bg-[var(--bg-raised)] px-2.5 py-1 font-mono-tabular text-[12px] text-[var(--text-secondary)]">
                  {VEHICLE_LABELS[draft.vehicleType]}
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-[14px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--text-secondary)]">Date & slot</dt>
                  <dd className="font-mono-tabular font-medium text-[var(--text-primary)]">
                    {draft.dateISO} ·{" "}
                    {draft.slot ? formatSlotLabel(draft.slot) : "Select slot"}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[var(--text-secondary)]">Service mode</dt>
                  <dd className="font-medium text-[var(--text-primary)]">
                    {draft.serviceMode === "doorstep"
                      ? "Doorstep van"
                      : `${businessConfig.area} bay`}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                  <dt className="text-[var(--text-secondary)]">
                    {draft.isMonthlyPass
                      ? businessConfig.monthlyPlan.name
                      : businessConfig.packages.find(
                          (p) => p.tier === draft.packageTier,
                        )?.name}
                  </dt>
                  <dd className="font-mono-tabular font-medium text-[var(--text-primary)]">
                    {formatINR(breakdown.basePrice)}
                  </dd>
                </div>

                {draft.addOnIds.map((id) => {
                  const addon = businessConfig.addOns.find((a) => a.id === id);
                  if (!addon) return null;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <dt className="text-[var(--text-secondary)]">
                        + {addon.name}
                      </dt>
                      <dd className="font-mono-tabular text-[var(--text-primary)]">
                        {formatINR(addon.price)}
                      </dd>
                    </div>
                  );
                })}

                {draft.serviceMode === "doorstep" && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--text-secondary)]">
                      Doorstep RO van setup
                    </dt>
                    <dd className="font-mono-tabular text-[var(--text-primary)]">
                      {breakdown.doorstepFee === 0
                        ? "Waived"
                        : formatINR(breakdown.doorstepFee)}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex items-baseline justify-between border-t border-[var(--border-hairline)] pt-5">
                <div>
                  <p className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Estimated total
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    Pay at walkaround (UPI, card, cash)
                  </p>
                </div>

                <span
                  data-testid="booking-live-total"
                  className="font-mono-tabular text-[32px] font-medium leading-none text-[var(--text-primary)] transition-transform duration-150"
                >
                  {formatINR(breakdown.totalPrice)}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="booking-submit"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--accent)] px-5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? "Reserving slot..." : "Reserve Slot"}
              </button>

              <p className="mt-3 text-center text-[12px] text-[var(--text-muted)]">
                Free reschedule or cancel up to 2 hours before your slot
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
