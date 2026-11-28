import { motion } from 'framer-motion'
import { Marquee } from '@/components/ui/Marquee'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { skillCategories } from '@/data/skills'
import { easeOutExpo, inViewOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Bento spans for the six categories; extra categories fall back to half width. */
const spans = ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-6']

const allSkills = [...new Set(skillCategories.flatMap((c) => c.skills.map((s) => s.name)))]

export function Skills() {
  return (
    <Section id="skills" className="overflow-hidden">
      <SectionHeading
        index="02"
        label="Technical Skills"
        title={[{ text: 'The tools I' }, { text: 'build', serif: true }, { text: 'with.' }]}
        description="Languages, frameworks and fundamentals I work with — organised by where they fit in the stack."
      />

      <div className="grid gap-4 md:grid-cols-6">
        {skillCategories.map((category, ci) => {
          const Icon = category.icon
          const wide = spans[ci] === 'md:col-span-6'
          return (
            <Reveal key={category.id} delay={(ci % 3) * 0.08} className={cn(spans[ci] ?? 'md:col-span-3')}>
              <SpotlightCard className="h-full">
                <div className={cn('flex h-full flex-col gap-8 p-6 sm:p-8', wide && 'lg:flex-row lg:items-start lg:gap-12')}>
                  <div className={cn('flex items-start justify-between gap-4', wide && 'lg:w-1/3 lg:flex-col')}>
                    <div>
                      <span className="mb-5 flex size-11 items-center justify-center rounded-xl border border-border-strong bg-tint/[0.03] text-accent transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                        <Icon size={20} strokeWidth={1.6} />
                      </span>
                      <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                    </div>
                    <span className="eyebrow shrink-0">{String(category.skills.length).padStart(2, '0')}</span>
                  </div>

                  <motion.ul
                    className={cn('mt-auto flex flex-wrap gap-2', wide && 'lg:mt-0 lg:flex-1')}
                    initial="hidden"
                    whileInView="visible"
                    viewport={inViewOnce}
                    variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}
                  >
                    {category.skills.map((skill) => (
                      <motion.li
                        key={skill.name}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
                        }}
                        className="group/chip flex items-center gap-2.5 rounded-full border border-border bg-background/60 py-1.5 pr-4 pl-1.5 text-sm font-medium text-foreground transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/[0.06]"
                      >
                        <span className="flex size-7 items-center justify-center rounded-full bg-surface-muted font-mono text-[0.62rem] font-semibold text-muted-foreground transition-colors group-hover/chip:bg-accent group-hover/chip:text-primary-foreground">
                          {skill.short}
                        </span>
                        {skill.name}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="-mx-5 mt-20 sm:-mx-8 lg:-mx-10">
        <Marquee duration={55} gap="2.5rem" className="py-2">
          {allSkills.map((name) => (
            <span
              key={name}
              className="text-marquee text-[clamp(2.5rem,6vw,5rem)] leading-none font-bold whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </Section>
  )
}
