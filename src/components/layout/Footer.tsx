import { ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { IconLink } from '@/components/ui/Button'
import { navLinks, profile, socials } from '@/data/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-border pt-20 pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl text-foreground italic">{profile.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.roles.join(' · ')}
              <br />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Elsewhere</p>
            <div className="flex gap-3">
              <IconLink href={socials.github} label="GitHub">
                <GithubIcon />
              </IconLink>
              <IconLink href={socials.linkedin} label="LinkedIn">
                <LinkedinIcon />
              </IconLink>
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="text-outline relative mt-20 text-center text-[clamp(3rem,15vw,14rem)] leading-[0.85] font-bold tracking-tighter whitespace-nowrap select-none [-webkit-text-stroke-width:2px]"
        >
          {/* Outline layer (2px stroke; the fill layer covers its inner half → 1px visible edge) */}
          {profile.name.split(' ')[0].toUpperCase()}
          {/* Stripe fill layer, unstroked, so overlapping glyph contours (A, R) leave no inner lines */}
          <span className="absolute inset-0 [-webkit-text-stroke:0]">
            <span className="text-tri-stripe">{profile.name.split(' ')[0].toUpperCase()}</span>
          </span>
        </p>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 text-xs text-subtle-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. Designed &amp; built with React, TypeScript and Tailwind CSS.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            Back to top
            <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
