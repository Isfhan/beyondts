"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { COMPLETED_KEY, LEGACY_COMPLETED_KEY } from "@/lib/profile-storage";

const EMPTY: string[] = [];

let snapshot: string[] = EMPTY;
let lastRaw: string | null = null;
let hasLoaded = false;
const listeners = new Set<() => void>();

function parse(value: string | null): string[] {
  if (!value) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return EMPTY;
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === "string")),
    );
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY;

  let raw: string | null = null;
  try {
    raw =
      window.localStorage.getItem(COMPLETED_KEY) ??
      window.localStorage.getItem(LEGACY_COMPLETED_KEY);
  } catch {
    return snapshot;
  }

  if (!hasLoaded || raw !== lastRaw) {
    hasLoaded = true;
    lastRaw = raw;
    snapshot = parse(raw);
  }
  return snapshot;
}

function getServerSnapshot(): string[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  function onStorage(event: StorageEvent) {
    if (
      event.key === COMPLETED_KEY ||
      event.key === LEGACY_COMPLETED_KEY ||
      event.key === null
    ) {
      lastRaw = null;
      listener();
    }
  }

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function notify() {
  for (const listener of listeners) listener();
}

function writeCompleted(next: string[]) {
  const unique = Array.from(new Set(next));
  snapshot = unique;
  lastRaw = JSON.stringify(unique);
  hasLoaded = true;

  try {
    window.localStorage.setItem(COMPLETED_KEY, lastRaw);
  } catch {
    // Storage can be unavailable in private modes; progress stays in memory.
  }
  notify();
}

const subscribeHydration = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );
}

type ProgressContextValue = {
  completed: string[];
  hydrated: boolean;
  isComplete: (slug: string) => boolean;
  toggleLesson: (slug: string) => void;
  markComplete: (slug: string) => void;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const completed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useHydrated();

  const isComplete = useCallback(
    (slug: string) => completed.includes(slug),
    [completed],
  );

  const toggleLesson = useCallback((slug: string) => {
    const current = getSnapshot();
    const removing = current.includes(slug);
    writeCompleted(
      removing ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }, []);

  const markComplete = useCallback((slug: string) => {
    const current = getSnapshot();
    if (!current.includes(slug)) {
      writeCompleted([...current, slug]);
    }
  }, []);

  const resetProgress = useCallback(() => {
    snapshot = EMPTY;
    lastRaw = null;
    hasLoaded = true;
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(LEGACY_COMPLETED_KEY);
    } catch {
      // Ignore storage failures.
    }
    notify();
  }, []);

  const value = useMemo(
    () => ({ completed, hydrated, isComplete, toggleLesson, markComplete, resetProgress }),
    [completed, hydrated, isComplete, toggleLesson, markComplete, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return context;
}
