import { useState, useEffect, useCallback } from 'react';

const API_KEY = '1ef06590';


const DEFAULT_SEARCHES = ['Avengers', 'Star Wars', 'Matrix', '007', 'Harry Potter', 'Lord of the Rings', 'Batman', 'Inception'];

export const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

 
  const getRandomSearch = () => {
    const randomIndex = Math.floor(Math.random() * DEFAULT_SEARCHES.length);
    return DEFAULT_SEARCHES[randomIndex];
  };


  const [filters, setFilters] = useState({
    search: getRandomSearch(), 
    type: '',
    year: '',
    sort: ''
  });

  const fetchMovies = useCallback(async () => {
    if (!filters.search) return; 

    setLoading(true);
    setError('');

    try {
      let url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${filters.search}`;
      if (filters.type) url += `&type=${filters.type}`;
      if (filters.year) url += `&y=${filters.year}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === 'True') {
        let results = data.Search;
        
    
        if (filters.sort === 'newest') {
          results.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
        } else if (filters.sort === 'oldest') {
          results.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
        }

        setMovies(results);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found.');
      }
    } catch (err) {
      setError('Connection error.');
    } finally {
      setLoading(false);
    }
  }, [filters]); 

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleFavorite = (id) => {
  setMovies(prevMovies => prevMovies.map(movie => 
    movie.imdbID === id ? { ...movie, isFavorite: !movie.isFavorite } : movie
  ));
};

const toggleWatched = (id) => {
  setMovies(prevMovies => prevMovies.map(movie => 
    movie.imdbID === id ? { ...movie, isWatched: !movie.isWatched } : movie
  ));
};

  return { 
    movies, loading, error, 
    filters, updateFilter, 
    refetch: fetchMovies, toggleFavorite, toggleWatched
  };
};