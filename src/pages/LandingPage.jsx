import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Tv, Database } from 'lucide-react';
import Movies from '../assets/images/movies.jpg'; 
import ComputerImg from '../assets/images/computer.jpg';


const LandingPage = () => {
  return (
    <div className="text-white font-sans selection:bg-[#8b5cf6] selection:text-white">
      
    
      <div className="relative h-screen flex items-center justify-center text-center px-6">
        
        
        <div className="absolute inset-0 z-0">
            <img 
                src={Movies} 
                alt="Movie Collage Background" 
                className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-[#2e2a5b]/80 mix-blend-multiply"></div>
        </div>

       
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            All the cinema <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-purple-400">
              in one place.
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-10 font-light tracking-wide">
          Explore thousands of movies, TV shows, and episodes. Find your favorites, discover new releases, and create your own playlist.
          </p>

          <Link to="/movies">
            <button className="px-10 py-4 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-bold rounded-full transition-all shadow-lg shadow-indigo-900/50 hover:scale-105 hover:shadow-indigo-900/80">
              Start Exploring
            </button>
          </Link>
        </div>
      </div>

      
      <div className="py-24 px-6 bg-[#2e2a5b]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
           
            <div className="flex flex-col justify-center text-left">
                <div className="w-12 h-1 bg-[#8b5cf6] mb-6"></div>
                
                <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
                    Welcome to <br/>
                    Your Personal Cinema
                </h2>

                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    This site was created as a place dedicated to cinema lovers, designed to explore films from every era, from the great classics of the past to the most recent releases.
                </p>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-10">
                    Here, you don't just search: you can build your own personal library using our tools to track what you've watched and what you love.
                </p>

                
                <div>
                    <Link to="/about">
                        <button className="px-8 py-3 border border-gray-400 hover:border-white text-white hover:bg-white/5 uppercase tracking-widest text-sm font-semibold">
                            Read More
                        </button>
                    </Link>
                </div>
            </div>

            
            <div className="flex justify-center md:justify-end">
                
                <div className="relative max-w-lg w-full"> 
                    
                    <img 
                        src={ComputerImg} 
                        alt="Workspace" 
                        
                    />
                </div>
            </div>

        </div>
      </div>

     
      <div className="py-20 px-6 bg-[#26224d]">
        
       
        <h2 className="text-4xl font-extrabold text-center text-white mb-16 tracking-tight">
            What we offer
        </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            
            
            <Link to="/movies" className="group flex flex-col items-center text-center cursor-pointer">
                <div className="w-24 h-24 bg-[#8b5cf6]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#8b5cf6] group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                    <Search size={40} className="text-[#8b5cf6] group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#8b5cf6] transition-colors">
                    Advanced Search
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                    Find any movie instantly by filtering by year, genre, and relevance with ease.
                </p>
            </Link>

           
            <Link to="/movies" className="group flex flex-col items-center text-center cursor-pointer">
                <div className="w-24 h-24 bg-pink-500/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-pink-500 group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                    <Tv size={40} className="text-pink-500 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-500 transition-colors">
                    TV Series
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                    Not just movies. Access a vast catalog of TV series, seasons, and episodes, always updated.
                </p>
            </Link>

            
            <Link to="/movies" className="group flex flex-col items-center text-center cursor-pointer">
                <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    <Database size={40} className="text-blue-500 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                    OMDb API
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                    Always up-to-date and reliable data thanks to direct integration with the OMDb API.
                </p>
            </Link>

        </div>
      </div>

    </div>
  );
};

export default LandingPage;