import { useState, useEffect, useCallback } from 'react';

const API_KEY = '1ef06590'; 

export const useMovieDetails = (imdbID) => {
  // Stati per il film/serie principale
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [selectedSeason, setSelectedSeason] = useState(1); 
  const [episodes, setEpisodes] = useState([]); 
  
  
  useEffect(() => {
    if (!imdbID) return;

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
        const data = await response.json();

        if (data.Response === 'True') {
          setMovie(data);
          if (data.Type === 'series') {
            setSelectedSeason(1);
          }
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError('Errore di connessione.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [imdbID]);


  useEffect(() => {
    if (!movie || movie.Type !== 'series') return;

    const fetchEpisodes = async () => {
      try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&Season=${selectedSeason}`);
        const data = await response.json();

        if (data.Response === 'True') {
          setEpisodes(data.Episodes);
        }
      } catch (err) {
        console.error("Errore caricamento episodi", err);
      }
    };

    fetchEpisodes();
  }, [imdbID, selectedSeason, movie]); 

  return {
    movie,            
    loading,
    error,
    selectedSeason,   
    setSelectedSeason, 
    episodes,         
  };
};