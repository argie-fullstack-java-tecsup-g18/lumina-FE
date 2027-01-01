import { Link } from 'react-router-dom'
import { IconMinus, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './ProductItem.css'

export interface ProductItemData {
  id: string
  name: string
  imageUrl: string
  imageAlt?: string
  scent: string
  weight: string
  color: string
  quantity: number
  price: number
}

export interface ProductItemProps {
  item: ProductItemData
  href?: string
  onIncrease?: (id: string) => void
  onDecrease?: (id: string) => void
  onDelete?: (id: string) => void
  isEntering?: boolean
  isRemoving?: boolean
  className?: string
}

const priceFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
})

export const ProductItem = ({
  item,
  href,
  onIncrease,
  onDecrease,
  onDelete,
  isEntering = false,
  isRemoving = false,
  className,
}: ProductItemProps) => {
  const classes = [
    'product-item',
    isEntering && 'product-item--fade-in',
    isRemoving && 'product-item--fade-out',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const image = (
    <img
      src={item.imageUrl}
      alt={item.imageAlt || `Vela ${item.name}`}
      className="product-item__image"
      loading="lazy"
    />
  )

  return (
    <article className={classes} data-item-id={item.id}>
      <div className="product-item__media">
        {href ? (
          <Link
            to={href}
            className="product-item__link"
            aria-label={`Ver detalles de ${item.name}`}
          >
            {image}
          </Link>
        ) : (
          image
        )}
      </div>

      <div className="product-item__info">
        <h2 className="product-item__title">
          {href ? (
            <Link to={href} className="product-item__link">
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </h2>

        <ul className="product-item__specs">
          <li className="product-item__spec">
            <span className="product-item__spec-label">Aroma:</span>
            <span className="product-item__spec-value">{item.scent}</span>
          </li>
          <li className="product-item__spec">
            <span className="product-item__spec-label">Peso:</span>
            <span className="product-item__spec-value">{item.weight}</span>
          </li>
          <li className="product-item__spec">
            <span className="product-item__spec-label">Color:</span>
            <span className="product-item__spec-value">{item.color}</span>
          </li>
        </ul>
      </div>

      <div className="product-item__quantity">
        <Button
          variant="text"
          color="caramel"
          className="product-item__quantity-button"
          icon={<IconMinus size={18} stroke={2} aria-hidden="true" />}
          aria-label="Disminuir cantidad"
          onClick={() => onDecrease?.(item.id)}
        />
        <span className="product-item__quantity-value" aria-live="polite">
          {item.quantity}
        </span>
        <Button
          variant="text"
          color="caramel"
          className="product-item__quantity-button"
          icon={<IconPlus size={18} stroke={2} aria-hidden="true" />}
          aria-label="Aumentar cantidad"
          onClick={() => onIncrease?.(item.id)}
        />
      </div>

      <span className="product-item__price">
        {priceFormatter.format(item.price * item.quantity)}
      </span>

      <div className="product-item__actions">
        <Button
          variant="text"
          color="caramel"
          className="product-item__delete-button"
          icon={<IconTrash size={18} stroke={2} aria-hidden="true" />}
          aria-label="Eliminar producto"
          onClick={() => onDelete?.(item.id)}
        />
      </div>
    </article>
  )
}

export default ProductItem
