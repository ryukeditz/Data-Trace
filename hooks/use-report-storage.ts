"use client";

import type { ScanReport } from "@/utils/security/types";

const STORAGE_KEY = "datatrace:last-report";
const REPORT_EVENT = "datatrace-report-change";

function emitReportEvent() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(REPORT_EVENT));
}

export function saveReport(report: ScanReport) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(report));
  emitReportEvent();
}

export function readReport() {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = window.sessionStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as ScanReport;
  } catch {
    window.sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function clearReport() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(STORAGE_KEY);
  emitReportEvent();
}

export function subscribeToReportStorage(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = () => onStoreChange();

  window.addEventListener(REPORT_EVENT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(REPORT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
