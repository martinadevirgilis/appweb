import React from 'react';

// COMPONENTE VIEWTOGGLE Permettere all'utente di cambiare la visualizzazione dei film tra modalità "griglia" (grid) e modalità "lista" (list)
const ViewToggle = ({ viewMode, setViewMode }) => {
  return (
    // contenitore principale
    <div className="bg-[#1f2937] p-1 rounded-lg border border-white/10 inline-flex shadow-md mb-3">
      
     
      <button
        onClick={() => setViewMode('grid')} 
        className={`flex items-center gap-2 px-5 py-2 rounded-md text-sm font-bold  ${
          viewMode === 'grid' 
            ? 'bg-[#8b5cf6] text-white shadow-lg shadow-purple-500/20' 
            : 'text-gray-400 hover:text-white hover:bg-white/5'       
        }`}
      >
        Grid
      </button>

      {/* BOTTONE LIST */}
      <button
        onClick={() => setViewMode('list')} 
        className={`flex items-center gap-2 px-5 py-2 rounded-md text-sm font-bold ${
          viewMode === 'list'
            ? 'bg-[#8b5cf6] text-white shadow-lg shadow-purple-500/20'
            : 'text-gray-400 hover:text-white hover:bg-white/5'        
        }`}
      >
        List
      </button>

    </div>
  );
};

export default ViewToggle;