import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { ButtonLink, IconLink } from '@/components/ui/Button'
import { Marquee } from '@/components/ui/Marquee'
import { TextReveal } from '@/components/ui/TextReveal'
import { education } from '@/data/education'
import { profile, socials } from '@/data/site'
import { useFinePointer } from '@/hooks/useFinePointer'
import { easeOutExpo } from '@/lib/motion'

function HeroBackdrop() {
  const reduce = useReducedMotion()
  const finePointer = useFinePointer()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  // Soft, slightly lagging follow for a diffused, unhurried glow.
  const sx = useSpring(x, { stiffness: 60, damping: 22, mass: 0.8 })
  const sy = useSpring(y, { stiffness: 60, damping: 22, mass: 0.8 })
  const spotlight = useMotionTemplate`radial-gradient(680px circle at ${sx}px ${sy}px, var(--spot), color-mix(in oklch, var(--spot) 40%, transparent) 35%, transparent 70%)`
  const interactive = finePointer && !reduce

  useEffect(() => {
    if (!interactive) return
    // Rest the glow beside the headline until the cursor first moves.
    x.jump(window.innerWidth * 0.7)
    y.jump(window.innerHeight * 0.35)
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY + window.scrollY)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [interactive, x, y])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Overhead light beam */}
      <div className="absolute top-0 left-1/2 h-[80vh] w-[140vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,var(--beam),transparent_60%)]" />
      {/* Atmospheric glows */}
      <div className="absolute -top-48 right-[-15%] size-[46rem] rounded-full bg-accent/[0.08] blur-[140px]" />
      <div className="absolute bottom-[-30%] left-[-20%] size-[40rem] rounded-full bg-[var(--halo)] blur-[140px]" />
      {/* Fine grid, faded out at the edges */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--tint)_4%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--tint)_4%,transparent)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] bg-[size:84px_84px]" />
      {/* Concentric rings */}
      <div className="absolute top-1/2 right-[-18rem] size-[44rem] -translate-y-1/2 rounded-full border border-tint/[0.05] max-md:hidden" />
      <div className="absolute top-1/2 right-[-10rem] size-[28rem] -translate-y-1/2 rounded-full border border-tint/[0.05] max-md:hidden" />
      {/* Warm-gold glow: follows the cursor on mouse devices; static on touch / reduced motion */}
      {interactive ? (
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(680px_circle_at_72%_32%,var(--spot),color-mix(in_oklch,var(--spot)_40%,transparent)_35%,transparent_70%)]" />
      )}
      {/* Fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const base = reduce ? 0 : 1.05

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: easeOutExpo, delay: base + delay },
  })

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32">
      <HeroBackdrop />

      <motion.div style={{ y, opacity }} className="container-page flex flex-1 flex-col justify-center pb-14">
        <motion.div {...fade(0)} className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mb-10">
          <span className="eyebrow flex items-center gap-2 text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            {profile.name}
          </span>
          <span className="eyebrow flex items-center gap-1.5">
            <MapPin size={12} />
            {profile.location}
          </span>
        </motion.div>

        <TextReveal
          as="h1"
          immediate
          delay={base + 0.1}
          segments={[
            { text: 'Engineering ideas into', breakAfter: true },
            { text: 'digital experiences.', serif: true },
          ]}
          className="max-w-[16ch] text-[clamp(2.9rem,8vw,8.5rem)] leading-[0.92] font-semibold text-foreground sm:max-w-none"
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <motion.p {...fade(0.55)} className="max-w-xl text-lg leading-relaxed text-body-foreground lg:col-span-6 sm:text-xl">
            Hi, I&apos;m <span className="text-foreground">{profile.name}</span>. A Computer Science Engineering
            student passionate about building impactful software, exploring emerging technologies and solving
            real-world problems.
          </motion.p>

          <motion.div {...fade(0.7)} className="flex flex-col gap-4 lg:col-span-6 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#projects" size="lg" trailingIcon={<ArrowUpRight size={17} />}>
                View Projects
              </ButtonLink>
              <ButtonLink href={profile.resumeUrl} download size="lg" variant="secondary" icon={<Download size={17} />}>
                Download Resume
              </ButtonLink>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="#contact" variant="ghost" className="px-2" trailingIcon={<ArrowUpRight size={15} />}>
                Contact Me
              </ButtonLink>
              <span className="h-5 w-px bg-border-strong" aria-hidden="true" />
              <IconLink href={socials.github} label="GitHub">
                <GithubIcon />
              </IconLink>
              <IconLink href={socials.linkedin} label="LinkedIn">
                <LinkedinIcon />
              </IconLink>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div {...fade(0.9)} className="relative border-y border-border bg-background/40 py-5 backdrop-blur-sm">
        <Marquee duration={36} gap="3rem" className="text-[clamp(1.1rem,2.2vw,1.6rem)]">
          {[...profile.roles, `${education.shortName}, Bengaluru`].map((item) => (
            <span key={item} className="flex items-center gap-12 whitespace-nowrap text-muted-foreground">
              <span>{item}</span>
              <span className="font-serif text-accent" aria-hidden="true">✦</span>
            </span>
          ))}
        </Marquee>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute right-5 bottom-24 hidden flex-col items-center gap-3 text-subtle-foreground transition-colors hover:text-foreground sm:right-8 md:flex"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={16} />
        </motion.span>
      </a>
    </section>
  )
}
