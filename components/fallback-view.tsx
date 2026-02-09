"use client";

import { useState, useMemo, useCallback } from "react";
import type { EmergencyNumbers, CountryOption } from "@/lib/types";
import { SearchBar } from "./search-bar";
import { LocateButton } from "./locate-button";
import { EmergencyDialog } from "./emergency-dialog";
import { Footer } from "./footer";
import emergencyData from "@/data/emergency-numbers.json";

const data = emergencyData as EmergencyNumbers;

export function FallbackView() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const countries = useMemo<CountryOption[]>(() => {
    return Object.entries(data)
      .map(([iso, info]) => ({ iso, name: info.country }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const selectCountry = useCallback((iso: string) => {
    setSelectedCountry(iso);
    setIsPanelOpen(true);
  }, []);

  const handleLocated = useCallback(
    (isoCode: string) => {
      selectCountry(isoCode);
    },
    [selectCountry]
  );

  return (
    <div className="flex h-dvh flex-col bg-[#050505]">
      {/* Header */}
      <div className="shrink-0 border-b border-white/5 p-4 pt-6">
        <h1 className="mb-4 text-center text-xl font-bold text-white">
          Mayday<span className="text-accent">Map</span>
        </h1>
        <div className="mx-auto flex max-w-md items-center gap-3">
          <SearchBar countries={countries} onSelect={selectCountry} />
          <LocateButton onLocated={handleLocated} />
        </div>
      </div>

      {/* Country list */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto grid max-w-2xl gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map(({ iso, name }) => (
            <button
              key={iso}
              onClick={() => selectCountry(iso)}
              className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                selectedCountry === iso
                  ? "border-accent/50 bg-accent/10"
                  : "border-white/5 bg-white/[0.02] hover:bg-white/5"
              }`}
            >
              <span className="font-mono text-xs text-accent">{iso}</span>
              <span className="text-sm text-white/80">{name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Emergency Dialog */}
      <EmergencyDialog
        data={selectedCountry ? data[selectedCountry] ?? null : null}
        isoCode={selectedCountry}
        isOpen={isPanelOpen}
        onClose={() => {
          setIsPanelOpen(false);
          setSelectedCountry(null);
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
