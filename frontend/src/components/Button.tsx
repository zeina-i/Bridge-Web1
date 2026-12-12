import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Icon from './Icon'

type ButtonProps = {
  text?: string
  children?: ReactNode
  variant?: 'default' | 'icon'
  'aria-label'?: string
  'aria-pressed'?: boolean
  'aria-expanded'?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
  onClick?: () => void
  to?: string
  icon?: string
}

function Button({ text, children, variant = 'default', type = 'button', className = '', onClick, to, icon, ...aria }: ButtonProps) {
  const styles = variant === 'icon'
    ? 'flex size-10 items-center justify-center rounded-2xl border'
    : 'rounded-lg bg-[#d7baff] px-4 py-2 text-sm font-semibold text-[#411478] transition-opacity hover:opacity-90'

  const classes = `cursor-pointer ${styles} ${icon ? 'inline-flex items-center justify-center gap-2' : ''} ${className}`
  const content = <>{icon && <Icon name={icon} />}{children ?? text}</>

  if (to) return <Link to={to} {...aria} className={classes}>{content}</Link>

  return <button type={type} onClick={onClick} {...aria} className={classes}>{content}</button>
}

export default Button
