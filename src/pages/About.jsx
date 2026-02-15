import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Layers, User, BookOpen } from 'lucide-react';

function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#2e2a5b] text-white font-sans selection:bg-[#8b5cf6] selection:text-white pt-16 pb-32 px-6 flex flex-col items-center">
      
      <div className="max-w-4xl w-full mx-auto">

       

        {/* titolo e descrizione */}
        <div className=" mb-16">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-12">
              University Project 
            </h1>

            <p className="text-lg leading-relaxed mb-6"> 
              This site was created as a place dedicated to <span className="font-bold">cinema lovers</span>, designed to <span className="font-bold">explore films</span> from every era, from the great classics of the past to the most recent releases.
            </p>
                
            <p className="text-lg leading-relaxed"> 
              Here, you don't just search: you can build your own <span className="font-bold">personal library</span>. Use the <span className="font-bold ">checkbox</span> to keep track of titles you've already watched and click the <span className="font-bold">heart</span> to save your <span className="font-bold">favorites</span>, creating a <span className="font-bold">personalized playlist</span> that's always at your fingertips.
            </p>
        </div>

        {/*Card */}
        <div className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-16 mb-20 shadow-2xl relative overflow-hidden">
            
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#8b5cf6]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="flex flex-col gap-12 relative z-10">
                
                {/* Università */}
                <div className="flex flex-col items-center text-center">
                    
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Università degli Studi di Milano-Bicocca</h2>
                    <p className="text-gray-400 font-medium text-lg">Laurea Magistrale</p>
                </div>

                {/* Griglia Autore & Corso */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-15 text-center">
                    
                    {/* Autore */}
                    <div className="flex flex-col items-center">
                        <div className="mb-4 text-gray-400"><User size={28} /></div>
                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">
                           Developed by
                        </p>
                        <p className="text-xl font-semibold text-white">
                            Martina De Virgilis
                        </p>
                    </div>

                    {/* Corso */}
                    <div className="flex flex-col items-center">
                        <div className="mb-4 text-gray-400"><BookOpen size={28} /></div>
                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">
                            Course
                        </p>
                        <p className="text-xl font-semibold text-white leading-snug">
                            Applicazione Web:<br/>Progettazione e Sviluppo
                        </p>
                        <p className="text-sm mt-2 text-white font-medium">A.A. 2025-2026</p>
                    </div>
                </div>

            </div>
        </div>

        

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-30 w-full max-w-2xl mx-auto">
            
        
            <a 
                href="https://react.dev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center cursor-pointer w-full"
            >
                <div className="w-24 h-24 bg-[#8b5cf6]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#8b5cf6] group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                    <Code size={40} className="text-[#8b5cf6] group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#8b5cf6] transition-colors">React</h3>
                
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                    Developed using the React (Vite) ecosystem to manage the application's component logic, states, and routing.
                </p>
            </a>

           
            <a 
                href="https://tailwindcss.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center cursor-pointer w-full"
            >
                <div className="w-24 h-24 bg-teal-500/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                    <Layers size={40} className="text-teal-400 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-teal-400 transition-colors">Tailwind CSS</h3>
                
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                    Styled entirely with Tailwind CSS for a modern, responsive, and consistent design, without the use of external CSS files.
                </p>
            </a>

        </div>

      </div>
    </div>
  );
};

export default About;