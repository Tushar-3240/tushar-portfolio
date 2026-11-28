import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('relative py-24 sm:py-32 lg:py-40', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}
