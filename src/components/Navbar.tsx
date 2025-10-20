import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMouseNearTop, setIsMouseNearTop] = useState(true);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setIsMouseNearTop(e.clientY < 100);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent background scrolling when menu is open
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
      document.body.style.overflow = '';
    }
  };
  return <header className={cn("fixed top-0 left-0 right-0 z-50 py-1 sm:py-1 md:py-2 transition-all duration-300", 
      isMouseNearTop || isMenuOpen ? "translate-y-0" : "-translate-y-full",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="container flex items-center justify-between sm:px-6 lg:px-8 px-[9px] py-0 my-0">
        <a href="#" className="flex items-center space-x-2" onClick={e => {
        e.preventDefault();
        scrollToTop();
      }} aria-label="DREAMER">
          <img src="/dreamer-logo-correct.png" alt="DREAMER" className="h-20 sm:h-24 md:h-28 w-auto object-contain" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="nav-link" onClick={e => {
          e.preventDefault();
          scrollToTop();
        }}>
            Accueil
          </a>
          <a href="#market" className="nav-link">Marché</a>
          <a href="#competitive" className="nav-link">Avantages</a>
          <a href="#technology" className="nav-link">Technologie</a>
          <a href="#team" className="nav-link">Équipe</a>
          <a href="#awards" className="nav-link">Récompenses</a>
          <a href="#business" className="nav-link">Investissement</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* Mobile menu button - increased touch target */}
        <button className="md:hidden text-gray-700 p-3 focus:outline-none" onClick={toggleMenu} aria-label={isMenuOpen ? "Close menu" : "Open menu"}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation - enhanced accessibility and touch experience */}
      <div className={cn("fixed inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col pt-20 px-4 md:hidden transition-all duration-300 ease-in-out", isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none")}>
        <nav className="flex flex-col space-y-6 items-stretch mt-4 max-w-sm mx-auto w-full">
          <a href="#" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={e => {
          e.preventDefault();
          scrollToTop();
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Accueil
          </a>
          <a href="#market" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Marché
          </a>
          <a href="#competitive" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Avantages
          </a>
          <a href="#technology" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Technologie
          </a>
          <a href="#team" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Équipe
          </a>
          <a href="#awards" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Récompenses
          </a>
          <a href="#business" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Investissement
          </a>
          <a href="#contact" className="mobile-nav-item text-lg font-medium py-4 px-4 text-center rounded-xl bg-gray-50/80 hover:bg-primary/10 transition-all duration-200 active:scale-95 min-h-[56px] flex items-center justify-center" onClick={() => {
          setIsMenuOpen(false);
          document.body.style.overflow = '';
        }}>
            Contact
          </a>
        </nav>
      </div>
    </header>;
};
export default Navbar;