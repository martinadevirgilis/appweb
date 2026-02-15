import React, { useState } from 'react'; 
import { Search, ChevronDown } from 'lucide-react';


const FilterBar = ({ filters, onUpdateFilter, onSearch }) => {
  
  const [localInput, setLocalInput] = useState('');
  
  const handleTriggerSearch = () => {
    
    if (!localInput.trim()) return;

    
    onUpdateFilter('search', localInput);

    
    setTimeout(() => {
      onSearch();
    }, 0);
  };

  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleTriggerSearch();
    }
  };

  return (
   
    <div className="flex flex-col lg:flex-row gap-4 mb-8">
      
      
      <div className="relative flex-grow bg-white rounded-md overflow-hidden text-gray-800 flex items-center h-12">
        <Search className="ml-4 text-gray-400" size={20} />
        
        <input 
          type="text"
          autoFocus={true} 
          placeholder="Search..."
          className="w-full h-full px-3 outline-none placeholder-gray-500"
          
          
          value={localInput} 
          onChange={(e) => setLocalInput(e.target.value)}
          

          onKeyDown={handleKeyDown}
        />
      </div>

      
      <div className="flex gap-4">
        
        
        <div className="relative">
          <select 
            className="h-12 pl-4 pr-10 bg-[#1f2937] hover:bg-[#374151] rounded-md appearance-none outline-none cursor-pointer transition-colors min-w-[140px] text-white"
            value={filters.type}
            onChange={(e) => onUpdateFilter('type', e.target.value)}
          >
            <option value="">All types</option>
            <option value="movie">Movies</option>
            <option value="series">TV series</option>
          </select>
          <ChevronDown className="absolute right-3 top-3.5 pointer-events-none text-gray-400" size={16}/>
        </div>

        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Years"
            className="h-12 w-[100px] pl-4 bg-[#1f2937] hover:bg-[#374151] rounded-md outline-none text-white placeholder-gray-400 transition-colors"
            value={filters.year}
            onChange={(e) => onUpdateFilter('year', e.target.value)}
          />
        </div>

        
        <div className="relative">
          <select 
            className="h-12 pl-4 pr-10 bg-[#1f2937] hover:bg-[#374151] rounded-md appearance-none outline-none cursor-pointer transition-colors min-w-[140px] text-white"
            value={filters.sort}
            onChange={(e) => onUpdateFilter('sort', e.target.value)}
          >
            <option value="">Relevance</option>
            <option value="newest">Most recent</option>
            <option value="oldest">Oldest</option>
          </select>
          <ChevronDown className="absolute right-3 top-3.5 pointer-events-none text-gray-400" size={16}/>
        </div>

        
        <button 
          onClick={handleTriggerSearch} 
          className="h-12 px-8 bg-[#8b5cf6] hover:bg-[#7c3aed] rounded-md font-semibold transition-colors shadow-lg shadow-indigo-900/20 text-white"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default FilterBar;