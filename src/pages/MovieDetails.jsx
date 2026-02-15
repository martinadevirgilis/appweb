import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMovieDetails } from '../hooks/useMovieDetails';
import noImage from '../assets/images/imagenotavailable.jpg';
import MovieActions from '../components/MovieActions';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { 
    movie, 
    loading, 
    error, 
    selectedSeason, 
    setSelectedSeason, 
    episodes
  } = useMovieDetails(id);

 
  const checkData = (data, label) => {
    if (!data || data === 'N/A') return `${label} not available`;
    return data;
  };

  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#111827] flex justify-center items-center text-white text-2xl">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mr-4"></div>
       Loading...
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="min-h-screen bg-[#111827] flex flex-col justify-center items-center text-red-500 text-xl">
        <h2>An error occurred:</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/')} className="mt-4 bg-gray-700 px-4 py-2 rounded text-white hover:bg-gray-600">
          Return to Home
        </button>
      </div>
    );
  }

  
  if (!movie) {
    return <div className="min-h-screen bg-[#111827] text-white text-center pt-20">No movies found.</div>;
  }

  
  return (
    <div className="min-h-screen bg-[#111827] text-white p-4 md:p-8 animate-fadeIn">
      
      <div className="max-w-6xl mx-auto">
        
        <button 
          onClick={() => navigate(-1)}
          className="mb-8 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-2 text-sm md:text-base border border-gray-700"
        >
          ← Go Back
        </button>

        
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <img 
              
              src={movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : noImage} 
              alt={movie.Title} 
              className="w-72 rounded-lg shadow-2xl border border-gray-800 object-cover" 
              
              onError={(e) => { e.target.onerror = null; e.target.src = noImage; }}
            />
          </div>
          
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
              {movie.Title}
            </h1>
            
            
            <div className="flex flex-wrap gap-3 text-gray-300 text-sm mb-8">
              <span className="bg-[#374151] px-3 py-1 rounded text-gray-200 border border-gray-600">
                {checkData(movie.Year, 'Year')}
              </span>
              <span className="bg-[#374151] px-3 py-1 rounded text-gray-200 border border-gray-600">
                {checkData(movie.Runtime, 'Runtime')}
              </span>
              <span className="bg-[#374151] px-3 py-1 rounded text-gray-200 border border-gray-600">
                {checkData(movie.Genre, 'Genre')}
              </span>
            </div>

           
            <div className="mb-8">
              <MovieActions movie={{ 
                id: movie.imdbID, 
                title: movie.Title,
                poster_path: movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null,
                vote_average: movie.imdbRating !== 'N/A' ? parseFloat(movie.imdbRating) : 0
              }} />
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-2 text-gray-200">Plot</h3>
              <p className="text-gray-400 text-lg leading-relaxed border-l-4 border-gray-600 pl-4 italic">
                {checkData(movie.Plot, 'Plot')}
              </p>
            </div>
            
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-[#1f2937] p-4 rounded-lg border border-gray-700">
                <span className="block text-gray-500 text-xs uppercase font-bold mb-1">Director</span>
                <span className="text-white font-medium">
                  {checkData(movie.Director, 'Director')}
                </span>
              </div>
              
              <div className="bg-[#1f2937] p-4 rounded-lg border border-gray-700 sm:col-span-2 lg:col-span-2">
                <span className="block text-gray-500 text-xs uppercase font-bold mb-1">Cast</span>
                <span className="text-white font-medium">
                  {checkData(movie.Actors, 'Cast')}
                </span>
              </div>

               <div className="bg-[#1f2937] p-4 rounded-lg border border-gray-700">
                <span className="block text-gray-500 text-xs uppercase font-bold mb-1">IMDb Rating</span>
                <span className="text-yellow-400 font-bold text-lg">
                    {movie.imdbRating && movie.imdbRating !== 'N/A' 
                      ? `⭐ ${movie.imdbRating}` 
                      : 'Rating not available'}
                </span>
              </div>

               <div className="bg-[#1f2937] p-4 rounded-lg border border-gray-700 sm:col-span-2 lg:col-span-4">
                <span className="block text-gray-500 text-xs uppercase font-bold mb-1">Awards</span>
                <span className="text-gray-300 text-sm">
                  {checkData(movie.Awards, 'Awards')}
                </span>
              </div>
            </div>

          </div>
        </div>

        
        {movie.Type === 'series' && (
          <div className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
               <h2 className="text-2xl font-bold text-white">Episode list</h2>
               <span className="bg-purple-600 px-4 py-1 rounded-full text-sm font-medium shadow-lg shadow-purple-900/20">
                  Season {selectedSeason}
               </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
              {[...Array(parseInt(movie.totalSeasons && movie.totalSeasons !== 'N/A' ? movie.totalSeasons : 0))].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSeason(i + 1)}
                  className={`px-5 py-2 rounded-lg whitespace-nowrap transition-all font-medium text-sm ${
                    selectedSeason === i + 1 
                      ? 'bg-white text-black shadow-white/20 shadow-lg scale-105' 
                      : 'bg-[#1f2937] text-gray-400 hover:bg-[#374151] hover:text-white'
                  }`}
                >
                  Season {i + 1}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {episodes && episodes.map((ep) => (
                <div 
                  key={ep.imdbID} 
                  className="bg-[#1f2937] hover:bg-[#374151] p-5 rounded-xl cursor-pointer transition-all duration-200 border border-gray-800 hover:border-gray-600 group shadow-md"
                >
                  <div className="flex justify-between items-center flex-wrap gap-4">
                    <div className="flex items-center gap-6">
                      <span className="text-gray-500 font-mono text-xl w-8 text-center group-hover:text-purple-400 transition-colors">
                        {ep.Episode}
                      </span>
                      <div>
                        <h4 className="font-bold text-lg text-white group-hover:text-purple-300 transition-colors">
                          {ep.Title}
                        </h4>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Episode</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400 font-medium bg-black/20 px-3 py-1 rounded">
                      {ep.Released !== 'N/A' ? ep.Released : 'Release date not available'}
                    </span>
                  </div>
                </div>
              ))}
              
              {(!episodes || episodes.length === 0) && (
                <div className="text-center py-10 bg-[#1f2937] rounded-xl border border-dashed border-gray-700">
                   <p className="text-gray-500 italic">No episodes found for this season.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;