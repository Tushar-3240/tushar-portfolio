import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { education } from '@/data/education'
import { profile } from '@/data/site'
import { fadeUp, inViewOnce, staggerContainer } from '@/lib/motion'

const interests = [
  { title: 'Software Development', note: 'Writing clean, maintainable code' },
  { title: 'Full-Stack Development', note: 'From backend APIs to interfaces' },
  { title: 'Data Structures & Algorithms', note: 'Efficient, well-reasoned solutions' },
  { title: 'Artificial Intelligence', note: 'Applying intelligent systems' },
  { title: 'Computer Vision', note: 'Teaching software to see' },
  { title: 'Problem Solving', note: 'Breaking hard problems down' },
]

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Studying', value: 'B.Tech, Computer Science & Engineering' },
  { label: 'Currently', value: education.status },
  { label: 'CGPA', value: `${education.cgpa} / ${education.cgpaScale}` },
]

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        label="About"
        title={[{ text: 'Curious by nature,', breakAfter: true }, { text: 'engineer by' }, { text: 'practice.', serif: true }]}
      />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Portrait + quick facts */}
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-card border border-border bg-surface shadow-card">
            <div className="group/photo relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  width={742}
                  height={726}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-[52%_28%] transition-transform duration-[1.6s] ease-out-expo group-hover/photo:scale-[1.03]"
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklch,var(--accent)_14%,var(--surface)),var(--surface)_70%)]">
                  <span className="font-serif text-[7rem] leading-none text-accent/80 italic">{profile.initials}</span>
                  <span className="eyebrow">Photo coming soon</span>
                </div>
              )}
              {/* Soft fade into the facts panel + hairline inner frame */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-surface to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-tint/[0.06] ring-inset" />
            </div>
            <dl className="relative grid grid-cols-2 border-t border-border">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`p-5 ${i % 2 === 0 ? 'border-r border-border' : ''} ${i < 2 ? 'border-b border-border' : ''}`}
                >
                  <dt className="eyebrow mb-1.5">{fact.label}</dt>
                  <dd className="text-sm leading-snug font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Story + interests */}
        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.35] font-medium text-foreground">
              I&apos;m a third-year Computer Science and Engineering student at{' '}
              <span className="font-serif text-accent italic">{education.institution}</span>, Bengaluru.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-body-foreground sm:text-lg">
              <p>
                I enjoy taking an idea from a rough sketch to working software — designing how the system fits
                together, building it end to end and refining the details until it feels right.
              </p>
              <p>
                My interests span software and full-stack development, data structures and algorithms, and
                artificial intelligence — particularly computer vision, which I explored while building VizShield
                during my internship at Tata Steel. Most of all, I enjoy problem-solving: breaking a challenge
                down, finding the cleanest approach and seeing it work.
              </p>
            </div>
          </Reveal>

          <motion.ul
            className="mt-14 border-t border-border"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={inViewOnce}
          >
            {interests.map((item, i) => (
              <motion.li key={item.title} variants={fadeUp} className="group border-b border-border">
                <div className="flex items-center gap-5 py-5 transition-[padding] duration-500 ease-out-expo group-hover:pl-3">
                  <span className="eyebrow w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-lg font-semibold text-foreground sm:text-xl">{item.title}</span>
                  <span className="hidden text-sm text-subtle-foreground transition-colors group-hover:text-muted-foreground sm:block">
                    {item.note}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-subtle-foreground opacity-0 transition-all duration-500 group-hover:text-accent group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
