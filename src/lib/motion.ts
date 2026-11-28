import type { Variants } from 'framer-motion'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const

/** Shared animation variants so every section animates consistently. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export const inViewOnce = { once: true, margin: '0px 0px -10% 0px' } as const
