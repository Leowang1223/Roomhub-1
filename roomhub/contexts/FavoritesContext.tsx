'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Furniture, FavoriteItem } from '@/types/furniture';

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addToFavorites: (furniture: Furniture) => void;
  removeFromFavorites: (furnitureId: number) => void;
  isFavorite: (furnitureId: number) => boolean;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      try {
        const parsed = JSON.parse(savedFavorites);
        const favoritesWithDates = parsed.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt),
        }));
        setFavorites(favoritesWithDates);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      }
    }
  }, []);

  // Persist favorites to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (furniture: Furniture) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.furniture.id === furniture.id)) {
        return prev;
      }
      const newItem: FavoriteItem = {
        furniture,
        addedAt: new Date(),
      };
      return [...prev, newItem];
    });
  };

  const removeFromFavorites = (furnitureId: number) => {
    setFavorites((prev) => prev.filter((item) => item.furniture.id !== furnitureId));
  };

  const isFavorite = (furnitureId: number) => {
    return favorites.some((item) => item.furniture.id === furnitureId);
  };

  const favoritesCount = favorites.length;

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        favoritesCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
