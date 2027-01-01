import { useContext } from 'react'
import { FavoritesContext } from './FavoritesContext'
import type { FavoritesContextType } from './FavoritesContext'

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites debe usarse dentro de un FavoritesProvider')
  }
  return context
}
