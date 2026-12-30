import { useSyncExternalStore } from 'react';

// Keep the key, default and colours in sync with the inline script in index.html,
// which applies them before first paint.
const STORAGE_KEY = 'theme';
const THEME_COLORS = { dark: '#121212', light: '#F9FAFB' };

const listeners = new Set<() => void>();

function readStoredIsDark(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'light';
  } catch {
    return true;
  }
}

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? THEME_COLORS.dark : THEME_COLORS.light);
}

let isDark = readStoredIsDark();
applyTheme(isDark);

export function getIsDark(): boolean {
  return isDark;
}

export function setIsDark(next: boolean) {
  isDark = next;
  applyTheme(next);
  try {
    localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTheme() {
  return {
    isDark: useSyncExternalStore(subscribe, getIsDark),
    toggleTheme: () => setIsDark(!isDark),
  };
}
