"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  businessConfig,
  formatSlotLabel,
  getNextOpenDateISO,
  getSlotTimes,
  getUnavailableSlotsForDate,
  PackageTier,
  ServiceMode,
  toLocalDateISO,
  VEHICLE_LABELS,
  VehicleType,
} from "@/config/business";
import { useClientClock } from "@/hooks/useClientClock";

export interface BookingDraft {
  name: string;
  phone: string;
  vehicleType: VehicleType;
  vehicleModel: string;
  packageTier: PackageTier;
  isMonthlyPass: boolean;
  addOnIds: string[];
  serviceMode: ServiceMode;
  address: string;
  dateISO: string;
  slot: string;
  notes: string;
}

export interface BookingRecord extends BookingDraft {
  bookingId: string;
  createdAtISO: string;
  basePrice: number;
  addOnsPrice: number;
  doorstepFee: number;
  totalPrice: number;
}

/**
 * Adapter interface so the local store can later connect to Google Calendar,
 * Supabase, or a Next.js Route Handler without changing form components.
 */
export interface BookingBackendAdapter {
  getUnavailableSlots: (dateISO: string) => Promise<string[]>;
  submitBooking: (record: BookingRecord) => Promise<BookingRecord>;
}

const localBookingAdapter: BookingBackendAdapter = {
  async getUnavailableSlots(dateISO: string) {
    return getUnavailableSlotsForDate(dateISO);
  },
  async submitBooking(record: BookingRecord) {
    return record;
  },
};

const STORAGE_KEY = "bay4_latest_booking_v1";
const STORAGE_EVENT = "bay4-booking-storage";

let cachedRaw: string | null = null;
let cachedParsed: BookingRecord | null = null;

function subscribeBookingStorage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

function getBookingSnapshot(): BookingRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedParsed = null;
      return null;
    }
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    cachedParsed = JSON.parse(raw) as BookingRecord;
    return cachedParsed;
  } catch {
    return null;
  }
}

function getBookingServerSnapshot(): BookingRecord | null {
  return null;
}

export function calculateBookingBreakdown(draft: Pick<
  BookingDraft,
  "vehicleType" | "packageTier" | "isMonthlyPass" | "addOnIds" | "serviceMode"
>): {
  basePrice: number;
  addOnsPrice: number;
  doorstepFee: number;
  totalPrice: number;
} {
  let basePrice = 0;
  if (draft.isMonthlyPass) {
    basePrice = businessConfig.monthlyPlan.prices[draft.vehicleType];
  } else {
    const pkg =
      businessConfig.packages.find((p) => p.tier === draft.packageTier) ??
      businessConfig.packages[0];
    basePrice = pkg.prices[draft.vehicleType];
  }

  const addOnsPrice = draft.addOnIds.reduce((sum, id) => {
    const found = businessConfig.addOns.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const waivesDoorstep = draft.isMonthlyPass || draft.packageTier === "ultimate";
  const doorstepFee =
    draft.serviceMode === "doorstep" && !waivesDoorstep
      ? businessConfig.doorstepFee
      : 0;

  return {
    basePrice,
    addOnsPrice,
    doorstepFee,
    totalPrice: basePrice + addOnsPrice + doorstepFee,
  };
}

export function buildWhatsAppBookingUrl(booking: BookingRecord): string {
  const pkgLabel = booking.isMonthlyPass
    ? businessConfig.monthlyPlan.name
    : (businessConfig.packages.find((p) => p.tier === booking.packageTier)?.name ??
        booking.packageTier);

  const addOnNames = booking.addOnIds
    .map((id) => businessConfig.addOns.find((a) => a.id === id)?.name)
    .filter(Boolean) as string[];

  const lines = [
    `Hi ${businessConfig.name}, please confirm my booking:`,
    `Booking Ref: ${booking.bookingId}`,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Vehicle: ${VEHICLE_LABELS[booking.vehicleType]} — ${booking.vehicleModel}`,
    `Package: ${pkgLabel}`,
    `Add-ons: ${addOnNames.length > 0 ? addOnNames.join(", ") : "None"}`,
    `Mode: ${booking.serviceMode === "doorstep" ? `Doorstep (${booking.address})` : `At Shop (${businessConfig.shortAddress})`}`,
    `Date & Slot: ${booking.dateISO} at ${formatSlotLabel(booking.slot)}`,
    `Estimated Total: ₹${booking.totalPrice.toLocaleString("en-IN")}`,
  ];

  if (booking.notes.trim()) {
    lines.push(`Notes: ${booking.notes.trim()}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${text}`;
}

function getDefaultDraft(): BookingDraft {
  return {
    name: "",
    phone: "",
    vehicleType: "hatchback",
    vehicleModel: "",
    packageTier: "premium",
    isMonthlyPass: false,
    addOnIds: [],
    serviceMode: "shop",
    address: "",
    dateISO: "",
    slot: "",
    notes: "",
  };
}

interface BookingContextValue {
  draft: BookingDraft;
  latestBooking: BookingRecord | null;
  pricingVehicleTab: VehicleType;
  setPricingVehicleTab: (vehicle: VehicleType) => void;
  updateDraft: (patch: Partial<BookingDraft>) => void;
  toggleAddOn: (addOnId: string) => void;
  prefillFromPackage: (params: {
    vehicleType: VehicleType;
    packageTier?: PackageTier;
    isMonthlyPass?: boolean;
  }) => void;
  submitBooking: () => Promise<BookingRecord>;
  resetDraft: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const clock = useClientClock();
  const [rawDraft, setDraft] = useState<BookingDraft>(() => getDefaultDraft());
  const [pricingVehicleTab, setPricingVehicleTab] =
    useState<VehicleType>("hatchback");
  const latestBooking = useSyncExternalStore(
    subscribeBookingStorage,
    getBookingSnapshot,
    getBookingServerSnapshot,
  );

  const defaultClientDate = useMemo(() => {
    if (!clock.isClient) return "";
    return getNextOpenDateISO(
      new Date(clock.year, clock.month, clock.day),
      clock.todayISO,
      clock.currentHour,
    );
  }, [clock]);

  const draft = useMemo<BookingDraft>(() => {
    const resolvedDate = rawDraft.dateISO || defaultClientDate;
    let resolvedSlot = rawDraft.slot;
    if (!resolvedSlot && resolvedDate) {
      const unavailable = getUnavailableSlotsForDate(
        resolvedDate,
        clock.todayISO,
        clock.currentHour,
      );
      resolvedSlot =
        getSlotTimes().find((s) => !unavailable.includes(s)) ?? "";
    }
    return {
      ...rawDraft,
      dateISO: resolvedDate,
      slot: resolvedSlot,
    };
  }, [rawDraft, defaultClientDate, clock.todayISO, clock.currentHour]);

  const updateDraft = useCallback(
    (patch: Partial<BookingDraft>) => {
      setDraft((prev) => {
        const currentDate = prev.dateISO || defaultClientDate;
        const next = { ...prev, ...patch };
        if (patch.dateISO && patch.dateISO !== currentDate) {
          const unavailable = getUnavailableSlotsForDate(
            patch.dateISO,
            clock.todayISO,
            clock.currentHour,
          );
          if (!next.slot || unavailable.includes(next.slot)) {
            const fallback = getSlotTimes().find(
              (s) => !unavailable.includes(s),
            );
            next.slot = fallback ?? "";
          }
        }
        return next;
      });
    },
    [defaultClientDate, clock.todayISO, clock.currentHour],
  );

  const toggleAddOn = useCallback((addOnId: string) => {
    setDraft((prev) => {
      const exists = prev.addOnIds.includes(addOnId);
      return {
        ...prev,
        addOnIds: exists
          ? prev.addOnIds.filter((id) => id !== addOnId)
          : [...prev.addOnIds, addOnId],
      };
    });
  }, []);

  const prefillFromPackage = useCallback(
    ({
      vehicleType,
      packageTier,
      isMonthlyPass = false,
    }: {
      vehicleType: VehicleType;
      packageTier?: PackageTier;
      isMonthlyPass?: boolean;
    }) => {
      setPricingVehicleTab(vehicleType);
      setDraft((prev) => ({
        ...prev,
        vehicleType,
        packageTier: packageTier ?? prev.packageTier,
        isMonthlyPass,
      }));
    },
    [],
  );

  const submitBooking = useCallback(async () => {
    const now = new Date();
    const nowToday = toLocalDateISO(now);
    const nowHour = now.getHours();
    const resolvedDate =
      draft.dateISO || getNextOpenDateISO(now, nowToday, nowHour);
    const unavailable = getUnavailableSlotsForDate(
      resolvedDate,
      nowToday,
      nowHour,
    );
    const resolvedSlot =
      draft.slot && !unavailable.includes(draft.slot)
        ? draft.slot
        : (getSlotTimes().find((s) => !unavailable.includes(s)) ?? "09:00");

    const finalDraft: BookingDraft = {
      ...draft,
      dateISO: resolvedDate,
      slot: resolvedSlot,
    };

    const breakdown = calculateBookingBreakdown(finalDraft);
    const shortRand = String(Math.floor(1000 + Math.random() * 9000));
    const record: BookingRecord = {
      ...finalDraft,
      bookingId: `BAY4-${shortRand}`,
      createdAtISO: now.toISOString(),
      ...breakdown,
    };

    const saved = await localBookingAdapter.submitBooking(record);
    try {
      const serialized = JSON.stringify(saved);
      cachedRaw = serialized;
      cachedParsed = saved;
      window.sessionStorage.setItem(STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage write failures
    }
    return saved;
  }, [draft]);

  const resetDraft = useCallback(() => {
    setDraft(getDefaultDraft());
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({
      draft,
      latestBooking,
      pricingVehicleTab,
      setPricingVehicleTab,
      updateDraft,
      toggleAddOn,
      prefillFromPackage,
      submitBooking,
      resetDraft,
    }),
    [
      draft,
      latestBooking,
      pricingVehicleTab,
      updateDraft,
      toggleAddOn,
      prefillFromPackage,
      submitBooking,
      resetDraft,
    ],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBookingStore(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookingStore must be used inside BookingProvider");
  }
  return ctx;
}
