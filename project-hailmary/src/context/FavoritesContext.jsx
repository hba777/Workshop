import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoritePlanets');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favoritePlanets', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (planet) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => (fav.id || fav.name) === (planet.id || planet.name));
      if (exists) {
        return prev.filter((fav) => (fav.id || fav.name) !== (planet.id || planet.name));
      } else {
        return [...prev, planet];
      }
    });
  };

  const isFavorite = (planet) => {
    return favorites.some((fav) => (fav.id || fav.name) === (planet.id || planet.name));
  };

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};
