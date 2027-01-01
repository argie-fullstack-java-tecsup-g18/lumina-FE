import { createContext } from 'react'

export interface FavoritesContextType {
  favoriteIds: string[]
  count: number
  isEmpty: boolean
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  removeFavorite: (id: string) => void
  clearFavorites: () => void
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
)
