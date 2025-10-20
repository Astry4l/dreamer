import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const TopBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    // Reset scroll progress when route changes
    setScrollProgress(0);
    
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Calculate progress based on first viewport scroll
      const progress = Math.min(scrollY / (windowHeight * 0.5), 1);
      setScrollProgress(progress);
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]); // Re-run when route changes

  return (
    <div 
      className="bg-gradient-to-r from-pulse-500 to-pulse-600 text-white py-2 px-4 text-center text-sm fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-out"
      style={{
        transform: `translateX(-${scrollProgress * 100}%)`
      }}
    >
      <p className="max-w-7xl mx-auto">
        🚀 <span className="font-medium">Levée de fonds en cours</span> - Lauréat DeepTech Neo 2024
      </p>
    </div>
  );
};

export default TopBar;