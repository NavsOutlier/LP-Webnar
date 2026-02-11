
import React from 'react';

const Curriculum: React.FC = () => {
  const topics = [
    {
      title: "Metodologia DRPS",
      desc: "Entenda as 90 variáveis validadas que eliminam o 'achismo' e trazem ciência para sua gestão de pessoas.",
      icon: "📊"
    },
    {
      title: "Blindagem Jurídica",
      desc: "Como criar provas técnicas auditáveis que sustentam defesas em fiscalizações e processos trabalhistas.",
      icon: "⚖️"
    },
    {
      title: "Somatização e DORT",
      desc: "A relação direta entre o estresse mental crônico e os afastamentos por causas físicas (como LER/DORT).",
      icon: "🧠"
    },
    {
      title: "Gestão Financeira",
      desc: "Estratégias para proteger o caixa reduzindo turnover, absenteísmo e o FAP através da conformidade com a NR1.",
      icon: "💰"
    }
  ];

  return (
    <section id="conteudo" className="py-24 px-4 bg-dark text-white relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-montserrat font-bold text-center mb-16">
          O que você vai dominar neste <span className="text-primary">Webinar</span>:
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topics.map((topic, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary transition-all duration-300 flex flex-col items-center text-center">
              <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {topic.icon}
              </div>
              <h4 className="font-bold text-primary mb-4 text-xl font-montserrat">
                {topic.title}
              </h4>
              <p className="text-gray-400 leading-relaxed">
                {topic.desc}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 bg-primary/20 border border-primary/30 p-10 rounded-3xl relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
          <h3 className="text-2xl md:text-3xl font-montserrat font-bold mb-4 flex items-center justify-center gap-3">
            <span className="text-accent text-4xl">🎁</span> PRESENTE EXCLUSIVO
          </h3>
          <p className="text-xl md:text-2xl mb-6 text-gray-200">
            Ao participar, você ganha acesso ao meu <span className="text-white font-bold">Raio-X de Riscos Psicossociais</span>.
          </p>
          <p className="text-gray-400 italic max-w-2xl mx-auto">
            Um diagnóstico inicial que poupa horas de consultoria externa e direciona sua empresa imediatamente para o caminho da conformidade técnica.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
