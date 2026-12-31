import type { MouseEvent } from 'react'
import { IconArrowRight } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './CategoryCard.css'

export type CategoryCardTone = 'light' | 'dark'

export interface CategoryCardProps {
  title: string
  imageUrl: string
  href?: string
  onSelect?: (title: string) => void
  tone?: CategoryCardTone
  className?: string
}

export const CategoryCard = ({
  title,
  imageUrl,
  href,
  onSelect,
  tone = 'light',
  className,
}: CategoryCardProps) => {
  const classes = [
    'category-card',
    'group',
    tone === 'dark' && 'category-card--dark',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  // const icon = <i className="fa-solid fa-arrow-right" aria-hidden="true" />
  const icon = <IconArrowRight size={20} aria-hidden="true" />
  const actionProps = href
    ? { href }
    : {
        onClick: (event: MouseEvent<HTMLButtonElement>) => {
          event.stopPropagation()
          onSelect?.(title)
        },
      }

  return (
    <article
      className={classes}
      onClick={!href && onSelect ? () => onSelect(title) : undefined}
    >
      <div className="category-card__media">
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="category-card__img"
        />
      </div>

      <div className="category-card__body">
        <h4 className="category-card__title">{title}</h4>

        <Button
          {...actionProps}
          variant="text"
          color={tone === 'dark' ? 'warm-white' : 'espresso'}
          className="category-card__cta"
          icon={icon}
          iconPosition="right"
        >
          Explorar
        </Button>
      </div>
    </article>
  )
}

export default CategoryCard
