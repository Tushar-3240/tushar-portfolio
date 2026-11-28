import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { ButtonLink, IconLink } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { navLinks, profile, sectionIds, socials } from '@/data/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(sectionIds)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  // Lock page scroll and enable Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 1.1 }}
        className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]"
      >
        <div className="container-page">
          <nav
            aria-label="Primary"
            className={cn(
              'mt-3 flex h-14 items-center justify-between rounded-full border pr-2 pl-4 transition-all duration-700 ease-out-expo sm:pl-5',
              scrolled || open
                ? 'border-border bg-background/70 shadow-card backdrop-blur-xl'
                : 'border-transparent',
            )}
          >
            <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <span className="flex size-8 items-center justify-center rounded-full border border-border-strong font-serif text-[0.95rem] text-accent italic">
                {profile.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
            </a>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors duration-300',
                      active === link.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-tint/[0.07]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <ButtonLink
                href={profile.resumeUrl}
                download
                className="hidden h-10 px-4 text-[0.8rem] sm:inline-flex"
                trailingIcon={<ArrowUpRight size={15} />}
              >
                Resume
              </ButtonLink>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="flex size-10 items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:bg-tint/[0.06] lg:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background/95 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-page flex flex-1 flex-col">
              <motion.ul
                className="flex flex-col"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              >
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
                    }}
                    className="border-b border-border"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4 text-[clamp(2rem,9vw,3rem)] leading-none font-semibold tracking-tight"
                    >
                      <span className={cn(active === link.id && 'font-serif font-normal text-accent italic')}>
                        {link.label}
                      </span>
                      <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                <ButtonLink href={profile.resumeUrl} download trailingIcon={<ArrowUpRight size={15} />}>
                  Resume
                </ButtonLink>
                <IconLink href={socials.github} label="GitHub">
                  <GithubIcon />
                </IconLink>
                <IconLink href={socials.linkedin} label="LinkedIn">
                  <LinkedinIcon />
                </IconLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
