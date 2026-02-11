
import React from 'react';

const PainPoints: React.FC = () => {
  return (
    <section id="problema" className="py-24 px-4 bg-light">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-montserrat font-bold text-dark mb-8 leading-tight">
              O custo invisível de um CNPJ sem gestão psicossocial
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Muitos gestores ignoram o risco até que o <strong>B31</strong> (doença comum) se torne um <strong>B91</strong> (acidentário). Quando isso acontece, o estrago no caixa já começou.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  code: "B91",
                  title: "Estabilidade e FGTS",
                  desc: "Pagamento obrigatório de FGTS durante o afastamento e 12 meses de estabilidade após o retorno."
                },
                {
                  code: "FAP",
                  title: "Aumento de Impostos",
                  desc: "Um único erro de nexo causal pode aumentar o FAP, sobretaxando toda a sua folha de pagamento."
                },
                {
                  code: "NR1",
                  title: "Exigência de Provas",
                  desc: "O MTE e a Justiça do Trabalho agora exigem provas técnicas robustas, não apenas checklists genéricos."
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="bg-red-500 text-white w-12 h-12 flex items-center justify-center rounded-lg font-bold flex-shrink-0">
                    {item.code}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-lg">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
              <div className="text-primary mb-6">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01703V14H12.017C14.2262 14 16.017 12.2091 16.017 10V7.00003H18.017V10C18.017 13.3137 15.3307 16 12.017 16V21H14.017Z" />
                  <path d="M11.1303 5.04359C11.5209 4.65306 12.154 4.65306 12.5445 5.04359L15.4216 7.92072C15.8122 8.31124 15.8122 8.94441 15.4216 9.33493L12.5445 12.2121C12.154 12.6026 11.5209 12.6026 11.1303 12.2121L8.25321 9.33493C7.86269 8.94441 7.86269 8.31124 8.25321 7.92072L11.1303 5.04359Z" />
                </svg>
              </div>
              <blockquote className="text-2xl font-montserrat italic font-bold text-dark mb-6 leading-tight">
                "O trabalho não é neutro em relação à saúde."
              </blockquote>
              <cite className="block text-gray-500 not-italic mb-6">— Ministério do Trabalho e Emprego (MTE)</cite>
              <p className="text-gray-700 leading-relaxed">
                A NR1 exige que a empresa mapeie o que é invisível. Sem uma metodologia validada de gestão psicossocial, você está deixando o seu caixa exposto a multas e passivos trabalhistas silenciosos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
