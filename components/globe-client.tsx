"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import * as THREE from "three";
import Globe, { type GlobeMethods } from "react-globe.gl";
import type { EmergencyNumbers } from "@/lib/types";
import { getIsoCode, buildCountryList, getFeatureCentroid, explodeMultiPolygons } from "@/lib/countries";
import { SearchBar } from "./search-bar";
import { LocateButton } from "./locate-button";
import { EmergencyDialog } from "./emergency-dialog";
import { FallbackView } from "./fallback-view";
import { Footer } from "./footer";
import emergencyData from "@/data/emergency-numbers.json";

const ACCENT_COLOR = "#ff6b35";

export function GlobeClient() {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const isDraggingRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isTouchDeviceRef = useRef(false);
  const [geoJson, setGeoJson] = useState<GeoJSON.FeatureCollection | null>(null);
  const [geoStatus, setGeoStatus] = useState<"loading" | "ready" | "error">("loading");
  const [showHint, setShowHint] = useState(true);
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
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((json: GeoJSON.FeatureCollection) => {
        setGeoJson(explodeMultiPolygons(json));
        setGeoStatus("ready");
      })
      .catch(() => {
        setGeoStatus("error");
      });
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

  // Auto-dismiss hint after 5 seconds
  useEffect(() => {
    if (!showHint || geoStatus !== "ready") return;
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, [showHint, geoStatus]);

  // Configure globe on mount
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.4;
    globe.controls().enableZoom = true;

    // 2-light rig: ambient fill + hemisphere gradient (no directional to avoid hotspot)
    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    const hemisphere = new THREE.HemisphereLight(0xdce8ff, 0x8b7355, 0.9);
    globe.lights([ambient, hemisphere]);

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

      const feature = clickedFeature ?? (
        geoJson.features.find((f) => {
          if (!f.properties) return false;
          return getIsoCode(f.properties as Record<string, unknown>) === isoCode
            && !f.properties._isDistinctTerritory;
        }) ?? geoJson.features.find((f) => {
          if (!f.properties) return false;
          return getIsoCode(f.properties as Record<string, unknown>) === isoCode;
        }) ?? geoJson.features.find((f) => {
          if (!f.properties) return false;
          return f.properties._territoryIso === isoCode;
        })
      );

      if (feature) {
        const centroid = getFeatureCentroid(feature);
        const globe = globeRef.current;
        globe.controls().autoRotate = false;
        globe.pointOfView(
          { lat: centroid.lat, lng: centroid.lng, altitude: 1.8 },
          1000
        );
      }

      // When matched by territory ISO (e.g. search selected "French Guiana" → "GF"),
      // resolve the parent ISO for emergency data lookup
      const resolvedTerritoryIso = territoryIso
        ?? (feature?.properties?._isDistinctTerritory ? isoCode : null);
      const resolvedCountry = resolvedTerritoryIso && !territoryIso && feature
        ? getIsoCode(feature.properties as Record<string, unknown>) ?? isoCode
        : isoCode;
      const resolvedDisplayName = displayName
        ?? (feature?.properties?._displayName as string | undefined) ?? null;

      setSelectedCountry(resolvedCountry);
      setSelectedDisplayName(resolvedDisplayName);
      setSelectedTerritoryIso(resolvedTerritoryIso ?? null);
      setIsPanelOpen(true);
      setShowHint(false);
    },
    [geoJson]
  );

  const handlePolygonClick = useCallback(
    (polygon: object) => {
      if (isDraggingRef.current) return;
      setHoveredCountry(null);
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
      if (isDraggingRef.current) {
        setHoveredCountry(null);
        return;
      }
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
      if (polyId && polyId === selectedId) return "rgba(255, 107, 53, 0.6)";
      if (polyId && polyId === hoveredCountry) return "rgba(255, 107, 53, 0.35)";
      return "rgba(200, 200, 255, 0.08)";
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
      if (polyId && polyId === selectedId) return "rgba(255, 107, 53, 0.4)";
      return "rgba(255, 255, 255, 0.06)";
    },
    [selectedCountry, selectedTerritoryIso]
  );

  const getPolygonStrokeColor = useCallback(() => {
    return "rgba(255, 255, 255, 0.15)";
  }, []);

  const handleLocated = useCallback(
    (isoCode: string, lat: number, lng: number) => {
      if (!globeRef.current) return;
      const globe = globeRef.current;
      globe.controls().autoRotate = false;
      globe.pointOfView({ lat, lng, altitude: 1.8 }, 1000);
      setSelectedCountry(isoCode);
      setSelectedDisplayName(null);
      setSelectedTerritoryIso(null);
      setIsPanelOpen(true);
    },
    []
  );

  const handleClosePanel = useCallback(() => {
    setIsPanelOpen(false);
    setSelectedCountry(null);
    setSelectedDisplayName(null);
    setSelectedTerritoryIso(null);
    setHoveredCountry(null);
  }, []);

  const selectedData = useMemo(() => {
    if (!selectedCountry) return null;
    if (selectedTerritoryIso && data[selectedTerritoryIso]) return data[selectedTerritoryIso];
    return data[selectedCountry] ?? null;
  }, [selectedCountry, selectedTerritoryIso, data]);

  const getPolygonLabel = useCallback(
    (polygon: object) => {
      if (isTouchDeviceRef.current) return "";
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

  if (geoStatus === "error") return <FallbackView />;

  return (
    <div
      className="relative h-dvh w-full overflow-hidden bg-[#050505]"
      onTouchStart={(e) => {
        const touch = e.touches[0];
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        isDraggingRef.current = false;
        isTouchDeviceRef.current = true;
      }}
      onTouchMove={(e) => {
        if (!touchStartRef.current) return;
        const touch = e.touches[0];
        const dx = touch.clientX - touchStartRef.current.x;
        const dy = touch.clientY - touchStartRef.current.y;
        if (dx * dx + dy * dy > 100) {
          isDraggingRef.current = true;
          setHoveredCountry(null);
        }
      }}
      onTouchEnd={() => {
        touchStartRef.current = null;
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
      }}
    >
      {/* Globe */}
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="/textures/earth-blue-marble.jpg"
        polygonsData={geoJson?.features || []}
        polygonCapColor={getPolygonCapColor}
        polygonSideColor={getPolygonSideColor}
        polygonStrokeColor={getPolygonStrokeColor}
        polygonAltitude={(d) => {
          const feature = d as GeoJSON.Feature;
          if (!feature.properties) return 0.005;
          const territoryIso = feature.properties._territoryIso as string | undefined;
          const iso = getIsoCode(feature.properties as Record<string, unknown>);
          const polyId = territoryIso ?? iso;
          const selectedId = selectedTerritoryIso ?? selectedCountry;
          return polyId && polyId === selectedId ? 0.012 : 0.005;
        }}
        polygonLabel={getPolygonLabel}
        onPolygonClick={handlePolygonClick}
        onPolygonHover={handlePolygonHover}
        atmosphereColor={ACCENT_COLOR}
        atmosphereAltitude={0.2}
        animateIn={true}
      />

      {/* UI Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* Top bar: search + locate */}
        <div className="pointer-events-auto flex items-center justify-center gap-3 p-4 pt-6">
          <SearchBar countries={countries} onSelect={navigateToCountry} />
          <LocateButton onLocated={handleLocated} />
        </div>

        {/* Loading spinner */}
        {geoStatus === "loading" && (
          <div className="flex flex-col items-center gap-3 pt-4">
            <svg className="size-6 animate-spin text-accent" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="text-sm text-white/50">Loading map data...</p>
          </div>
        )}

        {/* Discoverability hint */}
        {geoStatus === "ready" && (
          <p
            className="pt-3 text-center text-sm text-white/50 transition-opacity duration-700"
            style={{ opacity: showHint ? 1 : 0 }}
          >
            Click any country for emergency numbers
          </p>
        )}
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
