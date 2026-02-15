import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from './LoginButton';
import LogoutButton from './LogoutButton';


function Header (props) {
  const { logo, navItems } = props
  
  
  const [isOpen, setIsOpen] = useState(false);
  
  
  const { isAuthenticated, user, isLoading } = useAuth0();


  return (
    
    <header className="bg-[#1f2937] backdrop-blur-md border-b border-white/5 sticky top-0 z-50 shadow-lg">
     
     
     <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
      
        <NavLink to="/" className="flex items-center gap-3 group">
          <img 
            src={logo} 
            alt="MovieApp Logo" 
            className="h-30 w-auto group-hover:scale-105" 
          />
        </NavLink>

         {/* NAVBAR DESKTOP */}
        <nav className="hidden md:flex gap-8 items-center">
          
          {navItems.map((item) => (
            <NavLink
              key={item.text}
              to={item.url}
              className={({ isActive }) => 
                `text-sm font-bold tracking-wider transition-colors
                 ${isActive 
                  ? "text-[#8b5cf6]" 
                  : "text-gray-300 hover:text-white" 
                }`
              }
            >
              {item.text}
            </NavLink>
          ))}

          
          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-600">
            {isLoading ? (
              <div className="w-8 h-8 border-2 border-[#8b5cf6] border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
             
                {isAuthenticated ? (
                  <>
                    
                    <NavLink 
                      to="/profile" 
                      className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300"
                    >
                      <img 
                        src={user?.picture} 
                        alt={user?.name}
                        className="w-8 h-8 rounded-full border-2 border-[#8b5cf6] hover:border-white transition-all"
                      />
                      <span className="text-sm font-medium">{user?.name}</span>
                    </NavLink>
                    
                    
                    <LogoutButton /> 
                  </>
                ) : (
                 
                  <LoginButton />
                )}
              </>
            )}
          </div>
        </nav>

       
        {/* PULSANTE MENU HAMBURGER MOBILE */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white hover:text-[#8b5cf6] transition-colors focus:outline-none"
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

       {/* MENU MOBILE */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#1f2937] border-b border-gray-700 shadow-2xl animate-in slide-in-from-top-5">
          
          
          <nav className="flex flex-col items-center py-6 space-y-6">
            {navItems.map((item) => (
              <NavLink
                key={item.text}
                to={item.url}
                onClick={() => setIsOpen(false)}
                
                className={({ isActive }) =>
                  `text-lg font-bold tracking-wider transition-colors duration-300 
                ${isActive 
                  ? "text-[#8b5cf6]" 
                  : "text-gray-300 hover:text-white" 
                  }`
                }
              >
                {item.text}
              </NavLink>
            ))}

                <div className="w-full border-t border-gray-600 pt-6 flex flex-col items-center gap-4">
                  
          
                  {isLoading ? (
                    <div className="w-10 h-10 border-3 border-[#8b5cf6] border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      
                      {isAuthenticated ? (
                        <>
                         
                          <NavLink 
                            to="/profile" 
                            onClick={() => setIsOpen(false)}
                            className="flex flex-col items-center gap-2 text-gray-300 hover:text-white transition-colors"
                          >
                            <img 
                              src={user?.picture} 
                              alt={user?.name}
                              className="w-12 h-12 rounded-full border-2 border-[#8b5cf6]"
                            />
                            <span className="text-sm font-medium">{user?.name}</span>
                          </NavLink>
                          
                         
                          <LogoutButton />
                        </>
                      ) : (
                      
                        <LoginButton />
                      )}
                    </>
                  )}
                </div>
            </nav>
        </div>
      )}

    </header>
  );
};

export default Header;