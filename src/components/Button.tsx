import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = {
  children: ReactNode
  to?: string
  href?: string
  variant?: 'solid' | 'ghost' | 'light'
  size?: 'md' | 'sm'
  arrow?: boolean
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Arrow({ className = 'btn__arrow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M0 5h20M16 1l4 4-4 4" />
    </svg>
  )
}

export default function Button({
  children,
  to,
  href,
  variant = 'solid',
  size = 'md',
  arrow = true,
  className = '',
  type = 'button',
  disabled,
  onClick,
}: Props) {
  const cls = `btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''} ${className}`.trim()
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  )

  if (to) return <Link className={cls} to={to}>{inner}</Link>
  if (href)
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    )
  return (
    <button className={cls} type={type} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  )
}
