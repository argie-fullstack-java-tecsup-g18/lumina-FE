import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { getProductById } from '../../landing-sections/catalog/products'
import { useToast } from '../Toast/useToast'
import { FavoritesContext } from './FavoritesContext'
import type { FavoritesContextType } from './FavoritesContext'

const STORAGE_KEY = 'lumina-favoritos'

const readStoredFavoriteIds = (): string[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(readStoredFavoriteIds)
  const { showToast } = useToast()

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds))
    } catch {
      // Almacenamiento local no disponible
    }
  }, [favoriteIds])

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds],
  )

  const toggleFavorite = useCallback(
    (id: string) => {
      const wasFavorite = favoriteIds.includes(id)
      setFavoriteIds((prev) =>
        prev.includes(id)
          ? prev.filter((itemId) => itemId !== id)
          : [...prev, id],
      )

      if (!wasFavorite) {
        const product = getProductById(id)
        if (product) {
          showToast({
            variant: 'favorites',
            title: '¡Añadido a tus favoritos!',
            message: 'Aquí lo encontrarás cuando quieras.',
            product: {
              name: product.name,
              imageUrl: product.image,
              imageAlt: product.imageAlt || product.name,
            },
            ctaLabel: 'Ver favoritos',
            ctaHref: '/favoritos',
          })
        }
      }
    },
    [favoriteIds, showToast],
  )

  const removeFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => prev.filter((itemId) => itemId !== id))
  }, [])

  const clearFavorites = useCallback(() => {
    setFavoriteIds([])
  }, [])

  const value: FavoritesContextType = {
    favoriteIds,
    count: favoriteIds.length,
    isEmpty: favoriteIds.length === 0,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites,
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}
