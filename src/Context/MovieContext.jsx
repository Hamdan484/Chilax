import React, { createContext, useContext, useState, useCallback } from 'react';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  const addFavorite = useCallback((movie) => {
    setFavorites((prev) => {
      if (prev.find((m) => m.id === movie.id)) {
        return prev.filter((m) => m.id !== movie.id);
      }
      return [...prev, movie];
    });
  }, []);

  const addToWatchlist = useCallback((movie) => {
    setWatchlist((prev) => {
      if (prev.find((m) => m.id === movie.id)) {
        return prev.filter((m) => m.id !== movie.id);
      }
      return [...prev, movie];
    });
  }, []);

  const addRecentSearch = useCallback((query) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((q) => q !== query);
      return [query, ...filtered].slice(0, 5);
    });
  }, []);

  const isFavorite = useCallback((movieId) => {
    return favorites.some((m) => m.id === movieId);
  }, [favorites]);

  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some((m) => m.id === movieId);
  }, [watchlist]);

  return (
    <MovieContext.Provider
      value={{
        favorites,
        watchlist,
        recentSearches,
        addFavorite,
        addToWatchlist,
        addRecentSearch,
        isFavorite,
        isInWatchlist,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within MovieProvider');
  }
  return context;
};