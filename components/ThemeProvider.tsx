"use client";

import { animate } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
type ThemePreference = Theme | "system";

type ThemeContextValue = {
  theme: Theme;
  preference: ThemePreference;
  setPreference: (value: ThemePreference) => void;
  toggle: () => void;
  /** Move to the next preference in the order system, light, dark. */
  cyclePreference: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Order the D shortcut cycles through. */
const PREFERENCE_ORDER: ThemePreference[] = ["system", "light", "dark"];

/** Duration of the diagonal theme wipe, in seconds. */
const WIPE_DURATION_S = 0.9;
/** Premium ease-in-out: gentle start, smooth settle. */
const WIPE_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

type ViewTransitionLike = { finished: Promise<void> };
type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return "system";
}

function subscribeSystemTheme(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [mounted, setMounted] = useState(false);
  const wipeRunning = useRef(false);
  const wipeId = useRef(0);
  const preferenceRef = useRef<ThemePreference>("system");
  const themeRef = useRef<Theme>("light");

  // Sync preference from localStorage after mount (avoids hydration mismatch).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional client hydration sync
    setPreferenceState(readStoredPreference());
    setMounted(true);
  }, []);

  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemTheme,
    () => "light" as Theme,
  );

  const theme: Theme =
    preference === "system" ? (mounted ? systemTheme : "light") : preference;

  useEffect(() => {
    preferenceRef.current = preference;
    themeRef.current = theme;
  }, [preference, theme]);

  useEffect(() => {
    if (!mounted) return;
    applyThemeClass(theme);
  }, [theme, mounted]);

  const setPreference = useCallback((value: ThemePreference) => {
    setPreferenceState(value);
    localStorage.setItem("theme", value);
  }, []);

  /**
   * Switch to the preference returned by `getNext`, playing the diagonal wipe
   * when the resolved theme actually changes.
   */
  const switchPreference = useCallback(
    (getNext: (current: ThemePreference, resolved: Theme) => ThemePreference) => {
      const nextPreference = getNext(preferenceRef.current, themeRef.current);
      const next: Theme =
        nextPreference === "system" ? getSystemTheme() : nextPreference;
      const doc = document as DocumentWithViewTransition;

      const commit = () => {
        // Update the refs now so a quick second press sees the new value
        // before React re-renders.
        preferenceRef.current = nextPreference;
        themeRef.current = next;
        setPreferenceState(nextPreference);
        try {
          localStorage.setItem("theme", nextPreference);
        } catch {
          /* ignore */
        }
        applyThemeClass(next);
      };

      // A wipe already in flight: ignore the extra request.
      if (wipeRunning.current) return;

      // Same resolved theme (e.g. system -> light while the OS is light), reduced
      // motion, or no View Transitions support: switch instantly, no wipe.
      if (
        next === themeRef.current ||
        prefersReducedMotion() ||
        typeof doc.startViewTransition !== "function"
      ) {
        commit();
        return;
      }

      const root = document.documentElement;
      const id = ++wipeId.current;
      wipeRunning.current = true;
      root.style.setProperty("--theme-wipe", "0");
      root.classList.add("theme-wipe");

      const cleanup = () => {
        if (wipeId.current !== id) return;
        wipeRunning.current = false;
        root.classList.remove("theme-wipe");
        root.style.removeProperty("--theme-wipe");
      };

      let transition: ViewTransitionLike;
      try {
        transition = doc.startViewTransition(() => {
          // Commit React state and the <html> class inside the snapshot callback
          // so the "new" snapshot already shows the new theme.
          preferenceRef.current = nextPreference;
          themeRef.current = next;
          flushSync(() => setPreferenceState(nextPreference));
          try {
            localStorage.setItem("theme", nextPreference);
          } catch {
            /* ignore */
          }
          applyThemeClass(next);
        });
      } catch {
        cleanup();
        commit();
        return;
      }

      // Framer Motion drives the wipe progress (0 -> 1). CSS maps it onto a
      // soft diagonal mask on the new-theme snapshot (see globals.css).
      animate(0, 1, {
        duration: WIPE_DURATION_S,
        ease: WIPE_EASE,
        onUpdate: (v) => {
          if (wipeId.current === id) {
            root.style.setProperty("--theme-wipe", v.toFixed(4));
          }
        },
      });

      transition.finished.then(cleanup, cleanup);
    },
    [],
  );

  const toggle = useCallback(() => {
    switchPreference((_current, resolved) =>
      resolved === "dark" ? "light" : "dark",
    );
  }, [switchPreference]);

  const cyclePreference = useCallback(() => {
    switchPreference((current) => {
      const i = PREFERENCE_ORDER.indexOf(current);
      return PREFERENCE_ORDER[(i + 1) % PREFERENCE_ORDER.length];
    });
  }, [switchPreference]);

  // Global D shortcut: system -> light -> dark -> system.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "d") return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.isComposing) return;

      const target = e.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (target.isContentEditable) return;
        if (target.closest('[contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]')) return;
      }

      e.preventDefault();
      cyclePreference();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [cyclePreference]);

  return (
    <ThemeContext.Provider
      value={{ theme, preference, setPreference, toggle, cyclePreference }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
