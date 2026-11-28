import { ArrowUpRight, Award, Trophy, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { achievements, certifications } from '@/data/achievements'
import type { Achievement } from '@/types'

interface ColumnProps {
  title: string
  icon: LucideIcon
  items: Achievement[]
  emptyText: string
}

function Column({ title, icon: Icon, items, emptyText }: ColumnProps) {
  return (
    <SpotlightCard className="h-full">
      <div className="flex h-full flex-col p-6 sm:p-10">
        <div className="mb-10 flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h3>
          <span className="flex size-11 items-center justify-center rounded-full border border-border-strong text-accent">
            <Icon size={19} strokeWidth={1.6} />
          </span>
        </div>

        {items.length > 0 ? (
          <ul className="border-t border-border">
            {items.map((item) => {
              const content = (
                <>
                  <span>
                    <span className="block font-semibold text-foreground">{item.title}</span>
                    {(item.issuer || item.date) && (
                      <span className="mt-1 block text-sm text-subtle-foreground">
                        {[item.issuer, item.date].filter(Boolean).join(' · ')}
                      </span>
                    )}
                    {item.description && <span className="mt-2 block text-sm text-muted-foreground">{item.description}</span>}
                  </span>
                  {item.href && <ArrowUpRight size={18} className="shrink-0 text-subtle-foreground" />}
                </>
              )
              return (
                <li key={item.title} className="border-b border-border">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-4 py-5 transition-colors hover:text-accent">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-start justify-between gap-4 py-5">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="mt-auto flex min-h-48 flex-col items-start justify-end rounded-xl border border-dashed border-border-strong p-6">
            <span className="eyebrow mb-3 text-accent">Coming soon</span>
            <p className="max-w-xs text-muted-foreground">{emptyText}</p>
          </div>
        )}
      </div>
    </SpotlightCard>
  )
}

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        index="06"
        label="Certifications & Achievements"
        title={[{ text: 'Milestones &' }, { text: 'recognition.', serif: true }]}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <Column title="Certifications" icon={Award} items={certifications} emptyText="Certifications will be listed here shortly." />
        </Reveal>
        <Reveal delay={0.1}>
          <Column title="Achievements" icon={Trophy} items={achievements} emptyText="Achievements will be listed here shortly." />
        </Reveal>
      </div>
    </Section>
  )
}
