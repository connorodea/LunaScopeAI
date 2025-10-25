/**
 * Chart Cache Service
 * 
 * Provides caching functionality for astrological charts to improve performance
 * and reduce API calls. Uses browser localStorage with TTL (time-to-live) support.
 */

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

interface CacheKey {
  type: 'natal' | 'synastry' | 'transit' | 'composite' | 'planetary-return' | 'aspects' | 'subject';
  hash: string;
}

export class ChartCacheService {
  private static readonly CACHE_PREFIX = 'lunascope_chart_';
  private static readonly DEFAULT_TTL = 1000 * 60 * 60; // 1 hour
  private static readonly MAX_CACHE_SIZE = 50; // Maximum number of cached items

  /**
   * TTL values for different chart types (in milliseconds)
   */
  private static readonly TTL_MAP = {
    natal: 1000 * 60 * 60 * 24, // 24 hours (natal charts don't change)
    synastry: 1000 * 60 * 60 * 12, // 12 hours
    transit: 1000 * 60 * 5, // 5 minutes (transits change frequently)
    composite: 1000 * 60 * 60 * 24, // 24 hours
    'planetary-return': 1000 * 60 * 60 * 24, // 24 hours
    aspects: 1000 * 60 * 60 * 24, // 24 hours
    subject: 1000 * 60 * 60 * 24, // 24 hours
  };

  /**
   * Generate a cache key from request parameters
   */
  static generateCacheKey(type: CacheKey['type'], params: any): string {
    // Create a deterministic hash from the parameters
    const paramString = JSON.stringify(params, Object.keys(params).sort());
    const hash = this.simpleHash(paramString);
    return `${this.CACHE_PREFIX}${type}_${hash}`;
  }

  /**
   * Simple hash function for generating cache keys
   */
  private static simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(36);
  }

  /**
   * Store data in cache with TTL
   */
  static set<T>(type: CacheKey['type'], params: any, data: T): void {
    try {
      const key = this.generateCacheKey(type, params);
      const ttl = this.TTL_MAP[type] || this.DEFAULT_TTL;
      const entry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        ttl,
      };

      localStorage.setItem(key, JSON.stringify(entry));
      
      // Clean up old entries to prevent localStorage from getting too large
      this.cleanupCache();
    } catch (error) {
      console.warn('Failed to cache chart data:', error);
    }
  }

  /**
   * Retrieve data from cache if not expired
   */
  static get<T>(type: CacheKey['type'], params: any): T | null {
    try {
      const key = this.generateCacheKey(type, params);
      const item = localStorage.getItem(key);
      
      if (!item) {
        return null;
      }

      const entry: CacheEntry<T> = JSON.parse(item);
      const now = Date.now();
      
      // Check if entry has expired
      if (now - entry.timestamp > entry.ttl) {
        localStorage.removeItem(key);
        return null;
      }

      return entry.data;
    } catch (error) {
      console.warn('Failed to retrieve cached chart data:', error);
      return null;
    }
  }

  /**
   * Check if data exists in cache and is not expired
   */
  static has(type: CacheKey['type'], params: any): boolean {
    return this.get(type, params) !== null;
  }

  /**
   * Remove specific cache entry
   */
  static remove(type: CacheKey['type'], params: any): void {
    try {
      const key = this.generateCacheKey(type, params);
      localStorage.removeItem(key);
    } catch (error) {
      console.warn('Failed to remove cached chart data:', error);
    }
  }

  /**
   * Clear all chart cache entries
   */
  static clearAll(): void {
    try {
      const keys = Object.keys(localStorage);
      const chartKeys = keys.filter(key => key.startsWith(this.CACHE_PREFIX));
      
      chartKeys.forEach(key => {
        localStorage.removeItem(key);
      });
      
      console.log(`Cleared ${chartKeys.length} chart cache entries`);
    } catch (error) {
      console.warn('Failed to clear chart cache:', error);
    }
  }

  /**
   * Clean up expired entries and enforce cache size limit
   */
  private static cleanupCache(): void {
    try {
      const keys = Object.keys(localStorage);
      const chartKeys = keys.filter(key => key.startsWith(this.CACHE_PREFIX));
      
      // Remove expired entries
      const validEntries: Array<{ key: string; timestamp: number }> = [];
      const now = Date.now();
      
      chartKeys.forEach(key => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            const entry: CacheEntry<any> = JSON.parse(item);
            if (now - entry.timestamp <= entry.ttl) {
              validEntries.push({ key, timestamp: entry.timestamp });
            } else {
              localStorage.removeItem(key);
            }
          }
        } catch {
          // Remove invalid entries
          localStorage.removeItem(key);
        }
      });

      // If we still have too many entries, remove the oldest ones
      if (validEntries.length > this.MAX_CACHE_SIZE) {
        validEntries.sort((a, b) => a.timestamp - b.timestamp);
        const entriesToRemove = validEntries.slice(0, validEntries.length - this.MAX_CACHE_SIZE);
        
        entriesToRemove.forEach(({ key }) => {
          localStorage.removeItem(key);
        });
      }
    } catch (error) {
      console.warn('Failed to cleanup chart cache:', error);
    }
  }

  /**
   * Get cache statistics
   */
  static getStats(): {
    totalEntries: number;
    totalSize: string;
    oldestEntry: Date | null;
    newestEntry: Date | null;
  } {
    try {
      const keys = Object.keys(localStorage);
      const chartKeys = keys.filter(key => key.startsWith(this.CACHE_PREFIX));
      
      let totalSize = 0;
      let oldestTimestamp = Infinity;
      let newestTimestamp = 0;
      
      chartKeys.forEach(key => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            totalSize += item.length;
            const entry: CacheEntry<any> = JSON.parse(item);
            oldestTimestamp = Math.min(oldestTimestamp, entry.timestamp);
            newestTimestamp = Math.max(newestTimestamp, entry.timestamp);
          }
        } catch {
          // Ignore invalid entries
        }
      });

      return {
        totalEntries: chartKeys.length,
        totalSize: `${(totalSize / 1024).toFixed(2)} KB`,
        oldestEntry: oldestTimestamp === Infinity ? null : new Date(oldestTimestamp),
        newestEntry: newestTimestamp === 0 ? null : new Date(newestTimestamp),
      };
    } catch (error) {
      console.warn('Failed to get cache stats:', error);
      return {
        totalEntries: 0,
        totalSize: '0 KB',
        oldestEntry: null,
        newestEntry: null,
      };
    }
  }

  /**
   * Preload cache with common charts for a user
   */
  static async preloadUserCharts(birthData: any): Promise<void> {
    // This could be extended to preload common charts
    // For now, it's a placeholder for future optimization
    console.log('Chart preloading not yet implemented');
  }
}

export default ChartCacheService;