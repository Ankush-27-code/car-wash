"use client";

import { useSyncExternalStore } from "react";
import { toLocalDateISO } from "@/config/business";

export interface ClientClockSnapshot {
  isClient: boolean;
  year: number;
  month: number;
  day: number;
  todayISO: string;
  currentHour: number;
}

const SERVER_SNAPSHOT: ClientClockSnapshot = {
  isClient: false,
  year: 2026,
  month: 11,
  day: 1,
  todayISO: "",
  currentHour: -1,
};

let cachedClientKey = "";
let cachedClientSnapshot: ClientClockSnapshot | null = null;

function subscribeNoop() {
  return () => {};
}

function getClientSnapshot(): ClientClockSnapshot {
  const now = new Date();
  const todayISO = toLocalDateISO(now);
  const currentHour = now.getHours();
  const key = `${todayISO}-${currentHour}`;
  if (cachedClientSnapshot && cachedClientKey === key) {
    return cachedClientSnapshot;
  }
  cachedClientKey = key;
  cachedClientSnapshot = {
    isClient: true,
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate(),
    todayISO,
    currentHour,
  };
  return cachedClientSnapshot;
}

function getServerSnapshot(): ClientClockSnapshot {
  return SERVER_SNAPSHOT;
}

export function useClientClock(): ClientClockSnapshot {
  return useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
}
