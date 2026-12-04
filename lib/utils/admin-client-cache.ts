"use client";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const ADMIN_CACHE_TTL_MS = 45 * 1000;
const clientCache = new Map<string, CacheEntry<unknown>>();

export function getCachedAdminData<T>(key: string): T | null {
  const entry = clientCache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  if (Date.now() - entry.timestamp > ADMIN_CACHE_TTL_MS) {
    return null;
  }
  return entry.data;
}

export function setCachedAdminData<T>(key: string, data: T): void {
  clientCache.set(key, {
    data,
    timestamp: Date.now(),
  });
}

export function invalidateAdminClientCache(key?: string): void {
  if (key) {
    clientCache.delete(key);
    return;
  }
  clientCache.clear();
}
