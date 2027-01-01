import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconHeart, IconTrash } from '@tabler/icons-react'
import { Button } from '../../Button/Button'
import { EmptyState } from '../../EmptyState/EmptyState'
import { FavoriteItem } from '../../FavoriteItem/FavoriteItem'
import { Loader } from '../../Loader/Loader'
import { MarketingCard } from '../../MarketingCard/MarketingCard'
import { useFavorites } from '../../Favorites/useFavorites'
import { useCart } from '../../Cart/useCart'
import {
  getProductById,
  type CatalogProduct,
} from '../../../landing-sections/catalog/products'
import luminaLogo from '../../../assets/images/rebrand-lumina-logo.avif'
import luminaJars from '../../../assets/images/lumina-jars.avif'
import './FavoritesView.css'

export interface FavoritesViewProps {
  isLoading?: boolean
}

export const FavoritesView = ({ isLoading = false }: FavoritesViewProps) => {
  const navigate = useNavigate()
  const { favoriteIds, removeFavorite, clearFavorites, isEmpty } = useFavorites()
  const { addItem } = useCart()
  const [isClearing, setIsClearing] = useState(false)
  const clearTimerRef = useRef<number | null>(null)

  const favoriteProducts = favoriteIds
    .map((id) => getProductById(id))
    .filter((product): product is CatalogProduct => Boolean(product))

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current)
      }
    }
  }, [])

  const handleClearFavorites = () => {
    if (isClearing) {
      return
    }

    setIsClearing(true)
    clearTimerRef.current = window.setTimeout(() => {
      clearFavorites()
      setIsClearing(false)
      clearTimerRef.current = null
    }, 300)
  }

  return (
    <section className="favorites-page" aria-label="Favoritos">
      <div className="favorites-page__inner">
        <div className="favorites-page__layout">
          <header className="favorites-page__header">
            <h1 className="page-title">Favoritos</h1>

            {!isLoading && !isEmpty && !isClearing && (
              <Button
                variant="text"
                color="caramel"
                className="favorites-page__clear"
                icon={<IconTrash size={18} stroke={1.8} aria-hidden="true" />}
                onClick={handleClearFavorites}
              >
                Vaciar favoritos
              </Button>
            )}
          </header>

          <section
            className="favorites-page__items"
            aria-label="Productos favoritos"
          >
            {isLoading ? (
              <Loader rows={3} message="Preparando tus favoritos…" />
            ) : isEmpty ? (
              <EmptyState
                icon={<IconHeart size={48} stroke={1.5} aria-hidden="true" />}
                title="Aún no tienes favoritos"
                text="Guarda tus velas favoritas para encontrarlas aquí."
                ctaLabel="Ir al catálogo"
                onCtaClick={() => navigate('/catalogo')}
              />
            ) : (
              favoriteProducts.map((product) => (
                <FavoriteItem
                  key={product.id}
                  item={{
                    id: product.id,
                    name: product.name,
                    imageUrl: product.image,
                    imageAlt: product.imageAlt,
                    scent: product.scent ?? '',
                    weight: product.weight ?? '',
                    color: product.color,
                    price: typeof product.price === 'number' ? product.price : 0,
                  }}
                  href={`/producto/${product.id}`}
                  onAddToCart={() => addItem(product)}
                  onRemove={removeFavorite}
                  isRemoving={isClearing}
                />
              ))
            )}
          </section>

          <aside
            className="favorites-page__aside"
            aria-label="Información de marca"
          >
            <MarketingCard
              logo={
                <img
                  src={luminaLogo}
                  alt="Lumina"
                  className="marketing-card__logo-image"
                />
              }
              title={
                <>
                  Compromiso
                  <br />
                  sostenible
                </>
              }
              description="Nuestros frascos de vidrio son 100% reutilizables como macetas, porta objetos o lapiceros una vez terminada la cera."
              image={luminaJars}
              imageAlt="Frascos de vidrio reutilizados de Lumina"
            />
          </aside>
        </div>
      </div>
    </section>
  )
}

export default FavoritesView
