import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Animation duration in seconds — larger is slower. */
  duration?: number
  /** Space between items (any CSS length). */
  gap?: string
}

/** Infinite horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({ children, className, duration = 40, gap = '2.5rem' }: MarqueeProps) {
  const style = { animationDuration: `${duration}s`, gap, paddingRight: gap }
  return (
    <div className={cn('mask-fade-x flex overflow-hidden', className)}>
      <div className="flex shrink-0 animate-marquee items-center" style={style}>
        {children}
      </div>
      <div className="flex shrink-0 animate-marquee items-center" style={style} aria-hidden="true">
        {children}
      </div>
    </div>
  )
}
