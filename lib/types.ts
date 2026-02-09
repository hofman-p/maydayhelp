export interface EmergencyData {
  country: string;
  police: string;
  fire: string;
  medical: string;
  notes?: string;
}

export type EmergencyNumbers = Record<string, EmergencyData>;

export interface CountryOption {
  iso: string;
  name: string;
}

export interface CountryCentroid {
  lat: number;
  lng: number;
}
