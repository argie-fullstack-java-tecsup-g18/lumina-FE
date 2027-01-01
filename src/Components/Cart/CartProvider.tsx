import { useCallback, useEffect, useState, type ReactNode } from 'react'
import type { CatalogProduct } from '../../landing-sections/catalog/products'
import { useToast } from '../Toast/useToast'
import { CartContext } from './CartContext'
import type { CartContextType, CartItem } from './CartContext'

const STORAGE_KEY = 'lumina-carrito'

const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.imageUrl === 'string' &&
    typeof item.scent === 'string' &&
    typeof item.weight === 'string' &&
    typeof item.color === 'string' &&
    typeof item.quantity === 'number' &&
    item.quantity > 0 &&
    typeof item.price === 'number'
  )
}

const readStoredItems = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isCartItem)
  } catch {
    return []
  }
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(readStoredItems)
  const { showToast } = useToast()

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Almacenamiento local no disponible
    }
  }, [items])

  const addItem = useCallback(
    (product: CatalogProduct) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            imageUrl: product.image,
            imageAlt: product.imageAlt,
            scent: product.scent ?? '',
            weight: product.weight ?? '',
            color: product.color,
            quantity: 1,
            price: typeof product.price === 'number' ? product.price : 0,
          },
        ]
      })

      showToast({
        variant: 'cart',
        title: '¡Añadido a tu carrito!',
        message: 'Tu momento especial comienza aquí.',
        product: {
          name: product.name,
          imageUrl: product.image,
          imageAlt: product.imageAlt || product.name,
        },
        ctaLabel: 'Ver carrito',
        ctaHref: '/carrito',
      })
    },
    [showToast],
  )

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const increaseQuantity = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }, [])

  const decreaseQuantity = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )
  const isEmpty = items.length === 0

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    itemCount,
    subtotal,
    isEmpty,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
