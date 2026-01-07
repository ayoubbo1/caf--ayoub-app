import React, { useState } from 'react'
import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <nav className="bg-gradient-to-r from-amber-600 to-amber-800 sticky top-0 z-50 shadow-lg py-3 w-full">
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to={"/home"} className="z-50">
          <div className="font-semibold text-lg flex items-center gap-3 text-orange-100">
            <Coffee className="size-8" />
            <h1 className="font-semibold text-xl md:text-2xl hover:opacity-80 transition">
              Le Rivage Palace
            </h1>
          </div>
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-3 text-orange-100">
          <NavLinkItem to="/home" label="Accueil" />
          <NavLinkItem to="/about" label="À propos" />
          <NavLinkItem to="/menu" label="Menu" />
          <NavLinkItem to="/galerie" label="Galerie" />
          <NavLinkItem to="/contact" label="Contact" />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={toggleMenu} 
            className="text-orange-100 focus:outline-none z-50"
          >
            {isOpen ? <X className="size-8" /> : <Menu className="size-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Dropdown List) */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-amber-800 transition-all duration-300 ease-in-out shadow-xl ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"
        }`}
      >
        <div className="flex flex-col items-center py-6 gap-4 text-orange-100">
          <NavLinkItem to="/home" label="Accueil" onClick={() => setIsOpen(false)} />
          <NavLinkItem to="/about" label="À propos" onClick={() => setIsOpen(false)} />
          <NavLinkItem to="/menu" label="Menu" onClick={() => setIsOpen(false)} />
          <NavLinkItem to="/galerie" label="Galerie" onClick={() => setIsOpen(false)} />
          <NavLinkItem to="/contact" label="Contact" onClick={() => setIsOpen(false)} />
        </div>
      </div>
    </nav>
  );
};

// Component sghir bach may-t-3awidch l-code dyal les links
const NavLinkItem = ({ to, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="py-2 px-3 text-lg font-normal hover:text-amber-300 transition duration-300 w-full text-center md:w-auto"
  >
    {label}
  </Link>
  );


export default Navbar