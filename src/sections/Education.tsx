import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { education } from '@/data/education'
import { easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Counts up to the CGPA once it scrolls into view. */
function CountUp({ value, decimals = 2 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce || !ref.current) return
    const node = ref.current
    const controls = animate(0, value, {
      duration: 1.8,
      ease: easeOutExpo,
      onUpdate: (v) => (node.textContent = v.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, reduce, value, decimals])

  return <span ref={ref}>{value.toFixed(decimals)}</span>
}

export function Education() {
  const semesters = Array.from({ length: education.totalSemesters }, (_, i) => i + 1)

  return (
    <Section id="education">
      <SectionHeading
        index="05"
        label="Education"
        title={[{ text: 'Education &' }, { text: 'foundations.', serif: true }]}
      />

      <Reveal>
        <div className="relative overflow-hidden rounded-card border border-border bg-surface/50 shadow-card">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-40 size-[32rem] rounded-full bg-accent/[0.07] blur-[110px]"
          />
          <div className="relative grid lg:grid-cols-12">
            {/* Degree */}
            <div className="p-6 sm:p-10 lg:col-span-7 lg:p-14">
              <span className="mb-10 flex size-12 items-center justify-center rounded-full border border-border-strong text-accent">
                <GraduationCap size={22} strokeWidth={1.5} />
              </span>
              <p className="eyebrow mb-4">{education.status}</p>
              <h3 className="text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.02] font-bold tracking-tight text-foreground">
                {education.degree}
              </h3>
              <p className="mt-5 font-serif text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug text-accent italic">
                {education.institution}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} />
                {education.location}
              </p>

              {/* Semester tracker */}
              <div className="mt-14">
                <div className="mb-3 flex items-baseline justify-between">
                  <p className="eyebrow">Progress</p>
                  <p className="text-sm text-muted-foreground">
                    Semester <span className="text-foreground">{education.currentSemester}</span> of{' '}
                    {education.totalSemesters}
                  </p>
                </div>
                <ol className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${education.totalSemesters}, 1fr)` }}>
                  {semesters.map((sem) => {
                    const done = sem < education.currentSemester
                    const current = sem === education.currentSemester
                    return (
                      <li key={sem} aria-label={`Semester ${sem}${current ? ' (current)' : done ? ' (completed)' : ''}`}>
                        <motion.span
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.3 + sem * 0.07, ease: easeOutExpo }}
                          className={cn(
                            'block h-1.5 origin-left rounded-full',
                            done && 'bg-foreground/80',
                            current && 'animate-pulse bg-accent',
                            !done && !current && 'bg-tint/[0.08]',
                          )}
                        />
                        <span className={cn('mt-2 block font-mono text-[0.62rem]', current ? 'text-accent' : 'text-subtle-foreground')}>
                          S{sem}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>

            {/* CGPA */}
            <div className="flex flex-col justify-between gap-10 border-t border-border p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-14">
              <p className="eyebrow">Cumulative GPA</p>
              <p className="leading-none">
                <span className="text-[clamp(5.5rem,14vw,11rem)] font-bold tracking-tighter text-foreground">
                  <CountUp value={education.cgpa} />
                </span>
                <span className="ml-2 font-serif text-[clamp(1.5rem,3vw,2.5rem)] text-subtle-foreground italic">
                  / {education.cgpaScale}
                </span>
              </p>
              <div>
                <div className="h-px w-full bg-border">
                  <motion.div
                    className="h-px origin-left bg-gradient-to-r from-accent to-foreground"
                    style={{ width: `${(education.cgpa / education.cgpaScale) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: easeOutExpo }}
                  />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {education.shortName} · B.Tech CSE
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
