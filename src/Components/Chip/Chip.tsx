import type { ButtonHTMLAttributes } from 'react'
import './Chip.css'

export type ChipSize = 'sm' | 'md' | 'lg'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  size?: ChipSize
}

export const Chip = ({
  active = false,
  size = 'lg',
  className,
  type = 'button',
  ...props
}: ChipProps) => {
  const classes = ['chip', `chip--${size}`, active && 'chip--active', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      aria-pressed={active}
      {...props}
    />
  )
}

export default Chip
