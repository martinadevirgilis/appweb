import React from 'react';
import { NavLink } from 'react-router-dom';
import SadnessImage from '../assets/images/sadness.png'; 

function NotFound() {
  return (
    <div className="min-h-screen bg-[#2e2a5b] text-white flex items-center justify-center p-6 font-sans selection:bg-[#8b5cf6] selection:text-white">
      
   
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
        
      
        <div className="flex-1 flex justify-center md:justify-end">
          <img 
            src={SadnessImage} 
            alt="Tristezza di Inside Out che piange" 
            className="w-64 md:w-96 lg:w-[500px] h-auto object-contain drop-shadow-2xl"
          />
        </div>

        <div className="flex-1 text-center flex flex-col items-center">
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-[0.15em] text-white mb-6 uppercase leading-tight whitespace-nowrap">
            Awww...Don't Cry.
          </h1>
          
          <div className="text-gray-300 text-lg md:text-xl space-y-2 mb-10 font-light tracking-wide">
            <p className="font-medium">It's just a 404 Error!</p>
            <p>It looks like the page you're looking for doesn't exist, has been moved, or... maybe it was just a bad special effect.</p>
          </div>
          
          <NavLink 
            to="/" 
            className="inline-block px-10 py-4 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-bold rounded-full transition-all shadow-lg shadow-indigo-900/50 hover:scale-105"
          >
            Go to Homepage
          </NavLink>

        </div>

      </div>
    </div>
  );
}

export default NotFound;
