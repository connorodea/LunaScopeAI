// Enhanced Astrology Types for Kerykeion Integration

export interface BirthData {
  name: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  latitude: number;
  longitude: number;
  timezone: string;
  city?: string;
  country?: string;
}

export interface KerykeionPlanet {
  name: string;
  sign: string;
  sign_num: number;
  position: number;
  abs_pos: number;
  emoji: string;
  element: string;
  quality: string;
  house: string;
  retrograde: boolean;
  speed?: number;
  declination?: number;
}

export interface KerykeionHouse {
  name: string;
  sign: string;
  sign_num: number;
  position: number;
  abs_pos: number;
  emoji: string;
  element: string;
  quality: string;
}

export interface AstrologicalAspect {
  planet1: string;
  planet2: string;
  aspect_type: string;
  orb: number;
  aspect_degrees: number;
  color: string;
  applying?: boolean;
}

export interface ElementDistribution {
  fire: number;
  earth: number;
  air: number;
  water: number;
}

export interface QualityDistribution {
  cardinal: number;
  fixed: number;
  mutable: number;
}

export interface AstrologicalSubjectData {
  name: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  city: string;
  nation: string;
  lng: number;
  lat: number;
  tz_str: string;
  zodiac_type: string;
  houses_system_identifier: string;
  perspective_type: string;
  iso_formatted_local_datetime: string;
  iso_formatted_utc_datetime: string;
  julian_day: number;
  
  // Planets
  sun: KerykeionPlanet;
  moon: KerykeionPlanet;
  mercury: KerykeionPlanet;
  venus: KerykeionPlanet;
  mars: KerykeionPlanet;
  jupiter: KerykeionPlanet;
  saturn: KerykeionPlanet;
  uranus: KerykeionPlanet;
  neptune: KerykeionPlanet;
  pluto: KerykeionPlanet;
  
  // Houses
  first_house: KerykeionHouse;
  second_house: KerykeionHouse;
  third_house: KerykeionHouse;
  fourth_house: KerykeionHouse;
  fifth_house: KerykeionHouse;
  sixth_house: KerykeionHouse;
  seventh_house: KerykeionHouse;
  eighth_house: KerykeionHouse;
  ninth_house: KerykeionHouse;
  tenth_house: KerykeionHouse;
  eleventh_house: KerykeionHouse;
  twelfth_house: KerykeionHouse;
  
  // Angles
  ascendant: KerykeionPlanet;
  medium_coeli: KerykeionPlanet;
  descendant: KerykeionPlanet;
  imum_coeli: KerykeionPlanet;
  
  // Lunar Nodes
  mean_north_lunar_node: KerykeionPlanet;
  mean_south_lunar_node: KerykeionPlanet;
  true_north_lunar_node: KerykeionPlanet;
  true_south_lunar_node: KerykeionPlanet;
}

export interface ChartRequest {
  birth_data: BirthData;
  chart_type?: 'natal' | 'transit' | 'solar_return' | 'lunar_return';
  theme?: 'classic' | 'dark' | 'dark-high-contrast' | 'light' | 'strawberry' | 'black-and-white';
  language?: 'EN' | 'FR' | 'ES' | 'IT' | 'DE' | 'PT' | 'RU' | 'TR' | 'CN';
}

export interface SynastryRequest {
  person1: BirthData;
  person2: BirthData;
  theme?: string;
  language?: string;
}

export interface TransitRequest {
  birth_data: BirthData;
  transit_date: string; // ISO format
  theme?: string;
  language?: string;
}

export interface AstrologySubjectResponse {
  subject_data: AstrologicalSubjectData;
  key_planets: {
    sun: KeyPlanetInfo;
    moon: KeyPlanetInfo;
    ascendant: KeyPlanetInfo;
  };
  birth_info: {
    date: string;
    time: string;
    location: string;
    coordinates: string;
  };
}

export interface KeyPlanetInfo {
  sign: string;
  house: string;
  degree: number;
  element: string;
  quality: string;
}

export interface AspectsResponse {
  aspects: AstrologicalAspect[];
  total_aspects: number;
}

export interface ChartResponse {
  svg_content: string;
}

export interface SynastryResponse {
  svg_content: string;
  relationship_score: number;
  aspects: AstrologicalAspect[];
  compatibility_summary: {
    overall_score: number;
    total_aspects: number;
    harmonious_aspects: number;
    challenging_aspects: number;
  };
}

export interface TransitResponse {
  svg_content: string;
  transit_date: string;
  aspects: TransitAspect[];
  summary: {
    total_aspects: number;
    active_transits: number;
  };
}

export interface TransitAspect {
  natal_planet: string;
  transiting_planet: string;
  aspect_type: string;
  orb: number;
  color: string;
}

export interface CompositeResponse {
  svg_content: string;
  composite_info: {
    name: string;
    date: string;
    location: string;
  };
}

export interface PlanetaryReturnRequest {
  birth_data: BirthData;
  return_type: 'Solar' | 'Lunar';
  year: number;
  theme?: string;
  language?: string;
}

export interface PlanetaryReturnResponse {
  svg_content: string;
  return_info: {
    type: string;
    year: number;
    exact_date: string;
    location: string;
    coordinates: string;
  };
  key_planets: {
    sun: KeyPlanetInfo;
    moon: KeyPlanetInfo;
    ascendant: KeyPlanetInfo;
  };
  birth_info: {
    name: string;
    natal_date: string;
    natal_time: string;
  };
}

// Chart themes
export const CHART_THEMES = [
  { value: 'classic', label: 'Classic' },
  { value: 'dark', label: 'Dark' },
  { value: 'dark-high-contrast', label: 'Dark High Contrast' },
  { value: 'light', label: 'Light' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'black-and-white', label: 'Black & White' }
] as const;

// Chart languages
export const CHART_LANGUAGES = [
  { value: 'EN', label: 'English' },
  { value: 'FR', label: 'French' },
  { value: 'ES', label: 'Spanish' },
  { value: 'IT', label: 'Italian' },
  { value: 'DE', label: 'German' },
  { value: 'PT', label: 'Portuguese' },
  { value: 'RU', label: 'Russian' },
  { value: 'TR', label: 'Turkish' },
  { value: 'CN', label: 'Chinese' }
] as const;

// Zodiac signs
export const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
] as const;

// Elements
export const ELEMENTS = ['Fire', 'Earth', 'Air', 'Water'] as const;

// Qualities
export const QUALITIES = ['Cardinal', 'Fixed', 'Mutable'] as const;

// Aspect types
export const ASPECT_TYPES = [
  'conjunction', 'sextile', 'square', 'trine', 'opposition',
  'quincunx', 'semisquare', 'sesquiquadrate'
] as const;