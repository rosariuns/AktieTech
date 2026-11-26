import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
} & (
  | { href: string; type?: never; disabled?: never }
  | { href?: never; type?: 'button' | 'submit' | 'reset'; disabled?: boolean }
)

export function Button({ children, variant = 'primary', href, type = 'button', disabled }: ButtonProps) {
  const className = `button button--${variant}`

  if (href) return <a className={className} href={href}>{children}</a>

  return <button className={className} type={type} disabled={disabled}>{children}</button>
}
