"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import type { EmergencyNumbers } from "@/lib/types";
import { getIsoCode, buildCountryList, getFeatureCentroid, explodeMultiPolygons } from "@/lib/countries";
import { SearchBar } from "./search-bar";
import { LocateButton } from "./locate-button";
import { EmergencyDialog } from "./emergency-dialog";
import { Footer } from "./footer";
import emergencyData from "@/data/emergency-numbers.json";

const ACCENT_COLOR = "#ff6b35";

export function GlobeClient() {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [geoJson, setGeoJson] = useState<GeoJSON.FeatureCollection | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedDisplayName, setSelectedDisplayName] = useState<string | null>(null);
  const [selectedTerritoryIso, setSelectedTerritoryIso] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const data = emergencyData as EmergencyNumbers;

  // Load GeoJSON
  useEffect(() => {
    fetch("/data/ne_110m_admin_0_countries.geojson")
      .then((res) => res.json())
      .then((json: GeoJSON.FeatureCollection) =>
        setGeoJson(explodeMultiPolygons(json))
      );
  }, []);

  // Track window size
  useEffect(() => {
    function handleResize() {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Configure globe on mount
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.4;
    globe.controls().enableZoom = true;

    // Initial camera position
    globe.pointOfView({ lat: 20, lng: 0, altitude: 2.5 });
  }, [geoJson]);

  const countries = useMemo(
    () => (geoJson ? buildCountryList(geoJson) : []),
    [geoJson]
  );

  const navigateToCountry = useCallback(
    (isoCode: string, displayName?: string, territoryIso?: string, clickedFeature?: GeoJSON.Feature) => {
      if (!geoJson || !globeRef.current) return;

      const feature = clickedFeature ?? geoJson.features.find((f) => {
        if (!f.properties) return false;
        return getIsoCode(f.properties as Record<string, unknown>) === isoCode;
      });

      if (feature) {
        const centroid = getFeatureCentroid(feature);
        const globe = globeRef.current;
        globe.controls().autoRotate = false;
        globe.pointOfView(
          { lat: centroid.lat, lng: centroid.lng, altitude: 1.8 },
          1000
        );
      }

      setSelectedCountry(isoCode);
      setSelectedDisplayName(displayName ?? null);
      setSelectedTerritoryIso(territoryIso ?? null);
      setIsPanelOpen(true);
    },
    [geoJson]
  );

  const handlePolygonClick = useCallback(
    (polygon: object) => {
      const feature = polygon as GeoJSON.Feature;
      if (!feature.properties) return;
      const iso = getIsoCode(feature.properties as Record<string, unknown>);
      const territoryIso = feature.properties._territoryIso as string | undefined;
      const displayName = feature.properties._displayName as string | undefined;
      if (territoryIso && data[territoryIso]) {
        navigateToCountry(territoryIso, displayName, territoryIso, feature);
      } else if (iso && data[iso]) {
        navigateToCountry(iso, displayName, territoryIso, feature);
      }
    },
    [navigateToCountry, data]
  );

  const handlePolygonHover = useCallback(
    (polygon: object | null) => {
      if (!polygon) {
        setHoveredCountry(null);
        return;
      }
      const feature = polygon as GeoJSON.Feature;
      if (!feature.properties) return;
      const territoryIso = feature.properties._territoryIso as string | undefined;
      const iso = getIsoCode(feature.properties as Record<string, unknown>);
      setHoveredCountry(territoryIso ?? iso);
    },
    []
  );

  const getPolygonCapColor = useCallback(
    (polygon: object) => {
      const feature = polygon as GeoJSON.Feature;
      if (!feature.properties) return "rgba(0, 0, 0, 0)";
      const territoryIso = feature.properties._territoryIso as string | undefined;
      const iso = getIsoCode(feature.properties as Record<string, unknown>);
      const polyId = territoryIso ?? iso;
      const selectedId = selectedTerritoryIso ?? selectedCountry;
      if (polyId && polyId === selectedId) return "rgba(255, 107, 53, 0.5)";
      if (polyId && polyId === hoveredCountry) return "rgba(255, 107, 53, 0.25)";
      return "rgba(255, 255, 255, 0.05)";
    },
    [selectedCountry, selectedTerritoryIso, hoveredCountry]
  );

  const getPolygonSideColor = useCallback(
    (polygon: object) => {
      const feature = polygon as GeoJSON.Feature;
      if (!feature.properties) return "rgba(0, 0, 0, 0)";
      const territoryIso = feature.properties._territoryIso as string | undefined;
      const iso = getIsoCode(feature.properties as Record<string, unknown>);
      const polyId = territoryIso ?? iso;
      const selectedId = selectedTerritoryIso ?? selectedCountry;
      if (polyId && polyId === selectedId) return "rgba(255, 107, 53, 0.3)";
      return "rgba(255, 255, 255, 0.03)";
    },
    [selectedCountry, selectedTerritoryIso]
  );

  const getPolygonStrokeColor = useCallback(() => {
    return "rgba(255, 255, 255, 0.08)";
  }, []);

  const handleLocated = useCallback(
    (isoCode: string, lat: number, lng: number) => {
      if (!globeRef.current) return;
      const globe = globeRef.current;
      globe.controls().autoRotate = false;
      globe.pointOfView({ lat, lng, altitude: 1.8 }, 1000);
      setSelectedCountry(isoCode);
      setIsPanelOpen(true);
    },
    []
  );

  const handleClosePanel = useCallback(() => {
    setIsPanelOpen(false);
    setSelectedCountry(null);
    setSelectedDisplayName(null);
    setSelectedTerritoryIso(null);
  }, []);

  const selectedData = useMemo(() => {
    if (!selectedCountry) return null;
    if (selectedTerritoryIso && data[selectedTerritoryIso]) return data[selectedTerritoryIso];
    return data[selectedCountry] ?? null;
  }, [selectedCountry, selectedTerritoryIso, data]);

  const getPolygonLabel = useCallback(
    (polygon: object) => {
      const feature = polygon as GeoJSON.Feature;
      if (!feature.properties) return "";
      const iso = getIsoCode(feature.properties as Record<string, unknown>);
      const name = (feature.properties._displayName || feature.properties.NAME || feature.properties.ADMIN || "") as string;
      const territoryIso = feature.properties._territoryIso as string | undefined;
      const hasData = (territoryIso && data[territoryIso]) || (iso && data[iso]);
      if (hasData) {
        return `<div style="background:rgba(0,0,0,0.8);padding:8px 12px;border-radius:8px;font-size:14px;color:#fff;border:1px solid rgba(255,255,255,0.1)"><b>${name}</b><br/><span style="color:${ACCENT_COLOR};font-size:12px">Click for emergency numbers</span></div>`;
      }
      if (!name) return "";
      return `<div style="background:rgba(0,0,0,0.8);padding:8px 12px;border-radius:8px;font-size:14px;color:#fff;border:1px solid rgba(255,255,255,0.1)"><b>${name}</b></div>`;
    },
    [data]
  );

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#050505]">
      {/* Globe */}
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        polygonsData={geoJson?.features || []}
        polygonCapColor={getPolygonCapColor}
        polygonSideColor={getPolygonSideColor}
        polygonStrokeColor={getPolygonStrokeColor}
        polygonAltitude={(d) => {
          const feature = d as GeoJSON.Feature;
          if (!feature.properties) return 0.01;
          const territoryIso = feature.properties._territoryIso as string | undefined;
          const iso = getIsoCode(feature.properties as Record<string, unknown>);
          const polyId = territoryIso ?? iso;
          const selectedId = selectedTerritoryIso ?? selectedCountry;
          return polyId && polyId === selectedId ? 0.02 : 0.01;
        }}
        polygonLabel={getPolygonLabel}
        onPolygonClick={handlePolygonClick}
        onPolygonHover={handlePolygonHover}
        atmosphereColor={ACCENT_COLOR}
        atmosphereAltitude={0.2}
        animateIn={true}
        // @ts-expect-error — clickAfterDrag exists on the underlying globe.gl
        // instance but is missing from react-globe.gl's type definitions
        clickAfterDrag={true}
      />

      {/* UI Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* Top bar: search + locate */}
        <div className="pointer-events-auto flex items-center justify-center gap-3 p-4 pt-6">
          <SearchBar countries={countries} onSelect={navigateToCountry} />
          <LocateButton onLocated={handleLocated} />
        </div>
      </div>

      {/* Emergency Dialog */}
      <EmergencyDialog
        data={selectedData}
        isoCode={selectedTerritoryIso ?? selectedCountry}
        countryName={selectedDisplayName}
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
