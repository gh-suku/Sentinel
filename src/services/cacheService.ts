import { AnalysisResult } from "../types";

interface CacheEntry {
  hash: string;
  result: AnalysisResult;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

export class CacheService {
  private cache: Map<string, CacheEntry> = new Map();
  private readonly DEFAULT_TTL = 24 * 60 * 60 * 1000; // 24 hours

  // Generate hash of content for caching (simple hash for browser compatibility)
  private generateHash(content: string): string {
    let hash = 0;
    for (let i = 0; i < content.length; i++) {
      const char = content.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(16);
  }

  // Store analysis result in cache
  set(content: string, result: AnalysisResult, ttl: number = this.DEFAULT_TTL): void {
    const hash = this.generateHash(content);
    this.cache.set(hash, {
      hash,
      result,
      timestamp: Date.now(),
      ttl,
    });
  }

  // Retrieve cached result if available and not expired
  get(content: string): AnalysisResult | null {
    const hash = this.generateHash(content);
    const entry = this.cache.get(hash);

    if (!entry) return null;

    // Check if cache entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(hash);
      return null;
    }

    return entry.result;
  }

  // Check if content is cached
  has(content: string): boolean {
    const hash = this.generateHash(content);
    const entry = this.cache.get(hash);

    if (!entry) return false;

    // Check if cache entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(hash);
      return false;
    }

    return true;
  }

  // Clear all cache
  clear(): void {
    this.cache.clear();
  }

  // Clear expired entries
  clearExpired(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
      }
    }
  }

  // Get cache size
  size(): number {
    return this.cache.size;
  }
}

export const cacheService = new CacheService();
