"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_EVENT = "dzikrgo:storage-change";

const rawCache = new Map<string, { raw: string | null; parsed: unknown }>();

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const cached = rawCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.parsed as T;
    }

    const parsed = raw === null ? fallback : (JSON.parse(raw) as T);
    rawCache.set(key, { raw, parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    rawCache.set(key, { raw, parsed: value });
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
  } catch {
    // Abaikan jika quota penuh atau mode private browser membatasi localStorage
  }
}

function subscribeStorage(key: string, onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const handleNative = (e: StorageEvent) => {
    if (e.key === null || e.key === key) {
      rawCache.delete(key);
      onChange();
    }
  };

  const handleCustom = (e: Event) => {
    const custom = e as CustomEvent<{ key?: string }>;
    if (!custom.detail?.key || custom.detail.key === key) {
      onChange();
    }
  };

  window.addEventListener("storage", handleNative);
  window.addEventListener(STORAGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleNative);
    window.removeEventListener(STORAGE_EVENT, handleCustom);
  };
}

const emptySubscribe = () => () => {};

export function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function useLocalStorage<T>(
  key: string,
  fallback: T
): [T, (updater: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeStorage(key, onStoreChange),
    [key]
  );

  const getSnapshot = useCallback(
    () => readStorage<T>(key, fallback),
    [key, fallback]
  );

  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const current = readStorage<T>(key, fallback);
      const next =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(current)
          : updater;
      writeStorage<T>(key, next);
    },
    [key, fallback]
  );

  return [value, setValue];
}
