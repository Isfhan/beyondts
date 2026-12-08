"use client";

import { useSyncExternalStore } from "react";

const LOCAL_CHANGE_EVENT = "beyondts:local-storage-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCAL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCAL_CHANGE_EVENT, onChange);
  };
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Writes (or removes, when value is null) a key and notifies components in this tab. */
export function writeLocalStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Storage can be unavailable in private modes; the UI simply won't persist.
  }
  window.dispatchEvent(new Event(LOCAL_CHANGE_EVENT));
}

/** Reads a localStorage key and re-renders when it changes. Server render uses null. */
export function useLocalStorageValue(key: string | null): string | null {
  return useSyncExternalStore(
    subscribe,
    () => (key ? readRaw(key) : null),
    () => null,
  );
}
