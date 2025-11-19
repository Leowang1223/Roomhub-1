'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Furniture, FavoriteItem } from '@/types/furniture';

type StoredFavoriteItem = {
  furniture: Furniture;
  addedAt: string;
};

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addToFavorites: (furniture: Furniture) => void;
  removeFromFavorites: (furnitureId: string) => void;
  isFavorite: (furnitureId: string) => boolean;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }

    const savedFavorites = window.localStorage.getItem('favorites');
    if (!savedFavorites) {
      return [];
    }

    try {
      const parsed = JSON.parse(savedFavorites) as StoredFavoriteItem[];
      return parsed.map((item) => ({
        ...item,
        addedAt: new Date(item.addedAt),
      }));
    } catch (error) {
      console.error('Failed to load favorites:', error);
      return [];
    }
  });

  useEffect(() => {
    if (favorites.length === 0) {
      window.localStorage.removeItem('favorites');
      return;
    }

    window.localStorage.setItem('favorites', JSON.stringify(favorites));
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

  const removeFromFavorites = (furnitureId: string) => {
    setFavorites((prev) => prev.filter((item) => item.furniture.id !== furnitureId));
  };

  const isFavorite = (furnitureId: string) => {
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
