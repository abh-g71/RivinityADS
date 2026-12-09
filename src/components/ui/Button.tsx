import type { ButtonHTMLAttributes } from 'react'
import Link from 'next/link'
import type { LinkProps } from 'next/link'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

const baseStyles =
  'inline-flex !h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-cta,#000000)] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/45 motion-reduce:transition-none'

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--ra-cta,#000000)] text-[var(--ra-cta-foreground,#FFFFFF)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] active:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))]',
  secondary: 'border border-black/12 bg-white text-black hover:bg-black/[0.03]',
  outline: 'border border-black/12 bg-white text-black hover:bg-black/[0.03]',
  ghost: 'text-black/60 hover:bg-black/8',
}

const linkBaseStyles =
  'inline-flex !h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-cta,#000000)] focus-visible:ring-offset-2 motion-reduce:transition-none'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  )
}

type ButtonLinkProps = LinkProps & {
  variant?: ButtonVariant
  className?: string
  children: React.ReactNode
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${linkBaseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  )
}
