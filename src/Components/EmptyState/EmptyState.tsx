import type { ReactNode } from 'react'
import { IconArrowRight } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './EmptyState.css'

export interface EmptyStateProps {
  icon: ReactNode
  title: string
  text: string
  ctaLabel?: string
  onCtaClick?: () => void
  className?: string
}

export const EmptyState = ({
  icon,
  title,
  text,
  ctaLabel,
  onCtaClick,
  className,
}: EmptyStateProps) => {
  const classes = ['empty-state', className].filter(Boolean).join(' ')

  return (
    <div className={classes} role="status">
      <div className="empty-state__icon" aria-hidden="true">
        {icon}
      </div>
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__text">{text}</p>
      {ctaLabel && onCtaClick && (
        <Button
          color="caramel"
          icon={<IconArrowRight aria-hidden="true" />}
          iconPosition="right"
          onClick={onCtaClick}
        >
          {ctaLabel}
        </Button>
      )}
    </div>
  )
}

export default EmptyState
