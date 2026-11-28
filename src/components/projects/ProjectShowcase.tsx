import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useId, useState, type PointerEvent, type ReactNode } from 'react'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { useFinePointer } from '@/hooks/useFinePointer'
import { easeOutExpo, fadeUp, inViewOnce, staggerContainer } from '@/lib/motion'
import type { Project } from '@/types'
import { ProjectPreview } from './ProjectPreview'

/** Preview frame with a subtle 3D tilt that follows the cursor. */
function TiltFrame({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const finePointer = useFinePointer()
  const enabled = finePointer && !reduce
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 120, damping: 20 })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 120, damping: 20 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className="relative [perspective:1600px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* Glow behind the frame */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] -bottom-10 top-[20%] -z-10 rounded-[50%] bg-accent/[0.12] blur-[90px]"
      />
      <motion.div
        style={enabled ? { rotateX, rotateY } : undefined}
        className="group/frame relative overflow-hidden rounded-[clamp(0.75rem,1.6vw,1.5rem)] border border-border-strong bg-surface p-[clamp(0.35rem,0.8vw,0.75rem)] shadow-frame"
      >
        <div className="overflow-hidden rounded-[clamp(0.5rem,1.1vw,1rem)] border border-border">
          <div className="transition-transform duration-[1.2s] ease-out-expo group-hover/frame:scale-[1.015]">{children}</div>
        </div>
        <span className="absolute right-[clamp(0.9rem,2vw,1.6rem)] bottom-[clamp(0.9rem,2vw,1.6rem)] rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[0.55rem] font-medium tracking-[0.2em] text-white/80 uppercase backdrop-blur sm:px-3 sm:text-[0.6rem]">
          Illustrative preview
        </span>
      </motion.div>
      <p className="mt-4 text-center text-xs text-subtle-foreground">
        Illustrative concept of the monitoring dashboard — not a screenshot of the running application.
      </p>
    </div>
  )
}

interface ProjectShowcaseProps {
  project: Project
  index: number
  total: number
}

export function ProjectShowcase({ project, index, total }: ProjectShowcaseProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const number = String(index + 1).padStart(2, '0')

  return (
    <article aria-labelledby={`${project.slug}-title`}>
      <Reveal y={12}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">
            <span className="text-foreground">{number}</span> / {String(total).padStart(2, '0')}
            {index === 0 && ' — Featured'}
          </span>
          {project.context && <span className="eyebrow text-muted-foreground">{project.context}</span>}
        </div>
      </Reveal>

      <Reveal y={60}>
        <TiltFrame>
          <ProjectPreview project={project} />
        </TiltFrame>
      </Reveal>

      {/* Title, description, actions + stack */}
      <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h3
              id={`${project.slug}-title`}
              className="text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.85] font-bold tracking-tighter text-foreground"
            >
              {project.title}
            </h3>
            <p className="mt-4 font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-tight text-accent italic">
              {project.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-body-foreground sm:text-lg">
              {project.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={project.links.github} external icon={<GithubIcon size={17} />} size="lg">
                View Code
              </ButtonLink>
              <ButtonLink
                href={project.links.live}
                external
                variant="secondary"
                size="lg"
                trailingIcon={<ArrowUpRight size={17} />}
              >
                Live Demo
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-5 lg:pt-4">
          <p className="eyebrow mb-4">Technology stack</p>
          <ul className="border-t border-border">
            {project.stack.map((tech) => (
              <li
                key={tech.name}
                className="group flex items-baseline justify-between gap-4 border-b border-border py-4 transition-colors"
              >
                <span className="text-lg font-semibold text-foreground transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                  {tech.name}
                </span>
                <span className="text-right text-sm text-subtle-foreground transition-colors group-hover:text-accent">
                  {tech.role}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Key features */}
      <div className="mt-20 lg:mt-28">
        <Reveal>
          <p className="eyebrow mb-6">Key features</p>
        </Reveal>
        <motion.ul
          className="grid overflow-hidden rounded-card border border-border sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewOnce}
        >
          {project.features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.li
                key={feature.title}
                variants={fadeUp}
                className="group relative -mr-px -mb-px border-r border-b border-border p-6 transition-colors duration-500 hover:bg-tint/[0.025] sm:p-8"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-all duration-500 group-hover:border-accent/50 group-hover:text-accent">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="text-lg font-semibold text-foreground">{feature.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      {/* Expandable project overview */}
      <Reveal className="mt-10">
        <div className="rounded-card border border-border bg-surface/40">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex w-full items-center justify-between gap-6 p-6 text-left sm:p-8"
          >
            <span>
              <span className="eyebrow mb-2 block">Deep dive</span>
              <span className="text-xl font-semibold text-foreground sm:text-2xl">Project overview &amp; architecture</span>
            </span>
            <motion.span
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border-strong text-foreground"
            >
              <Plus size={20} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.7, ease: easeOutExpo }}
                className="overflow-hidden"
              >
                <div className="grid gap-12 border-t border-border p-6 sm:p-8 lg:grid-cols-12">
                  <div className="space-y-5 text-base leading-relaxed text-body-foreground lg:col-span-6">
                    {project.overview.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>

                  {project.pipeline && (
                    <div className="lg:col-span-6">
                      <p className="eyebrow mb-6">How it works</p>
                      <ol className="relative space-y-0">
                        {project.pipeline.map((step, i) => (
                          <li key={step.title} className="relative flex gap-5 pb-7 last:pb-0">
                            {i < project.pipeline!.length - 1 && (
                              <span aria-hidden="true" className="absolute top-9 bottom-0 left-[1.1rem] w-px bg-border-strong" />
                            )}
                            <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background font-mono text-xs text-accent">
                              {i + 1}
                            </span>
                            <span className="pt-1.5">
                              <span className="block font-semibold text-foreground">{step.title}</span>
                              <span className="text-sm text-subtle-foreground">{step.detail}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </article>
  )
}
