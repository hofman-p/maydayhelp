"use client";

import { useState } from "react";
import { toast } from "sonner";
import { getUserLocation } from "@/lib/geolocation";

interface LocateButtonProps {
  onLocated: (isoCode: string, lat: number, lng: number) => void;
}

export function LocateButton({ onLocated }: LocateButtonProps) {
  const [isLocating, setIsLocating] = useState(false);

  async function handleClick() {
    setIsLocating(true);

    try {
      const result = await getUserLocation();
      if (result.isoCode) {
        onLocated(result.isoCode, result.lat, result.lng);
      } else {
        toast.error("Could not determine country.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Location failed.");
    } finally {
      setIsLocating(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLocating}
      aria-label="Detect my location"
      className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white/80 shadow-lg shadow-black/30 backdrop-blur-md transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
    >
      {isLocating ? (
        <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      )}
    </button>
  );
}
