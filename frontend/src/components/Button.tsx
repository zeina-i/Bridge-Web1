import type { ReactNode } from 'react'

type ButtonProps = {
  text?: string
  children?: ReactNode
  variant?: 'default' | 'icon'
  'aria-label'?: string
  type?: 'button' | 'submit' | 'reset'
  className?: string
  onClick?: () => void
}

function Button({ text, children, variant = 'default', type = 'button', className = '', onClick, 'aria-label': label }: ButtonProps) {
  const styles = variant === 'icon'
    ? 'flex size-10 items-center justify-center rounded-2xl border'
    : 'rounded-lg bg-[#d7baff] px-4 py-2 text-sm font-semibold text-[#411478] transition-opacity hover:opacity-90'

  return (
    <button type={type} onClick={onClick} aria-label={label} className={`cursor-pointer ${styles} ${className}`}>
      {children ?? text}
    </button>
  )
}

export default Button
