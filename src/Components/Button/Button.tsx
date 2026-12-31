import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import './Button.css'

export type ButtonVariant = 'filled' | 'outlined' | 'text'
export type ButtonColor = 'espresso' | 'caramel' | 'warm-white'
export type ButtonIconPosition = 'left' | 'right'

interface ButtonBaseProps {
  variant?: ButtonVariant
  color?: ButtonColor
  icon?: ReactNode
  iconPosition?: ButtonIconPosition
}

type ButtonElementProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAnchorProps = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

export type ButtonProps = ButtonElementProps | ButtonAnchorProps

interface ButtonContentProps {
  icon?: ReactNode
  iconPosition: ButtonIconPosition
  hasLabel: boolean
  children: ReactNode
}

const ButtonContent = ({
  icon,
  iconPosition,
  hasLabel,
  children,
}: ButtonContentProps) => (
  <>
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
  </>
)

export const Button = (props: ButtonProps) => {
  if (props.href !== undefined) {
    const {
      variant = 'filled',
      color = 'espresso',
      icon,
      iconPosition = 'left',
      children,
      className,
      href,
      ...anchorProps
    } = props

    const hasLabel =
      children !== undefined && children !== null && children !== ''
    const hasIcon = Boolean(icon)
    const isIconOnly = hasIcon && !hasLabel
    const classes = [
      'button',
      `button--${variant}`,
      `button--color-${color}`,
      isIconOnly && 'button--icon-only',
      hasLabel && 'button--with-label',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <a href={href} className={classes} {...anchorProps}>
        <ButtonContent
          icon={icon}
          iconPosition={iconPosition}
          hasLabel={hasLabel}
        >
          {children}
        </ButtonContent>
      </a>
    )
  }

  const {
    variant = 'filled',
    color = 'espresso',
    icon,
    iconPosition = 'left',
    children,
    className,
    type = 'button',
    ...buttonProps
  } = props

  const hasLabel =
    children !== undefined && children !== null && children !== ''
  const hasIcon = Boolean(icon)
  const isIconOnly = hasIcon && !hasLabel
  const classes = [
    'button',
    `button--${variant}`,
    `button--color-${color}`,
    isIconOnly && 'button--icon-only',
    hasLabel && 'button--with-label',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...buttonProps}>
      <ButtonContent
        icon={icon}
        iconPosition={iconPosition}
        hasLabel={hasLabel}
      >
        {children}
      </ButtonContent>
    </button>
  )
}

export default Button
