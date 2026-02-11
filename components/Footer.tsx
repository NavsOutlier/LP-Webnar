
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 text-center text-gray-400 text-sm bg-dark">
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-white font-montserrat font-bold text-xl mb-6">LOUISIANE <span className="text-primary">AURORA</span></h3>
        <p className="mb-4">&copy; 2024 Louisiane Aurora - Psicologia e Estratégia Corporativa</p>
        <p className="font-light">
          Poços de Caldas - MG | CRP 04/59645
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">Políticas de Privacidade</a>
          <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-primary transition-colors">Contato</a>
        </div>
        <p className="mt-12 text-[10px] uppercase tracking-widest opacity-30">
          Transformando a saúde ocupacional em inteligência de negócio.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
