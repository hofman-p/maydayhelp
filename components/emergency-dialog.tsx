"use client";

import { useState, useEffect } from "react";
import type { EmergencyData } from "@/lib/types";
import { EmergencyNumber } from "./emergency-number";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

interface EmergencyDialogProps {
  data: EmergencyData | null;
  isoCode: string | null;
  countryName?: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EmergencyDialog({
  data,
  isoCode,
  countryName,
  isOpen,
  onClose,
}: EmergencyDialogProps) {
  if (!data || !isoCode) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-label={`Emergency numbers for ${countryName ?? data.country}`}>
        <DialogHeader>
          <p className="font-mono text-xs font-medium tracking-widest text-accent">
            {isoCode}
          </p>
          <DialogTitle>{countryName ?? data.country}</DialogTitle>
          <DialogDescription>Emergency Contact Numbers</DialogDescription>
        </DialogHeader>

        <EmergencyNumbers data={data} />

        {data.notes && (
          <div className="mt-4 flex gap-3 rounded-xl border border-accent/20 bg-accent/5 p-3">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="mt-0.5 size-5 shrink-0 text-accent"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
              />
            </svg>
            <p className="text-sm leading-relaxed text-white/60">{data.notes}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Ignore taps for a moment after opening, so the tap that selected the
// country on the globe can't land on a phone link. Remounts on every open.
function EmergencyNumbers({ data }: { data: EmergencyData }) {
  const [interactable, setInteractable] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setInteractable(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="mt-4 flex flex-col gap-3"
      style={interactable ? undefined : { pointerEvents: "none" }}
    >
      <EmergencyNumber service="police" number={data.police} />
      <EmergencyNumber service="fire" number={data.fire} />
      <EmergencyNumber service="medical" number={data.medical} />
    </div>
  );
}
