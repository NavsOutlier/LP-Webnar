
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-white font-montserrat font-bold text-xl tracking-tight">
            LOUISIANE <span className="text-primary">AURORA</span>
          </span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#problema" className="text-white hover:text-primary transition-colors text-sm font-medium">Os Riscos</a>
          <a href="#especialista" className="text-white hover:text-primary transition-colors text-sm font-medium">A Especialista</a>
          <a href="#conteudo" className="text-white hover:text-primary transition-colors text-sm font-medium">Conteúdo</a>
          <a href="#checkout" className="btn-gradient px-4 py-2 rounded-lg text-white text-sm font-bold">Garantir Vaga</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
