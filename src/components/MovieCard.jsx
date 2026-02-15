import React from 'react';
import { NavLink } from 'react-router-dom';
import noImage from '../assets/images/imagenotavailable.jpg';
import MovieActions from './MovieActions';
import { useMovieLists } from '../context/MovieListsContext';

// COMPONENTE MOVIECARD, rappresenta una singola "carta" di film nella griglia
const MovieCard = ({ movie }) => {

  const { isInWatched } = useMovieLists();
  
  const watched = isInWatched(movie.imdbID);


  const movieData = {
    id: movie.imdbID, 
    title: movie.Title, 
    poster_path: movie.Poster, 
    vote_average: 0, 
    year: movie.Year,
    type: movie.Type 
  };

  return (
    <div
      className={`group bg-[#1f2937] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-700/30 cursor-pointer relative flex flex-col h-full 
        ${watched 
          ? 'opacity-75 grayscale-[50%]' 
          : ''
      }`}
    >
      
      <NavLink 
        to={`/movie/${movie.imdbID}`}
        className="relative aspect-[2/3] overflow-hidden block"
      >

        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : noImage} 
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
          
          
          onError={(e) => { 
            e.target.onerror = null;
            e.target.src = noImage;  
          }} 
        />
      </NavLink>

    
      <div className="p-4 flex flex-col flex-grow justify-between gap-3">
        
        
        <NavLink
          to={`/movie/${movie.imdbID}`} 
          
          className={() => 
            "text-lg font-bold truncate text-white hover:text-[#8b5cf6] transition-colors block"
          }
          
          title={movie.Title}
        >
          {movie.Title}
        </NavLink>

       
        <div className="flex flex-col gap-3">  
      
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>{movie.Year}</span>
            
      
            <span className="border border-gray-600 px-2 py-0.5 rounded-full text-xs uppercase bg-[#111827]"> 
              {movie.Type}
            </span>
          </div>

        
          <MovieActions movie={movieData} size="compact" />
        </div>
      </div>
    </div>
  );
};

export default MovieCard;