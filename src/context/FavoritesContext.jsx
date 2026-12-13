import React, { createContext, useContext, useState } from 'react'
import { tracks } from '../data/musicData.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  
  const [favoriteIds, setFavoriteIds] = useState(() => new Set([tracks[0].id, tracks[4].id]))

  function toggleFavorite(id) {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const value = {
    favoriteIds,
    toggleFavorite,
    isFavorite: (id) => favoriteIds.has(id),
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider')
  return ctx
}
