import React from "react";
import { NavLink } from "react-router-dom";
import Logo from '../assets/images/logo.png';
import Unimib from '../assets/images/unimib.jpg'


function Footer(props) {
    const {courseLink, navItems } = props;

    const itemList = navItems.map((item) => {
        return (
            <li key={item.url}>
                <NavLink to={item.url}
                    className={({ isActive }) => 
                        `text-sm font-bold uppercase tracking-wider transition-colors 
                        ${isActive 
                            ? "text-[#8b5cf6]" 
                            : "text-gray-300 hover:text-white" 
                        }`
                    }
                >
                    {item.text}
                </NavLink>
            </li>
        )
    });

    return (
        
        <footer className="bg-[#1f2937] border-t border-white/20 text-white py-6 mt-auto shadow-[0_-5px_20px_rgba(0,0,0,0.3)]">
            
            
            <div className="max-w-7xl mx-auto px-6 lg:px-10"> 

                
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">

                    
                    <div className="flex-1 flex justify-start">
                        <div className="flex gap-2">
                            <img src={Logo} alt="Logo Sito" className="h-40 w-auto" />
                        </div>
                    </div>

                   
                    <ul className="flex gap-8 items-center justify-center">
                        {itemList}
                    </ul>

                   
                    <div className="flex-1 flex justify-end">
                        <a href={courseLink} target="_blank" rel="noreferrer" className="block bg-white p-1 rounded-sm">
                            <img
                                src={Unimib}
                                alt= "University logo"
                                className="h-10 w-auto"
                            />
                        </a>
                    </div>
                </div>

               
                <hr className="border-gray-600/50 mb-6" />

               
                <div className="text-center text-sm text-gray-400">
                    <p>
                        © 2026 MovieApp, All Rights reserved
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;  
