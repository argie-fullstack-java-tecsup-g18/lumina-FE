import { createContext } from 'react'
import type { CatalogProduct } from '../../landing-sections/catalog/products'

export interface CartItem {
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

export interface CartContextType {
  items: CartItem[]
  addItem: (product: CatalogProduct) => void
  removeItem: (id: string) => void
  increaseQuantity: (id: string) => void
  decreaseQuantity: (id: string) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  isEmpty: boolean
}

export const CartContext = createContext<CartContextType | undefined>(undefined)
