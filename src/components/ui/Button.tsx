import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-500 ease-out-expo select-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-foreground hover:shadow-glow hover:-translate-y-0.5',
  secondary:
    'border border-border-strong bg-tint/[0.02] text-foreground backdrop-blur-sm hover:border-tint/30 hover:bg-tint/[0.06] hover:-translate-y-0.5',
  ghost: 'text-muted-foreground hover:text-foreground',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.95rem]',
}

interface ButtonLinkProps {
  /** Empty or missing href renders a disabled "Soon" state. */
  href?: string
  children: ReactNode
  variant?: Variant
  size?: Size
  icon?: ReactNode
  trailingIcon?: ReactNode
  external?: boolean
  download?: boolean
  className?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  trailingIcon,
  external,
  download,
  className,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={cn(base, variants[variant], sizes[size], 'pointer-events-auto cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none', className)}
      >
        {icon}
        {children}
        <span className="rounded-full border border-current/30 px-1.5 py-px font-mono text-[0.58rem] tracking-widest uppercase">
          Soon
        </span>
      </span>
    )
  }

  return (
    <a
      href={href}
      className={classes}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download || undefined}
    >
      {icon}
      {children}
      {trailingIcon && (
        <span className="transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
          {trailingIcon}
        </span>
      )}
    </a>
  )
}

interface IconLinkProps {
  href?: string
  label: string
  children: ReactNode
  className?: string
}

/** Round icon-only link (GitHub, LinkedIn…). Empty href → disabled state. */
export function IconLink({ href, label, children, className }: IconLinkProps) {
  const classes = cn(
    'inline-flex size-11 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-all duration-500 ease-out-expo',
    className,
  )

  if (!href) {
    return (
      <span aria-disabled="true" aria-label={`${label} (coming soon)`} title={`${label} — coming soon`} className={cn(classes, 'cursor-not-allowed opacity-50')}>
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(classes, 'hover:-translate-y-0.5 hover:border-tint/30 hover:bg-tint/[0.06] hover:text-foreground')}
    >
      {children}
    </a>
  )
}
