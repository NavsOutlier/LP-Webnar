
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative bg-dark text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-transparent"></div>
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" 
          alt="Modern Office Background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative max-w-4xl mx-auto pt-32 pb-24 px-4 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-xs md:text-sm font-semibold mb-8 border border-white/20 uppercase tracking-widest animate-pulse">
          Webinar Exclusivo: NR1 na Prática
        </span>
        <h1 className="text-4xl md:text-7xl font-montserrat font-bold leading-tight mb-8">
          Sua empresa está protegida ou você só tem o papel da <span className="text-primary underline decoration-white underline-offset-8">NR1</span>?
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
          Aprenda a transformar a adequação à norma em estratégia de lucro e blinde seu CNPJ contra os custos invisíveis do adoecimento mental.
        </p>
        
        <div className="flex flex-col items-center gap-6">
          <a href="#checkout" className="btn-gradient px-10 py-6 rounded-xl text-xl md:text-2xl font-bold w-full md:w-auto text-center shadow-2xl hover:scale-105 transform transition duration-300">
            QUERO GARANTIR MINHA PROTEÇÃO AGORA
          </a>
          <div className="flex items-center gap-2 text-primary font-semibold">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
            <span className="text-white">Presente: Raio-X de Riscos Psicossociais incluso</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
