import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '@/data/site'
import { easeOutExpo } from '@/lib/motion'

/** Brief cinematic curtain shown on first load. Skipped for reduced motion. */
export function Intro() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  if (reduce) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ y: '-100%', transition: { duration: 0.9, ease: easeOutExpo } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="flex flex-col items-center gap-5"
          >
            <span className="font-serif text-5xl text-accent italic">{profile.initials}</span>
            <span className="relative h-px w-32 overflow-hidden bg-border">
              <motion.span
                className="absolute inset-0 origin-left bg-foreground"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: easeOutExpo }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
