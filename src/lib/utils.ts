/**
 * Join class names, skipping falsy values.
 * Usage: cn('px-4', isActive && 'text-primary', className)
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
