import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const MovieListsContext = createContext();

export const useMovieLists = () => {
  const context = useContext(MovieListsContext);
  if (!context) {
    throw new Error('useMovieLists must be used within MovieListsProvider');
  }
  return context;
};

export const MovieListsProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth0();
  const [watchlist, setWatchlist] = useState([]);
  const [watched, setWatched] = useState([]);

  
  useEffect(() => {
    if (isAuthenticated && user) {
      const userKey = user.sub;
      const savedWatchlist = localStorage.getItem(`watchlist_${userKey}`);
      const savedWatched = localStorage.getItem(`watched_${userKey}`);
      
      if (savedWatchlist) setWatchlist(JSON.parse(savedWatchlist));
      if (savedWatched) setWatched(JSON.parse(savedWatched));
    } else {
     
      setWatchlist([]);
      setWatched([]);
    }
  }, [isAuthenticated, user]);

 
  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem(`watchlist_${user.sub}`, JSON.stringify(watchlist));
    }
  }, [watchlist, isAuthenticated, user]);

 
  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem(`watched_${user.sub}`, JSON.stringify(watched));
    }
  }, [watched, isAuthenticated, user]);

  const addToWatchlist = (movie) => {
    if (!watchlist.find(m => m.id === movie.id)) {
      setWatchlist(prev => [...prev, movie]);
      setWatched(prev => prev.filter(m => m.id !== movie.id));
    }
  };

  const removeFromWatchlist = (movieId) => {
    setWatchlist(prev => prev.filter(m => m.id !== movieId));
  };

  const addToWatched = (movie) => {
    if (!watched.find(m => m.id === movie.id)) {
      setWatched(prev => [...prev, movie]);
      setWatchlist(prev => prev.filter(m => m.id !== movie.id));
    }
  };

  const removeFromWatched = (movieId) => {
    setWatched(prev => prev.filter(m => m.id !== movieId));
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some(m => m.id === movieId);
  };

  const isInWatched = (movieId) => {
    return watched.some(m => m.id === movieId);
  };

  return (
    <MovieListsContext.Provider
      value={{
        watchlist,
        watched,
        addToWatchlist,
        removeFromWatchlist,
        addToWatched,
        removeFromWatched,
        isInWatchlist,
        isInWatched,
      }}
    >
      {children}
    </MovieListsContext.Provider>
  );
};
