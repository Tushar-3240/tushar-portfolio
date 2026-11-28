import { ArrowUpRight, Check, Copy, Info, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { Reveal } from '@/components/ui/Reveal'
import { TextReveal } from '@/components/ui/TextReveal'
import { profile, socials } from '@/data/site'
import { cn } from '@/lib/utils'

interface ChannelProps {
  icon: ReactNode
  label: string
  value: string
  href?: string
  action?: ReactNode
}

function Channel({ icon, label, value, href, action }: ChannelProps) {
  const inner = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-colors group-hover:text-accent">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="eyebrow block">{label}</span>
        <span className={cn('mt-1 block text-lg font-semibold [overflow-wrap:anywhere]', href ? 'text-foreground' : 'text-subtle-foreground')}>
          {value}
        </span>
      </span>
    </>
  )

  return (
    <li className="group flex items-center gap-4 border-b border-border py-5">
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex min-w-0 flex-1 items-center gap-4">
          {inner}
          <ArrowUpRight size={18} className="shrink-0 text-subtle-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-4">{inner}</div>
      )}
      {action}
    </li>
  )
}

type Status = 'idle' | 'opened' | 'unconfigured'

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!profile.email) {
      setStatus('unconfigured')
      return
    }
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const from = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('opened')
  }

  const field =
    'w-full rounded-xl border border-border-strong bg-background/60 px-4 py-3.5 text-foreground placeholder:text-placeholder-foreground transition-[border-color,box-shadow] hover:border-tint/30 focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--accent)_22%,transparent)] focus:outline-none'

  return (
    <form onSubmit={handleSubmit} className="rounded-card border border-border bg-surface/50 p-6 shadow-card sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block">Name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="eyebrow mb-2 block">Message</span>
        <textarea name="message" required rows={5} placeholder="Tell me about your idea…" className={cn(field, 'resize-none')} />
      </label>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-subtle-foreground">
          <Info size={14} className="shrink-0" />
          Opens your email app with the message — nothing is stored.
        </p>
        <button
          type="submit"
          className="group/btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-glow"
        >
          Send message
          <Send size={15} className="transition-transform duration-500 group-hover/btn:translate-x-0.5" />
        </button>
      </div>

      <div aria-live="polite">
        {status === 'unconfigured' && (
          <p className="mt-5 rounded-xl border border-accent/30 bg-accent/[0.06] p-4 text-sm text-muted-foreground">
            The contact form isn&apos;t connected yet. Please reach out through the links on this page once they&apos;re
            available.
          </p>
        )}
        {status === 'opened' && (
          <p className="mt-5 rounded-xl border border-border bg-tint/[0.03] p-4 text-sm text-muted-foreground">
            Your email app should now be open with the message ready to send.
          </p>
        )}
      </div>
    </form>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[70%] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,color-mix(in_oklch,var(--accent)_12%,transparent),transparent_60%)]" />
      </div>

      <div className="container-page">
        <Reveal y={12}>
          <p className="eyebrow mb-8 flex items-center gap-3">
            <span className="text-accent">07</span>
            <span className="h-px w-10 bg-border-strong" aria-hidden="true" />
            Contact
          </p>
        </Reveal>
        <TextReveal
          segments={[
            { text: 'Have an interesting idea?', breakAfter: true },
            { text: "Let's build something" },
            { text: 'meaningful.', serif: true },
          ]}
          className="max-w-6xl text-[clamp(2.6rem,7vw,7rem)] leading-[0.95] font-semibold text-foreground"
        />

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-border">
              <Channel
                icon={<Mail size={18} />}
                label="Email"
                value={profile.email || 'Coming soon'}
                href={profile.email ? `mailto:${profile.email}` : undefined}
                action={
                  profile.email ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  ) : undefined
                }
              />
              <Channel
                icon={<GithubIcon />}
                label="GitHub"
                value={socials.github ? socials.github.replace(/^https?:\/\/(www\.)?/, '') : 'Coming soon'}
                href={socials.github || undefined}
              />
              <Channel
                icon={<LinkedinIcon />}
                label="LinkedIn"
                value={socials.linkedin ? socials.linkedin.replace(/^https?:\/\/(www\.)?/, '') : 'Coming soon'}
                href={socials.linkedin || undefined}
              />
              <Channel icon={<MapPin size={18} />} label="Location" value={profile.location} />
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
