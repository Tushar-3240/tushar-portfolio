import { motion } from 'framer-motion'
import { Fragment } from 'react'
import { easeOutExpo, inViewOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { TextSegment } from '@/types'

interface TextRevealProps {
  segments: TextSegment[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  /** Animate on mount instead of on scroll (used in the hero). */
  immediate?: boolean
  delay?: number
}

/** Headline that reveals word by word from behind a mask. */
export function TextReveal({ segments, as: Tag = 'h2', className, immediate, delay = 0 }: TextRevealProps) {
  const label = segments.map((s) => s.text).join(' ')
  const trigger = immediate
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: inViewOnce }

  return (
    <Tag className={className} aria-label={label}>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: 0.06, delayChildren: delay }}
      >
        {segments.map((segment, si) => (
          <Fragment key={si}>
            {segment.text.split(' ').filter(Boolean).map((word, wi) => (
              <Fragment key={wi}>
                <span className="-mb-[0.12em] inline-block overflow-hidden pr-[0.06em] pb-[0.12em] align-bottom">
                  <motion.span
                    className={cn('inline-block', segment.serif && 'font-serif font-normal italic tracking-normal text-accent')}
                    variants={{
                      hidden: { y: '110%' },
                      visible: { y: 0, transition: { duration: 1, ease: easeOutExpo } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
            {segment.breakAfter && <br className="hidden sm:block" />}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
