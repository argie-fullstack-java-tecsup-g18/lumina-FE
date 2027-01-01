import {
  IconArrowLeft,
  IconBottle,
  IconDroplet,
  IconHeart,
  IconLeaf,
  IconPlant2,
} from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './ProductDetail.css'

export interface ProductDetailData {
  id: string
  name: string
  category: string
  aroma: string
  weight: string
  color: string
  description: string
  priceFormatted: string
  imageUrl: string
  imageAlt: string
}

export interface ProductDetailProps {
  product: ProductDetailData
  backHref?: string
  onBack?: () => void
  isFavorite?: boolean
  onToggleFavorite?: (productId: string) => void
  onAddToCart?: (productId: string) => void
  assetBasePath?: string
}

export const ProductDetail = ({
  product,
  backHref = '#catalogo',
  onBack,
  isFavorite = false,
  onToggleFavorite,
  onAddToCart,
  assetBasePath,
}: ProductDetailProps) => {
  return (
    <section
      className="product-detail"
      aria-label={`Detalle de ${product.name}`}
    >
      <div className="product-detail__inner">
        {onBack ? (
          <Button
            variant="text"
            color="caramel"
            icon={<IconArrowLeft size={18} stroke={1.8} aria-hidden="true" />}
            className="product-detail__back"
            onClick={onBack}
          >
            Volver al catálogo
          </Button>
        ) : (
          <Button
            variant="text"
            color="caramel"
            href={backHref}
            icon={<IconArrowLeft size={18} stroke={1.8} aria-hidden="true" />}
            className="product-detail__back"
          >
            Volver al catálogo
          </Button>
        )}

        <div className="product-detail__layout">
          <div className="product-detail__media">
            <img
              src={product.imageUrl}
              alt={product.imageAlt}
              className="product-detail__img"
            />

            {assetBasePath && (
              <div className="product-detail__anchors" aria-hidden="true">
                <picture className="product-detail__arrow product-detail__arrow--tl">
                  <source
                    media="(min-width: 768px)"
                    srcSet={`${assetBasePath}/tl-desktop.svg`}
                  />
                  <img
                    src={`${assetBasePath}/tl-mobile.svg`}
                    alt=""
                    className="product-detail__arrow-image"
                  />
                </picture>

                <picture className="product-detail__arrow product-detail__arrow--bl">
                  <source
                    media="(min-width: 768px)"
                    srcSet={`${assetBasePath}/bl-desktop.svg`}
                  />
                  <img
                    src={`${assetBasePath}/bl-mobile.svg`}
                    alt=""
                    className="product-detail__arrow-image"
                  />
                </picture>

                <picture className="product-detail__arrow product-detail__arrow--tr">
                  <source
                    media="(min-width: 768px)"
                    srcSet={`${assetBasePath}/tr-desktop.svg`}
                  />
                  <img
                    src={`${assetBasePath}/tr-mobile.svg`}
                    alt=""
                    className="product-detail__arrow-image"
                  />
                </picture>

                <picture className="product-detail__arrow product-detail__arrow--br">
                  <source
                    media="(min-width: 768px)"
                    srcSet={`${assetBasePath}/br-desktop.svg`}
                  />
                  <img
                    src={`${assetBasePath}/br-mobile.svg`}
                    alt=""
                    className="product-detail__arrow-image"
                  />
                </picture>
              </div>
            )}

            <div className="product-detail__tag product-detail__tag--tl">
              <IconBottle
                size={28}
                stroke={1.5}
                aria-hidden="true"
                className="product-detail__tag-icon"
              />
              <span className="product-detail__tag-label">
                Frascos Reutilizables
              </span>
            </div>

            <div className="product-detail__tag product-detail__tag--bl">
              <IconDroplet
                size={28}
                stroke={1.5}
                aria-hidden="true"
                className="product-detail__tag-icon"
              />
              <span className="product-detail__tag-label">
                Esencias
                <br />
                Naturales
              </span>
            </div>

            <div className="product-detail__tag product-detail__tag--tr">
              <IconPlant2
                size={28}
                stroke={1.5}
                aria-hidden="true"
                className="product-detail__tag-icon"
              />
              <span className="product-detail__tag-label">
                100% Cera de Soya Natural
              </span>
            </div>

            <div className="product-detail__tag product-detail__tag--br">
              <IconLeaf
                size={28}
                stroke={1.5}
                aria-hidden="true"
                className="product-detail__tag-icon"
              />
              <span className="product-detail__tag-label">
                Producto
                <br />
                Vegano
              </span>
            </div>
          </div>

          <div className="product-detail__info">
            <div className="product-detail__details">
              <div className="product-detail__title-row">
                <h1 className="product-detail__title">{product.name}</h1>

                <Button
                  variant="text"
                  color="caramel"
                  icon={
                    <IconHeart
                      size={18}
                      stroke={1.7}
                      fill={isFavorite ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  }
                  aria-label={
                    isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'
                  }
                  aria-pressed={isFavorite}
                  className="product-detail__fav-btn"
                  onClick={() => onToggleFavorite?.(product.id)}
                />
              </div>

              <div className="product-detail__block">
                <h2 className="product-detail__subtitle">Categoría</h2>
                <span className="product-detail__category">
                  {product.category}
                </span>
              </div>

              <div className="product-detail__block">
                <h2 className="product-detail__subtitle">Especificaciones</h2>
                <ul className="product-detail__specs">
                  <li className="product-detail__spec">
                    <span className="product-detail__spec-label">Aroma:</span>
                    <span className="product-detail__spec-value">
                      {product.aroma}
                    </span>
                  </li>
                  <li className="product-detail__spec">
                    <span className="product-detail__spec-label">Peso:</span>
                    <span className="product-detail__spec-value">
                      {product.weight}
                    </span>
                  </li>
                  <li className="product-detail__spec">
                    <span className="product-detail__spec-label">Color:</span>
                    <span className="product-detail__spec-value">
                      {product.color}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="product-detail__block">
                <h2 className="product-detail__subtitle">Descripción</h2>
                <p className="product-detail__desc">{product.description}</p>
              </div>
            </div>

            <div className="product-detail__purchase">
              <span className="product-detail__price">
                {product.priceFormatted}
              </span>

              <Button
                variant="filled"
                color="espresso"
                className="product-detail__add-btn"
                onClick={() => onAddToCart?.(product.id)}
              >
                Agregar al carrito
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
