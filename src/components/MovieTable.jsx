import React from 'react';
import { Heart, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useMovieLists } from '../context/MovieListsContext';
import noImage from '../assets/images/imagenotavailable.jpg';

// COMPONENTE MOVIETABLE, visualizza una lista di film
const MovieTable = ({ movies }) => {
  
   
  const navigate = useNavigate();
  
  const { isAuthenticated, loginWithRedirect } = useAuth0();

  const { 
    isInWatchlist, 
    isInWatched, 
    addToWatchlist, 
    addToWatched,
    removeFromWatchlist,
    removeFromWatched 
  } = useMovieLists();

  return (
  
   <div className="bg-[#1f2937] rounded-lg overflow-hidden shadow-xl">
      
      
      <div className="overflow-x-auto">
    
      <table className="w-full text-left ">
        <thead className="bg-[#111827] text-gray-400 text-sm uppercase">
          <tr>
            <th className="px-6 py-4 font-medium">Poster</th>
            <th className="px-6 py-4 font-medium">Title</th>
            <th className="px-6 py-4 font-medium">Year</th>
            <th className="px-6 py-4 font-medium">Type</th>
            <th className="px-6 py-4 font-medium text-center">Watched</th>
            <th className="px-6 py-4 font-medium text-center">Favorite</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {movies.map((movie) => {
            const isWatched = isInWatched(movie.imdbID);
            const isFavorite = isInWatchlist(movie.imdbID);

            
            const movieData = {
              id: movie.imdbID, 
              title: movie.Title, 
              poster_path: movie.Poster, 
              vote_average: 0, 
              year: movie.Year, 
              type: movie.Type 
            };

            
            const handleWatchlistClick = (e) => {
              e.stopPropagation();
              if (!isAuthenticated) {
                loginWithRedirect();
                return;
              }
              
              if (isFavorite) {
                removeFromWatchlist(movie.imdbID);
              } else {
                addToWatchlist(movieData);
              }
            };

            const handleWatchedClick = (e) => {
              e.stopPropagation();
              if (!isAuthenticated) {
                loginWithRedirect();
                return;
              }
              
              if (isWatched) {
                removeFromWatched(movie.imdbID);
              } else {
                addToWatched(movieData);
              }
            };

            return (
              <tr 
                key={movie.imdbID} 
                onClick={() => navigate(`/movie/${movie.imdbID}`)}
                className={`transition-colors cursor-pointer ${
                  isWatched ? 'bg-[#1f2937] opacity-60 hover:opacity-100' : 'hover:bg-[#374151]'
                }`}
              >
               
                <td className="px-6 py-3 w-20">
                   <div className="w-12 h-16 bg-gray-800 rounded overflow-hidden">
                  
                    <img
                              
                              src={movie.Poster !== 'N/A' ? movie.Poster : noImage}
                              
                              alt={movie.Title}
                              className="w-full h-full object-cover"
                              
                              
                              onError={(e) => { e.target.onerror = null; e.target.src = noImage; }} 
                            />
                   </div>
                </td>
                
               
                <td className="px-6 py-3 font-medium text-white">
                  {movie.Title}
                </td>
                
                <td className="px-6 py-3 text-gray-300">{movie.Year}</td>
                <td className="px-6 py-3 text-gray-300 capitalize">{movie.Type}</td>
                
                
                <td className="px-6 py-3">
                  <div className="flex justify-center">
                    <button
                      onClick={handleWatchedClick}
                      className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                        isWatched 
                          ? 'bg-green-700 text-white hover:bg-green-700' 
                          : 'bg-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-600'
                      }`}
                      title={isWatched ? 'Mark as unwatched' : 'Mark as watched'}
                    >
                      {isWatched && <Check size={14} />}
                    </button>
                  </div>
                </td>

                
                <td className="px-6 py-3">
                  <div className="flex justify-center">
                    <button 
                      className={`transition-colors z-10 relative p-2 rounded-full hover:bg-white/10 ${
                        isFavorite ? 'text-pink-500' : 'text-gray-400 hover:text-pink-500'
                      }`}
                      onClick={handleWatchlistClick}
                      title={isFavorite ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      <Heart 
                        size={20} 
                        fill={isFavorite ? "currentColor" : "none"} 
                      />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
  );
};

export default MovieTable;