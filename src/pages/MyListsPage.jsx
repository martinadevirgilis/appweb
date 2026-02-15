import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { useMovieLists } from '../context/MovieListsContext';
import { Heart, Eye, Film } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const MyListsPage = () => {
  const { isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();
  const { watchlist, watched } = useMovieLists();
  const [activeTab, setActiveTab] = useState('watchlist');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-[#8b5cf6] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-300 text-lg font-medium">Loading your lists...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
        <div className="text-center">
          <Film className="w-20 h-20 text-[#8b5cf6] mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Login Required</h2>
          <p className="text-gray-400 text-lg mb-8">Please log in to view your movie lists</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-semibold rounded-lg hover:from-[#7c3aed] hover:to-[#5b21b6] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  
  const convertToOMDBFormat = (movie) => {
    return {
      imdbID: movie.id,
      Title: movie.title,
      Poster: movie.poster_path || 'N/A',
      Year: movie.year || 'N/A',
      Type: movie.type || 'movie'
    };
  };

  const currentList = activeTab === 'watchlist' ? watchlist : watched;
  const moviesInOMDBFormat = currentList.map(convertToOMDBFormat);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Movie Lists
          </h1>
          <p className="text-gray-400 text-lg">
            Keep track of movies you want to watch and those you've already seen
          </p>
        </div>

       
        <div className="flex gap-4 mb-8 justify-center">
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'watchlist'
                ? 'bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <Heart size={20} />
            <span>Watchlist ({watchlist.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('watched')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'watched'
                ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <Eye size={20} />
            <span>Watched ({watched.length})</span>
          </button>
        </div>

      
        {currentList.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block p-6 bg-gray-800 rounded-full mb-6">
              {activeTab === 'watchlist' ? (
                <Heart className="w-16 h-16 text-gray-600" />
              ) : (
                <Eye className="w-16 h-16 text-gray-600" />
              )}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {activeTab === 'watchlist' ? 'No movies in watchlist' : 'No watched movies'}
            </h3>
            <p className="text-gray-400 mb-8">
              {activeTab === 'watchlist' 
                ? 'Click the heart icon on movies to add them to your watchlist'
                : 'Click the eye icon on movies to mark them as watched'}
            </p>
            <button
              onClick={() => navigate('/movies')}
              className="px-6 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-semibold rounded-lg hover:from-[#7c3aed] hover:to-[#5b21b6] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {moviesInOMDBFormat.map(movie => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListsPage;
