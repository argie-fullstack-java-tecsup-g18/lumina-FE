import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outlined'
  | 'outlined-caramel'
export type ButtonIconPosition = 'left' | 'right'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: ButtonIconPosition
}

export const Button = ({
  variant = 'primary',
  icon,
  iconPosition = 'left',
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) => {
  const hasLabel = children !== undefined && children !== null && children !== ''
  const hasIcon = Boolean(icon)
  const isIconOnly = hasIcon && !hasLabel

  const classes = [
    'button',
    `button--${variant}`,
    isIconOnly && 'button--icon-only',
    hasLabel && 'button--with-label',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...props}>
      {icon && iconPosition === 'left' && (
        <span className="button__icon" aria-hidden="true">
          {icon}
        </span>
      )}

      {hasLabel && <span className="button__label">{children}</span>}

      {icon && iconPosition === 'right' && (
        <span className="button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </button>
  )
}

export default Button
