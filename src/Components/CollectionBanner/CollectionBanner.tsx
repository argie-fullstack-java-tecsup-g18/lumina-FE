import { Button } from '../Button/Button'
import './CollectionBanner.css'

export interface CollectionBannerProps {
  overline?: string
  title: React.ReactNode
  description: string
  ctaLabel: string
  onCtaClick?: () => void
  image: string
  imageAlt: string
}

export const CollectionBanner = ({
  overline = 'Nueva colección',
  title,
  description,
  ctaLabel,
  onCtaClick,
  image,
  imageAlt,
}: CollectionBannerProps) => {
  return (
    <section className="collection-banner">
      <div className="collection-banner__content">
        <div className="collection-banner__text-group">
          {overline && (
            <span className="collection-banner__overline">{overline}</span>
          )}
          <h2 className="collection-banner__title">{title}</h2>
          <p className="collection-banner__description">{description}</p>
        </div>

        <Button
          onClick={onCtaClick}
        >
          {ctaLabel}
        </Button>
      </div>

      <div className="collection-banner__media">
        <img
          src={image}
          alt={imageAlt}
          className="collection-banner__image"
        />
      </div>
    </section>
  )
}