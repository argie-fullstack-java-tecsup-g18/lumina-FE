import { Link } from 'react-router-dom'
import { IconShoppingCart, IconTrash } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './FavoriteItem.css'

export interface FavoriteItemData {
  id: string
  name: string
  imageUrl: string
  imageAlt?: string
  scent: string
  weight: string
  color: string
  price: number
}

export interface FavoriteItemProps {
  item: FavoriteItemData
  href?: string
  onAddToCart?: (id: string) => void
  onRemove?: (id: string) => void
  isEntering?: boolean
  isRemoving?: boolean
  className?: string
}

const priceFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
})

export const FavoriteItem = ({
  item,
  href,
  onAddToCart,
  onRemove,
  isEntering = false,
  isRemoving = false,
  className,
}: FavoriteItemProps) => {
  const classes = [
    'favorite-item',
    isEntering && 'favorite-item--fade-in',
    isRemoving && 'favorite-item--fade-out',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const image = (
    <img
      src={item.imageUrl}
      alt={item.imageAlt || `Vela ${item.name}`}
      className="favorite-item__image"
      loading="lazy"
    />
  )

  return (
    <article className={classes} data-favorite-id={item.id}>
      <div className="favorite-item__media">
        {href ? (
          <Link
            to={href}
            className="favorite-item__link"
            aria-label={`Ver detalles de ${item.name}`}
          >
            {image}
          </Link>
        ) : (
          image
        )}
      </div>

      <div className="favorite-item__info">
        <h2 className="favorite-item__title">
          {href ? (
            <Link to={href} className="favorite-item__link">
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </h2>

        <ul className="favorite-item__specs">
          <li className="favorite-item__spec">
            <span className="favorite-item__spec-label">Aroma:</span>
            <span className="favorite-item__spec-value">{item.scent}</span>
          </li>
          <li className="favorite-item__spec">
            <span className="favorite-item__spec-label">Peso:</span>
            <span className="favorite-item__spec-value">{item.weight}</span>
          </li>
          <li className="favorite-item__spec">
            <span className="favorite-item__spec-label">Color:</span>
            <span className="favorite-item__spec-value">{item.color}</span>
          </li>
          <li className="favorite-item__spec">
            <span className="favorite-item__spec-label">Precio:</span>
            <span className="favorite-item__spec-value favorite-item__spec-value--price">
              {priceFormatter.format(item.price)}
            </span>
          </li>
        </ul>
      </div>

      <div className="favorite-item__actions">
        <Button
          color="espresso"
          className="favorite-item__add"
          icon={<IconShoppingCart size={18} stroke={1.8} aria-hidden="true" />}
          onClick={() => onAddToCart?.(item.id)}
        >
          Agregar al carrito
        </Button>

        <Button
          variant="text"
          color="caramel"
          className="favorite-item__remove"
          icon={<IconTrash size={18} stroke={1.8} aria-hidden="true" />}
          aria-label={`Quitar ${item.name} de favoritos`}
          onClick={() => onRemove?.(item.id)}
        />
      </div>
    </article>
  )
}

export default FavoriteItem
