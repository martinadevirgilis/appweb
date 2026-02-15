import { Heart, Eye, Check } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';
import { useMovieLists } from '../context/MovieListsContext';

// Questo componente mostra i pulsanti per aggiungere/rimuovere film dalle liste
const MovieActions = ({ movie, size = 'normal' }) => {
  

  const { isAuthenticated, loginWithRedirect } = useAuth0();
  
  const { 
    isInWatchlist, 
    isInWatched,  
    addToWatchlist, 
    addToWatched,
    removeFromWatchlist,
    removeFromWatched 
  } = useMovieLists();

  const inWatchlist = isInWatchlist(movie.id);
  const inWatched = isInWatched(movie.id);

  
  const handleWatchlistClick = (e) => {
    e?.stopPropagation(); 
    
    if (!isAuthenticated) {
      loginWithRedirect();
      return;
    }
    
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleWatchedClick = (e) => {
    e?.stopPropagation(); 
    if (!isAuthenticated) {
      loginWithRedirect();
      return;
    }
    
    if (inWatched) {
      removeFromWatched(movie.id);
    } else {
      addToWatched(movie);
    }
  };

  // Se la prop size è 'compact', renderizziamo una versione ridotta per le card nella griglia di film
  if (size === 'compact') {
    return (
      <div className="flex gap-2 w-full">
        

        <button
          onClick={handleWatchlistClick} 
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium 
             ${inWatchlist 
              ? 'bg-[#8b5cf6] text-white shadow-md' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
          }`}
          title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          <Heart 
            size={14} 
            fill={inWatchlist ? 'currentColor' : 'none'}  
            className="transition-all"
          />
        </button>

        <button
          onClick={handleWatchedClick} 
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium 
            ${ inWatched 
              ? 'bg-green-600 text-white shadow-md' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
          }`}
          title={inWatched ? 'Mark as unwatched' : 'Mark as watched'}
        >
          {inWatched ? <Check size={14} /> : <Eye size={14} />}
        </button>
      </div>
    );
  }

  // Se size non è 'compact', renderizziamo la versione standard per la pagina di dettaglio
  return (
    <div className="flex gap-2">
      
      <button
        onClick={handleWatchlistClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium  
          ${ inWatchlist 
            ? 'bg-[#8b5cf6] text-white shadow-lg'
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
        }`}
        title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
      >
        
        <Heart 
          size={18} 
          fill={inWatchlist ? 'currentColor' : 'none'}
          className="transition-all"
        />
        
        <span className="hidden sm:inline">
        Watchlist
        </span>
      </button>
      
      <button
        onClick={handleWatchedClick} 
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium
           ${ inWatched 
            ? 'bg-green-600 text-white shadow-lg' 
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
        }`}
        title={inWatched ? 'Mark as unwatched' : 'Mark as watched'}
      >
        {inWatched ? (
          <>
            <Check size={18} />
            <span className="hidden sm:inline">Watched</span>
          </>
        ) : (
          <>
            <Eye size={18} />
            <span className="hidden sm:inline">Watched</span>
          </>
        )}
      </button>
    </div>
  );
};

export default MovieActions;
