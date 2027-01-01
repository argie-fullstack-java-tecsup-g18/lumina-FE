import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconShoppingCart, IconTrash } from '@tabler/icons-react'
import { Button } from '../../Button/Button'
import { ProductItem } from '../../ProductItem/ProductItem'
import { EmptyState } from '../../EmptyState/EmptyState'
import { Loader } from '../../Loader/Loader'
import { SummaryOrder } from '../../SummaryOrder/SummaryOrder'
import { useCart } from '../../Cart/useCart'
import './CartView.css'

export interface CartViewProps {
  isLoading?: boolean
}

export const CartView = ({ isLoading = false }: CartViewProps) => {
  const navigate = useNavigate()
  const [isClearing, setIsClearing] = useState(false)
  const clearTimerRef = useRef<number | null>(null)
  const {
    items,
    clearCart,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    isEmpty,
    subtotal,
    itemCount,
  } = useCart()

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current)
      }
    }
  }, [])

  const handleClearCart = () => {
    if (isClearing) {
      return
    }

    setIsClearing(true)
    clearTimerRef.current = window.setTimeout(() => {
      clearCart()
      setIsClearing(false)
      clearTimerRef.current = null
    }, 300)
  }

  return (
    <section className="cart-page" aria-label="Carrito de compras">
      <div className="cart-page__inner">
        <div className="cart-page__layout">
          <header className="cart-page__header">
            <h1 className="page-title">Carrito</h1>

            {!isLoading && !isEmpty && !isClearing && (
              <Button
                variant="text"
                color="caramel"
                className="cart-page__clear"
                icon={<IconTrash size={18} stroke={1.8} aria-hidden="true" />}
                onClick={handleClearCart}
              >
                Vaciar carrito
              </Button>
            )}
          </header>

          <section
            className="cart-page__items"
            aria-label="Productos en el carrito"
          >
            {isLoading ? (
              <Loader rows={3} message="Preparando tu carrito…" />
            ) : isEmpty ? (
              <EmptyState
                icon={
                  <IconShoppingCart size={48} stroke={1.5} aria-hidden="true" />
                }
                title="Tu carrito está vacío"
                text="Aún no has agregado productos. Descubre nuestras velas aromáticas."
                ctaLabel="Ir al catálogo"
                onCtaClick={() => navigate('/catalogo')}
              />
            ) : (
              items.map((item) => (
                <ProductItem
                  key={item.id}
                  item={item}
                  href={`/producto/${item.id}`}
                  onIncrease={() => increaseQuantity(item.id)}
                  onDecrease={() => decreaseQuantity(item.id)}
                  onDelete={() => removeItem(item.id)}
                  isRemoving={isClearing}
                />
              ))
            )}
          </section>

          <aside
            className="cart-page__summary"
            aria-label="Resumen de compra"
          >
            <SummaryOrder
              cantidad={itemCount}
              subtotal={subtotal}
              discountTotal={0}
              taxTotal={Math.round(subtotal * 0.18)}
              total={Math.round(subtotal * 1.18)}
              catalogUrl="/catalogo"
            />
          </aside>
        </div>
      </div>
    </section>
  )
}

export default CartView
