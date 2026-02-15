import React, { useState } from 'react';
import FilterBar from '../components/FilterBar';
import ViewToggle from '../components/ViewToggle';
import MovieGrid from '../components/MovieGrid';
import MovieTable from '../components/MovieTable';
import { useMovies } from '../hooks/useMovies';

const MoviePage = () => {
  const [viewMode, setViewMode] = useState('grid');
  
  const { movies, loading, error, filters, updateFilter, refetch, toggleFavorite, toggleWatched } = useMovies();

  return (
    <div className="min-h-screen bg-[#2e2a5b] text-white font-sans selection:bg-[#8b5cf6] selection:text-white">
      
  

      <main className="px-10 py-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8"> Explore movies</h1>

       
        <FilterBar 
          filters={filters} 
          onUpdateFilter={updateFilter} 
          onSearch={refetch}
        />

      <ViewToggle 
         viewMode={viewMode}        
         setViewMode={setViewMode} 
      />

        
        {loading ? (
          <div className="text-center py-20 text-gray-400 animate-pulse">
            loading in progress...
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-400 bg-[#1f2937] rounded-lg border border-red-900/50">
            {error}
          </div>
        ) : (
          viewMode === 'grid' 
            ? <MovieGrid movies={movies} onToggleFavorite={toggleFavorite} 
                onToggleWatched={toggleWatched}/> 
            : <MovieTable movies={movies} />
        )}
      </main>
    </div>
  );
};

export default MoviePage;