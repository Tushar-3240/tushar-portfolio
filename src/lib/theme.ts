/**
 * Centralised theme management.
 *
 * The active theme lives on <html data-theme="dark|light">. Dark is the
 * default for first-time visitors; a saved choice is restored before first
 * paint by the inline script in index.html (keep THEME_STORAGE_KEY and the
 * theme colours in sync with that script).
 */
export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'theme'

const THEME_COLORS: Record<Theme, string> = {
  dark: '#0b0b0b',
  light: '#f7f4ee',
}

const listeners = new Set<() => void>()

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function setTheme(theme: Theme): void {
  const root = document.documentElement
  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Briefly enable colour transitions on every element for a smooth cross-fade.
  if (animate) root.classList.add('theme-transition')

  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }

  listeners.forEach((listener) => listener())

  if (animate) window.setTimeout(() => root.classList.remove('theme-transition'), 550)
}

export function toggleTheme(): void {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
