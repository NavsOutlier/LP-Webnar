
import React from 'react';

const Offer: React.FC = () => {
  return (
    <section id="checkout" className="py-24 px-4 bg-light relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative z-10 bg-white p-12 md:p-16 rounded-[2.5rem] shadow-2xl border border-gray-100">
          <h2 className="text-3xl md:text-5xl font-montserrat font-bold text-dark mb-4">
            Investimento Irrisório.<br/><span className="text-primary">Proteção Imediata.</span>
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
            Não espere a primeira notificação do MTE para entender que a saúde mental é um custo operacional que pode ser gerido.
          </p>
          
          <div className="my-10 p-8 rounded-3xl bg-gray-50 border-2 border-dashed border-gray-200 relative">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-dark font-bold px-4 py-1 rounded-full text-sm uppercase tracking-widest shadow-sm">
              Única Oportunidade
            </span>
            <p className="text-gray-400 line-through text-xl mb-2">De R$ 197,00</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl font-bold text-dark self-start mt-2">R$</span>
              <p className="text-7xl md:text-8xl font-montserrat font-bold text-dark tracking-tighter">47,90</p>
            </div>
            <p className="text-gray-500 mt-4 text-base font-medium">Pagamento único • Acesso Vitalício ao Webinar + Bônus</p>
          </div>
          
          <button className="btn-gradient block w-full py-7 rounded-2xl text-white text-2xl md:text-3xl font-bold shadow-2xl uppercase tracking-widest transform transition hover:scale-[1.02] active:scale-[0.98]">
            Quero garantir minha proteção
          </button>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 text-gray-400 text-xs md:text-sm font-medium border-t border-gray-100 pt-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.9L9.03 9.069a1 1 0 00.939 0L16.833 4.9A2 2 0 0015 4H4a2 2 0 00-1.834.9zM3 7v5a2 2 0 002 2h10a2 2 0 002-2V7l-6.03 3.655a3 3 0 01-2.94 0L3 7z" clipRule="evenodd"></path></svg>
              </div>
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path></svg>
              </div>
              <span>Certificação MEC inclusa</span>
            </div>
            <div className="flex flex-col items-center gap-2 col-span-2 md:col-span-1">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
              </div>
              <span>Satisfação Garantida</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;
