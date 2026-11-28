import type { TextSegment } from '@/types'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'
import { TextReveal } from './TextReveal'

interface SectionHeadingProps {
  index: string
  label: string
  title: TextSegment[]
  description?: string
  className?: string
}

export function SectionHeading({ index, label, title, description, className }: SectionHeadingProps) {
  return (
    <header className={cn('mb-14 grid gap-8 sm:mb-20 lg:grid-cols-12 lg:items-end', className)}>
      <div className="lg:col-span-8">
        <Reveal y={12}>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-accent">{index}</span>
            <span className="h-px w-10 bg-border-strong" aria-hidden="true" />
            {label}
          </p>
        </Reveal>
        <TextReveal
          segments={title}
          className="text-[clamp(2.4rem,6vw,5.25rem)] leading-[0.98] font-semibold text-foreground"
        />
      </div>
      {description && (
        <Reveal delay={0.15} className="lg:col-span-4">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:ml-auto">{description}</p>
        </Reveal>
      )}
    </header>
  )
}
