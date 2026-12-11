"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { PackageTier, VehicleType } from "@/config/business";
import { useBookingStore } from "@/store/bookingStore";

const VALID_VEHICLES: VehicleType[] = ["hatchback", "sedan", "suv", "bike"];
const VALID_PACKAGES: PackageTier[] = ["basic", "premium", "ultimate"];

export function BookingQuerySync() {
  const searchParams = useSearchParams();
  const { prefillFromPackage } = useBookingStore();

  useEffect(() => {
    const vehicleParam = searchParams.get("vehicle") as VehicleType | null;
    const packageParam = searchParams.get("package") as PackageTier | null;
    const monthlyParam = searchParams.get("monthly");

    if (
      (vehicleParam && VALID_VEHICLES.includes(vehicleParam)) ||
      (packageParam && VALID_PACKAGES.includes(packageParam)) ||
      monthlyParam === "1"
    ) {
      prefillFromPackage({
        vehicleType:
          vehicleParam && VALID_VEHICLES.includes(vehicleParam)
            ? vehicleParam
            : "hatchback",
        packageTier:
          packageParam && VALID_PACKAGES.includes(packageParam)
            ? packageParam
            : undefined,
        isMonthlyPass: monthlyParam === "1",
      });
    }
  }, [searchParams, prefillFromPackage]);

  return null;
}
