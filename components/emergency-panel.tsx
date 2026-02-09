"use client";

import { useEffect, useRef, useCallback } from "react";
import type { EmergencyData } from "@/lib/types";
import { EmergencyNumber } from "./emergency-number";

interface EmergencyPanelProps {
  data: EmergencyData | null;
  isoCode: string | null;
  countryName?: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EmergencyPanel({
  data,
  isoCode,
  countryName,
  isOpen,
  onClose,
}: EmergencyPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Focus trap
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      closeButtonRef.current?.focus();
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !data || !isoCode) return null;

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        className="fixed inset-0 z-40 bg-black/40 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-label={`Emergency numbers for ${countryName ?? data.country}`}
        aria-modal="true"
        className={`
          fixed z-50 overflow-y-auto bg-[#111] shadow-2xl
          transition-transform duration-300 ease-out
          motion-reduce:transition-none

          /* Mobile: bottom sheet */
          inset-x-0 bottom-0 max-h-[70dvh] rounded-t-2xl

          /* Desktop: right panel */
          md:inset-y-0 md:right-0 md:left-auto md:w-[400px] md:max-h-none md:rounded-t-none md:rounded-l-2xl
        `}
      >
        {/* Drag indicator (mobile) */}
        <div className="flex justify-center pt-3 md:hidden">
          <div className="h-1 w-10 rounded-full bg-white/20" />
        </div>

        <div className="p-6">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-accent">{isoCode}</p>
              <h2 className="text-2xl font-bold text-white">{countryName ?? data.country}</h2>
            </div>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close emergency numbers panel"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Emergency numbers */}
          <div className="flex flex-col gap-3">
            <EmergencyNumber service="police" number={data.police} />
            <EmergencyNumber service="fire" number={data.fire} />
            <EmergencyNumber service="medical" number={data.medical} />
          </div>

          {/* Notes */}
          {data.notes && (
            <p className="mt-4 rounded-lg bg-white/5 p-3 text-sm text-white/60">
              {data.notes}
            </p>
          )}

          {/* Disclaimer */}
          <p className="mt-6 text-xs text-white/30">
            Data is provided for reference only. Always verify local emergency
            numbers when traveling. If unsure, try 112 (international standard).
          </p>
        </div>
      </div>
    </>
  );
}
