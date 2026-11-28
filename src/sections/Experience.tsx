import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight, Briefcase } from 'lucide-react'
import { useRef } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { cn } from '@/lib/utils'

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 50%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <Section id="experience">
      <SectionHeading
        index="04"
        label="Internship Experience"
        title={[{ text: 'Experience in the' }, { text: 'field.', serif: true }]}
      />

      <ol ref={ref} className="relative">
        {/* Timeline rail with scroll-linked fill */}
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-[0.6875rem] w-px bg-border md:left-[calc(25%+0.6875rem)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : progress }}
          className="absolute top-0 bottom-0 left-[0.6875rem] w-px origin-top bg-gradient-to-b from-accent via-accent to-transparent md:left-[calc(25%+0.6875rem)]"
        />

        {experiences.map((item) => {
          const project = projects.find((p) => p.slug === item.projectSlug)
          return (
            <li key={item.id} className="relative grid gap-6 pb-4 md:grid-cols-4 md:gap-0">
              {/* Meta column (desktop) */}
              <Reveal className="hidden pt-1 pr-10 text-right md:block">
                <p className="eyebrow text-muted-foreground">{item.type}</p>
                <p className="mt-2 text-sm text-subtle-foreground">{item.period || 'Dates to be added'}</p>
              </Reveal>

              <div className="relative pl-12 md:col-span-3">
                <span className="absolute top-0 left-0 flex size-[1.375rem] items-center justify-center rounded-full border border-accent/60 bg-background md:left-0">
                  <span className="size-2 rounded-full bg-accent" />
                </span>

                <Reveal>
                  <div className="relative overflow-hidden rounded-card border border-border bg-surface/50 p-6 shadow-card sm:p-10">
                    <Briefcase
                      aria-hidden="true"
                      strokeWidth={0.75}
                      className="pointer-events-none absolute -right-6 -bottom-8 size-48 text-tint/[0.03]"
                    />
                    <p className="eyebrow mb-4 md:hidden">
                      {item.type} · {item.period || 'Dates to be added'}
                    </p>
                    <h3 className="text-[clamp(2rem,5vw,3.5rem)] leading-none font-bold tracking-tighter text-foreground">
                      {item.organization}
                      {item.unit && <span className="font-serif font-normal text-accent italic"> – {item.unit}</span>}
                    </h3>
                    <p className="mt-3 text-lg font-medium text-muted-foreground">{item.program}</p>

                    <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
                      <div>
                        <dt className="eyebrow mb-2">Project</dt>
                        <dd className="font-semibold text-foreground">{item.project}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow mb-2">Developed</dt>
                        <dd className="font-semibold text-foreground">
                          {project ? `${project.title} — ${project.tagline}` : item.highlights[0]}
                        </dd>
                      </div>
                    </dl>

                    {item.summary && (
                      <p className="mt-8 max-w-2xl leading-relaxed text-body-foreground">{item.summary}</p>
                    )}
                    <ul className={cn('max-w-3xl space-y-3.5', item.summary ? 'mt-4' : 'mt-8')}>
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-3.5 leading-relaxed text-body-foreground">
                          <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {project && (
                      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                        <ul className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <li
                              key={tech.name}
                              className="rounded-full border border-border px-3 py-1 font-mono text-[0.7rem] text-muted-foreground"
                            >
                              {tech.name}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#projects"
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                        >
                          View {project.title}
                          <ArrowDownRight
                            size={16}
                            className="text-accent transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
