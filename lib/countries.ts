import type { GeoJSON } from "geojson";
import { featuresContaining } from "@rapideditor/country-coder";
import type { CountryOption, CountryCentroid } from "./types";

/**
 * Extract ISO alpha-2 code from a GeoJSON feature.
 * Natural Earth uses ISO_A2, but some entries have non-standard values
 * like "-99" (disputed) or "CN-TW" (Taiwan), so we validate with a
 * strict regex and fall back to ISO_A2_EH.
 */
export function getIsoCode(
  properties: Record<string, unknown>
): string | null {
  const iso = properties.ISO_A2 as string | undefined;
  if (iso && /^[A-Z]{2}$/.test(iso)) return iso;
  const isoEh = properties.ISO_A2_EH as string | undefined;
  if (isoEh && /^[A-Z]{2}$/.test(isoEh)) return isoEh;
  return null;
}

/**
 * Build a list of CountryOption from GeoJSON for use in search.
 */
export function buildCountryList(
  geojson: GeoJSON
): CountryOption[] {
  if (geojson.type !== "FeatureCollection") return [];
  const seen = new Set<string>();
  const list: CountryOption[] = [];

  for (const feature of geojson.features) {
    if (!feature.properties) continue;
    const iso = getIsoCode(feature.properties as Record<string, unknown>);
    if (!iso || seen.has(iso)) continue;
    seen.add(iso);
    list.push({
      iso,
      name: (feature.properties.NAME || feature.properties.ADMIN || iso) as string,
    });
  }

  // Add distinct territories (e.g. French Guiana) as separate search entries
  for (const feature of geojson.features) {
    if (!feature.properties?._isDistinctTerritory) continue;
    const territoryIso = feature.properties._territoryIso as string | undefined;
    if (!territoryIso || seen.has(territoryIso)) continue;
    seen.add(territoryIso);
    list.push({
      iso: territoryIso,
      name: (feature.properties._displayName || territoryIso) as string,
    });
  }

  return list.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Very rough centroid by averaging bbox corners.
 * Good enough for camera positioning — not cartographic precision.
 */
export function getFeatureCentroid(
  feature: GeoJSON.Feature
): CountryCentroid {
  const bbox = computeBBox(feature.geometry);
  return {
    lat: (bbox[1] + bbox[3]) / 2,
    lng: (bbox[0] + bbox[2]) / 2,
  };
}

function computeBBox(
  geometry: GeoJSON.Geometry
): [number, number, number, number] {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  function processCoord(coord: number[]) {
    if (coord[0] < minLng) minLng = coord[0];
    if (coord[0] > maxLng) maxLng = coord[0];
    if (coord[1] < minLat) minLat = coord[1];
    if (coord[1] > maxLat) maxLat = coord[1];
  }

  function processCoords(coords: unknown) {
    if (!Array.isArray(coords)) return;
    if (typeof coords[0] === "number") {
      processCoord(coords as number[]);
    } else {
      for (const c of coords) processCoords(c);
    }
  }

  if (geometry.type === "GeometryCollection") {
    for (const g of geometry.geometries) {
      const b = computeBBox(g);
      if (b[0] < minLng) minLng = b[0];
      if (b[1] < minLat) minLat = b[1];
      if (b[2] > maxLng) maxLng = b[2];
      if (b[3] > maxLat) maxLat = b[3];
    }
  } else {
    processCoords((geometry as GeoJSON.Polygon).coordinates);
  }

  return [minLng, minLat, maxLng, maxLat];
}

/**
 * Search countries by name or ISO code (case-insensitive prefix match).
 */
export function searchCountries(
  countries: CountryOption[],
  query: string
): CountryOption[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const matches = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q)
  );
  // Sort prefix matches first, then alphabetically within each group
  matches.sort((a, b) => {
    const aPrefix = a.name.toLowerCase().startsWith(q) || a.iso.toLowerCase().startsWith(q);
    const bPrefix = b.name.toLowerCase().startsWith(q) || b.iso.toLowerCase().startsWith(q);
    if (aPrefix && !bPrefix) return -1;
    if (!aPrefix && bPrefix) return 1;
    return a.name.localeCompare(b.name);
  });
  return matches.slice(0, 8);
}

/**
 * Split MultiPolygon features into individual Polygon features so that
 * each sub-polygon (e.g. French Guiana vs mainland France) can be
 * identified independently. Uses country-coder to resolve territory-
 * specific display names and ISO codes.
 */
export function explodeMultiPolygons(
  geojson: GeoJSON.FeatureCollection
): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  for (const f of geojson.features) {
    if (f.geometry.type === "MultiPolygon") {
      for (const coords of (f.geometry as GeoJSON.MultiPolygon).coordinates) {
        const child: GeoJSON.Feature = {
          type: "Feature",
          properties: { ...f.properties },
          geometry: { type: "Polygon", coordinates: coords },
        };
        const centroid = getFeatureCentroid(child);
        const regions = featuresContaining([centroid.lng, centroid.lat]);
        const region = regions[0] ?? null;
        const parentIso = getIsoCode(
          f.properties as Record<string, unknown>
        );
        const territoryIso = region?.properties.iso1A2 ?? null;
        // country-coder splits countries into sub-pieces. For France:
        //   - "Metropolitan France" (FX) is level "subterritory" (just the mainland)
        //   - "French Guiana" (GF) is level "territory" (real overseas territory)
        // We only use country-coder's name for level "territory" so that
        // mainland polygons show the parent name (e.g. "France", "Russia")
        // while genuine overseas territories keep their own name.
        const isDistinctTerritory =
          territoryIso &&
          parentIso &&
          territoryIso !== parentIso &&
          region?.properties.level === "territory";
        child.properties!._isDistinctTerritory = !!isDistinctTerritory;
        child.properties!._displayName = isDistinctTerritory
          ? (region?.properties.nameEn ?? (f.properties?.NAME as string) ?? null)
          : ((f.properties?.NAME as string) ?? region?.properties.nameEn ?? null);
        child.properties!._territoryIso =
          region?.properties.iso1A2 ?? null;
        features.push(child);
      }
    } else {
      features.push(f);
    }
  }
  return { type: "FeatureCollection", features };
}
