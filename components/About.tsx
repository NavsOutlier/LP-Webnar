
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="especialista" className="py-24 px-4 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full -ml-48 -mb-48"></div>
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        <div className="w-full md:w-2/5">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="http://googleusercontent.com/image_collection/image_retrieval/15405631268992499494" 
                alt="Louisiane Aurora" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-dark text-white p-6 rounded-2xl shadow-xl hidden lg:block">
              <p className="text-3xl font-bold">10+</p>
              <p className="text-xs uppercase tracking-widest text-primary font-bold">Anos de Experiência</p>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-3/5">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">A Especialista</span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-dark mb-6">Louisiane Aurora</h2>
          <p className="text-primary font-bold text-xl mb-8 flex items-center gap-2">
            Psicóloga Clínica e Organizacional <span className="text-gray-300">|</span> <span className="text-dark font-normal text-sm">CRP 04/59645</span>
          </p>
          
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <div className="flex gap-4">
              <div className="mt-1 w-6 h-6 text-primary flex-shrink-0">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <p><strong className="text-dark">Visão 360º:</strong> Bagagem multidisciplinar unindo Financeiro, DP e Segurança do Trabalho.</p>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-6 h-6 text-primary flex-shrink-0">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <p><strong className="text-dark">Expertise Certificada:</strong> Implementadora de NR1 com formação técnica chancelada pelo MEC.</p>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-6 h-6 text-primary flex-shrink-0">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <p><strong className="text-dark">Foco em Resultado:</strong> Traduz a psicologia para indicadores de rentabilidade e blindagem jurídica do CNPJ.</p>
            </div>
          </div>
          
          <p className="mt-10 p-6 bg-light rounded-2xl border-l-4 border-primary text-gray-500 font-light italic">
            "Especialista em unir os pilares da Terapia Cognitivo-Comportamental às exigências técnicas e fiscalizatórias do Ministério do Trabalho."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
