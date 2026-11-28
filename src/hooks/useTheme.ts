import { useSyncExternalStore } from 'react'
import { getTheme, subscribeTheme, toggleTheme, type Theme } from '@/lib/theme'

/** Current theme plus a toggle, kept in sync across all components. */
export function useTheme(): { theme: Theme; toggle: () => void } {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => 'dark' as const)
  return { theme, toggle: toggleTheme }
}
