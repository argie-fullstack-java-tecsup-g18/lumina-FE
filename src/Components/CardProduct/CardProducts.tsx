import { useState } from 'react'
import { IconHeart, IconHeartFilled, IconShoppingCartFilled } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './CardProduct.css'

export interface CardProductProps {
  id?: string
  image: string
  imageAlt?: string
  name: string
  category?: string
  scent?: string
  weight?: string
  stock?: number
  price?: number | string
  tag?: string
  onSelect?: (id: string) => void
}

const priceFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
})

const formatPrice = (price: CardProductProps['price']): string => {
  if (price === null || price === undefined) return ''
  return typeof price === 'number' ? priceFormatter.format(price) : price
}

export const CardProduct = ({
  id,
  image,
  imageAlt = '',
  name,
  category,
  scent,
  weight = '200g',
  stock,
  price,
  tag,
  onSelect,
}: CardProductProps) => {
  const [isFavorite, setIsFavorite] = useState(false)
  const isClickable = Boolean(onSelect && id)
  const classes = ['card-product', isClickable && 'card-product--clickable']
    .filter(Boolean)
    .join(' ')
  const handleSelect = () => {
    if (id) onSelect?.(id)
  }

  return (
    <article
      className={classes}
      onClick={isClickable ? handleSelect : undefined}
    >
      <div className="group card-product__media">
        <img
          src={image}
          alt={imageAlt || name}
          className="card-product__image"
          loading="lazy"
        />
        {tag && <span className="card-product__tag">{tag}</span>}
      </div>

      <div className="card-product__content">
        <div className="card-product__info">
          <div className="card-product__header">
            <h5 className="card-product__name">{name}</h5>

            {category && (
              <span className="card-product__category">{category}</span>
            )}
          </div>

          <div className="card-product__details">
            <div className="card-product__scent">
              <i
                className="fa-solid fa-spray-can-sparkles card-product__scent-icon"
                aria-hidden="true"
              />
              <span>{scent}</span>
            </div>
            <span className="card-product__weight">{weight}</span>
          </div>

          {stock !== undefined && (
            <div className="card-product__stock">
              <span className="card-product__stock-count">
                {stock === 1 ? '1 disponible' : `${stock} disponibles`}
              </span>
              {stock > 0 && stock <= 5 && (
                <span className="card-product__stock-alert">
                  ¡Últimas unidades!
                </span>
              )}
            </div>
          )}
        </div>

        <div className="card-product__footer">
          <span className="card-product__price">{formatPrice(price)}</span>
          <div className="card-product__actions">
            <Button
              color="caramel"
              icon={
                isFavorite ? (
                  <IconHeartFilled aria-hidden="true" />
                ) : (
                  <IconHeart aria-hidden="true" />
                )
              }
              aria-label={
                isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'
              }
              aria-pressed={isFavorite}
              onClick={(event) => {
                event.stopPropagation()
                setIsFavorite((favorite) => !favorite)
              }}
            />
            <Button
              icon={<IconShoppingCartFilled aria-hidden="true" />}
              aria-label="Agregar al carrito"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      </div>
    </article>
  )
}

export default CardProduct
