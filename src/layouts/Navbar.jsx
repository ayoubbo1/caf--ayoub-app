import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom";
import { Coffee, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState("Chargement...");
  const [visitCount, setVisitCount] = useState(0);

  // Function to get user location
    useEffect(() => {
      const getUserLocation = async () => {
        // Only run on client side
        if (typeof window === 'undefined') return;
        
        // Check if geolocation is available
        if (!navigator.geolocation) {
          setLocation('Geolocation not supported');
          return;
        }
  
        // Request user's permission for location
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              
              // Use reverse geocoding to get city and country
              const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
                {
                  headers: {
                    'User-Agent': 'CoffeeShop/1.0'
                  }
                }
              );
              
              if (response.ok) {
                const data = await response.json();
                const city = data.address.city || data.address.town || data.address.village || 'Unknown';
                const country = data.address.country || 'Unknown';
                setLocation(`${city}, ${country}`);
              } else {
                setLocation('Location unavailable');
              }
            } catch (error) {
              console.error('Error fetching location details:', error);
              setLocation('Location unavailable');
            }
          },
          (error) => {
            console.error('Geolocation error:', error);
            if (error.code === error.PERMISSION_DENIED) {
              setLocation('Permission denied');
            } else {
              setLocation('Location unavailable');
            }
          },
          {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0
          }
        );
      };
  
      // Add a small delay to ensure client-side rendering
      const timer = setTimeout(() => {
        getUserLocation();
      }, 100);
  
      return () => clearTimeout(timer);
    }, []);

  useEffect(() => {
      const trackVisits = () => {
        // Check if we already tracked this session
        const sessionTracked = sessionStorage.getItem('visitTracked');
        
        if (!sessionTracked) {
          const visits = localStorage.getItem('websiteVisits');
          const currentCount = visits ? parseInt(visits, 10) + 1 : 1;
          localStorage.setItem('websiteVisits', currentCount.toString());
          setVisitCount(currentCount);
          
          // Mark this session as tracked
          sessionStorage.setItem('visitTracked', 'true');
        } else {
          // Just read the existing count
          const visits = localStorage.getItem('websiteVisits');
          setVisitCount(visits ? parseInt(visits, 10) : 0);
        }
      };
  
      trackVisits();
    }, []);



  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-gradient-to-r from-amber-600 to-amber-800 sticky top-0 z-50 shadow-lg py-3 w-full">
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to={"/"} className="z-50 shrink-0">
          <div className="font-semibold text-lg flex items-center gap-3 text-orange-100">
            <Coffee className="size-8" />
            <h1 className="font-semibold text-xl md:text-2xl hover:opacity-80 transition">
              Cafe Ayoub
            </h1>
          </div>
        </Link>

        <div className='flex items-center gap-2'>
          {/* Location Display */}
        <div className="flex items-center gap-3 text-orange-100 text-m">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{location || 'Loading...'}</span>
        </div>

        {/* Visit Counter */}
        <div className="flex items-center gap-3 text-orange-100 text-m">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <span>Visits: {visitCount}</span>
        </div>
        </div>

        


        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-3 text-orange-100 font-medium">
          <NavLinkItem to="/" label="Accueil" />
          <NavLinkItem to="/about" label="À propos" />
          <NavLinkItem to="/menu" label="Menu" />
          <NavLinkItem to="/galerie" label="Galerie" />
          <NavLinkItem to="/contact" label="Contact" />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-orange-100 focus:outline-none z-50">
            {isOpen ? <X className="size-8" /> : <Menu className="size-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-amber-800 transition-all duration-300 ${isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"}`}>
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

const NavLinkItem = ({ to, label, onClick }) => (
  <Link to={to} onClick={onClick} className="py-2 px-3 text-lg font-normal hover:text-amber-300 transition duration-300 w-full text-center md:w-auto">
    {label}
  </Link>
);

export default Navbar;