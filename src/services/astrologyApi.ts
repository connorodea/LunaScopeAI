import axios from 'axios';
import {
  BirthData,
  ChartRequest,
  SynastryRequest,
  TransitRequest,
  PlanetaryReturnRequest,
  AstrologySubjectResponse,
  AspectsResponse,
  ChartResponse,
  SynastryResponse,
  TransitResponse,
  CompositeResponse,
  PlanetaryReturnResponse
} from '@/types/astrology';
import ChartCacheService from './chartCache';

// API configuration
const API_BASE_URL = process.env.REACT_APP_ASTROLOGY_API_URL || 'http://localhost:8002';

const astrologyApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds for chart generation
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
astrologyApi.interceptors.request.use(
  (config) => {
    console.log(`Making request to: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
astrologyApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    if (error.response?.status === 422) {
      throw new Error('Invalid birth data provided');
    }
    if (error.response?.status === 500) {
      throw new Error('Astrology service error. Please try again.');
    }
    throw error;
  }
);

export class AstrologyApiService {
  /**
   * Get detailed astrological data for a person
   */
  static async getAstrologicalSubject(birthData: BirthData, useCache: boolean = true): Promise<AstrologySubjectResponse> {
    // Check cache first
    if (useCache) {
      const cached = ChartCacheService.get<AstrologySubjectResponse>('subject', birthData);
      if (cached) {
        console.log('Using cached astrological subject data');
        return cached;
      }
    }

    const response = await astrologyApi.post<AstrologySubjectResponse>(
      '/astrology/subject',
      birthData
    );
    
    // Cache the result
    if (useCache) {
      ChartCacheService.set('subject', birthData, response.data);
    }
    
    return response.data;
  }

  /**
   * Get natal chart aspects
   */
  static async getAspects(birthData: BirthData, useCache: boolean = true): Promise<AspectsResponse> {
    // Check cache first
    if (useCache) {
      const cached = ChartCacheService.get<AspectsResponse>('aspects', birthData);
      if (cached) {
        console.log('Using cached aspects data');
        return cached;
      }
    }

    const response = await astrologyApi.post<AspectsResponse>(
      '/astrology/aspects',
      birthData
    );
    
    // Cache the result
    if (useCache) {
      ChartCacheService.set('aspects', birthData, response.data);
    }
    
    return response.data;
  }

  /**
   * Generate natal chart SVG
   */
  static async generateChart(request: ChartRequest, useCache: boolean = true): Promise<ChartResponse> {
    // Check cache first
    if (useCache) {
      const cached = ChartCacheService.get<ChartResponse>('natal', request);
      if (cached) {
        console.log('Using cached natal chart');
        return cached;
      }
    }

    const response = await astrologyApi.post<ChartResponse>(
      '/astrology/chart',
      request
    );
    
    // Cache the result
    if (useCache) {
      ChartCacheService.set('natal', request, response.data);
    }
    
    return response.data;
  }

  /**
   * Generate synastry analysis between two people
   */
  static async generateSynastry(request: SynastryRequest): Promise<SynastryResponse> {
    const response = await astrologyApi.post<SynastryResponse>(
      '/astrology/synastry',
      request
    );
    return response.data;
  }

  /**
   * Generate transit chart for a specific date
   */
  static async generateTransit(request: TransitRequest): Promise<TransitResponse> {
    const response = await astrologyApi.post<TransitResponse>(
      '/astrology/transit',
      request
    );
    return response.data;
  }

  /**
   * Generate composite chart between two people
   */
  static async generateComposite(request: SynastryRequest): Promise<CompositeResponse> {
    const response = await astrologyApi.post<CompositeResponse>(
      '/astrology/composite',
      request
    );
    return response.data;
  }

  /**
   * Generate planetary return chart (Solar or Lunar)
   */
  static async generatePlanetaryReturn(request: PlanetaryReturnRequest, useCache: boolean = true): Promise<PlanetaryReturnResponse> {
    // Check cache first
    if (useCache) {
      const cached = ChartCacheService.get<PlanetaryReturnResponse>('planetary-return', request);
      if (cached) {
        console.log(`Using cached ${request.return_type} return chart`);
        return cached;
      }
    }

    const response = await astrologyApi.post<PlanetaryReturnResponse>(
      '/astrology/planetary-return',
      request
    );
    
    // Cache the result
    if (useCache) {
      ChartCacheService.set('planetary-return', request, response.data);
    }
    
    return response.data;
  }

  /**
   * Get current transits for a person
   */
  static async getCurrentTransits(birthData: BirthData): Promise<TransitResponse> {
    const now = new Date().toISOString();
    return this.generateTransit({
      birth_data: birthData,
      transit_date: now,
    });
  }

  /**
   * Helper method to create BirthData from User object
   */
  static createBirthDataFromUser(user: {
    name: string;
    birthDate: Date;
    birthTime: string;
    birthLocation: {
      city: string;
      country: string;
      latitude: number;
      longitude: number;
      timezone: string;
    };
  }): BirthData {
    const birthDate = new Date(user.birthDate);
    const [hourStr, minuteStr] = user.birthTime.split(':');
    
    return {
      name: user.name,
      year: birthDate.getFullYear(),
      month: birthDate.getMonth() + 1, // JavaScript months are 0-indexed
      day: birthDate.getDate(),
      hour: parseInt(hourStr, 10),
      minute: parseInt(minuteStr, 10),
      latitude: user.birthLocation.latitude,
      longitude: user.birthLocation.longitude,
      timezone: user.birthLocation.timezone,
      city: user.birthLocation.city,
      country: user.birthLocation.country,
    };
  }

  /**
   * Validate birth data before making API calls
   */
  static validateBirthData(birthData: BirthData): string[] {
    const errors: string[] = [];

    if (!birthData.name?.trim()) {
      errors.push('Name is required');
    }

    if (birthData.year < 1800 || birthData.year > 2100) {
      errors.push('Year must be between 1800 and 2100');
    }

    if (birthData.month < 1 || birthData.month > 12) {
      errors.push('Month must be between 1 and 12');
    }

    if (birthData.day < 1 || birthData.day > 31) {
      errors.push('Day must be between 1 and 31');
    }

    if (birthData.hour < 0 || birthData.hour > 23) {
      errors.push('Hour must be between 0 and 23');
    }

    if (birthData.minute < 0 || birthData.minute > 59) {
      errors.push('Minute must be between 0 and 59');
    }

    if (birthData.latitude < -90 || birthData.latitude > 90) {
      errors.push('Latitude must be between -90 and 90');
    }

    if (birthData.longitude < -180 || birthData.longitude > 180) {
      errors.push('Longitude must be between -180 and 180');
    }

    if (!birthData.timezone?.trim()) {
      errors.push('Timezone is required');
    }

    return errors;
  }

  /**
   * Check if the astrology API is available
   */
  static async checkApiHealth(): Promise<boolean> {
    try {
      await astrologyApi.get('/');
      return true;
    } catch (error) {
      console.error('Astrology API health check failed:', error);
      return false;
    }
  }

  /**
   * Cache Management Methods
   */
  
  /**
   * Get cache statistics
   */
  static getCacheStats() {
    return ChartCacheService.getStats();
  }

  /**
   * Clear all cached charts
   */
  static clearCache(): void {
    ChartCacheService.clearAll();
  }

  /**
   * Check if a specific chart is cached
   */
  static isChartCached(type: 'natal' | 'synastry' | 'transit' | 'composite' | 'planetary-return' | 'aspects' | 'subject', params: any): boolean {
    return ChartCacheService.has(type, params);
  }

  /**
   * Remove a specific chart from cache
   */
  static removeCachedChart(type: 'natal' | 'synastry' | 'transit' | 'composite' | 'planetary-return' | 'aspects' | 'subject', params: any): void {
    ChartCacheService.remove(type, params);
  }
}

export default AstrologyApiService;