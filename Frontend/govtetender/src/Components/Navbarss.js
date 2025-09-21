import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbarss() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-violet-200 via-purple-500 to-pink-500 text-white shadow-lg">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        
        {/* Logo + Brand */}
        <Link to="/" className="flex items-center gap-2">
         
      
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 font-bold">
          <Link to="/" className="hover:text-blue-300 transition">Home</Link>
          <Link to="/About" className="hover:text-blue-300 transition">About</Link>
          <Link to="/Register" className="hover:text-blue-300 transition">Register</Link>
          <Link to="/Login" className="hover:text-blue-300 transition">Login</Link>
          <Link to="/Contact" className="hover:text-blue-300 transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
