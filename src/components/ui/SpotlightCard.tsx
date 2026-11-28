import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

/** Card with a soft light that follows the cursor on hover. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      onPointerMove={handleMove}
      className={cn(
        'group relative overflow-hidden rounded-card border border-border bg-surface/50 shadow-card transition-colors duration-500 hover:border-border-strong',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(480px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--tint) 7%, transparent), transparent 45%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
