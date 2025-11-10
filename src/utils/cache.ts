/**
 * CACHING UTILITY
 * 
 * Simple in-memory cache with TTL support
 */

interface CacheItem<T> {
  value: T;
  expiresAt: number;
}

export class Cache<T = any> {
  private cache = new Map<string, CacheItem<T>>();
  private cleanupInterval: NodeJS.Timeout;

  constructor(private defaultTTL: number = 300000) { // 5 minutes default
    // Clean up expired items every minute
    this.cleanupInterval = setInterval(() => this.cleanup(), 60000);
  }

  set(key: string, value: T, ttl?: number): void {
    const expiresAt = Date.now() + (ttl || this.defaultTTL);
    this.cache.set(key, { value, expiresAt });
  }

  get(key: string): T | null {
    const item = this.cache.get(key);

    if (!item) {
      return null;
    }

    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }

  private cleanup(): void {
    const now = Date.now();
    
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expiresAt) {
        this.cache.delete(key);
      }
    }
  }

  destroy(): void {
    clearInterval(this.cleanupInterval);
    this.clear();
  }
}

// Singleton instance
export const cache = new Cache();

/**
 * USAGE:
 * 
 * // Set value with default TTL
 * cache.set('user:123', userData);
 * 
 * // Set value with custom TTL (10 seconds)
 * cache.set('temp:data', data, 10000);
 * 
 * // Get value
 * const user = cache.get('user:123');
 * 
 * // Check if exists
 * if (cache.has('user:123')) {
 *   // ...
 * }
 */
