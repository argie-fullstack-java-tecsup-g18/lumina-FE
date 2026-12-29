import type { CSSProperties, ReactNode } from 'react'
import './MarketingCard.css'

export interface MarketingCardProps {
  title: ReactNode
  description: string
  image: string
  imageAlt: string
  logo?: ReactNode
  className?: string
}

export const MarketingCard = ({
  title,
  description,
  image,
  imageAlt,
  logo,
  className,
}: MarketingCardProps) => {
  const classes = ['marketing-card', className].filter(Boolean).join(' ')
  const style = {
    '--marketing-card-bg': `url(${image})`,
  } as CSSProperties

  return (
    <article className={classes} style={style}>
      <div className="marketing-card__content">
        {logo && <div className="marketing-card__logo">{logo}</div>}

        <h3 className="marketing-card__title">{title}</h3>

        <p className="marketing-card__text">{description}</p>
      </div>

      <img
        src={image}
        alt={imageAlt}
        className="marketing-card__image"
        loading="lazy"
      />
    </article>
  )
}

export default MarketingCard
