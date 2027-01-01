import { createContext } from 'react'

export type ToastVariant = 'cart' | 'favorites'

export interface ToastProduct {
  name: string
  imageUrl: string
  imageAlt?: string
}

export interface ToastInput {
  variant: ToastVariant
  title: string
  message: string
  product: ToastProduct
  ctaLabel: string
  ctaHref: string
}

export interface ToastData extends ToastInput {
  id: number
}

export interface ToastContextType {
  showToast: (toast: ToastInput) => void
}

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined,
)
