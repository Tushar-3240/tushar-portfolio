import { useSyncExternalStore } from 'react'

const query = '(hover: hover) and (pointer: fine)'

function subscribe(callback: () => void) {
  const mql = window.matchMedia(query)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

/** True on devices with a precise hovering pointer (mouse/trackpad). */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
