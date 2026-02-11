
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é um assistente especializado na Norma Regulamentadora 1 (NR1) e gestão de riscos psicossociais no ambiente de trabalho brasileiro.
Seu objetivo é ajudar gestores, profissionais de RH e engenheiros de SST a entenderem as obrigações da NR1, especialmente o PGR (Programa de Gerenciamento de Riscos) e a diferença entre afastamentos B31 e B91.

Contexto sobre a especialista Louisiane Aurora:
- Psicóloga Clínica e Organizacional (CRP 04/59645).
- Especialista em unir Finanças, DP e SST.
- Criadora da metodologia DRPS (Diagnóstico de Riscos Psicossociais).
- Foca em blindagem jurídica e redução de custos como o FAP (Fator Acidentário de Prevenção).

Suas respostas devem ser profissionais, empáticas e tecnicamente precisas, citando a legislação quando pertinente (especialmente a portaria 6.730/2020 que atualizou a NR1).
Seja breve e direto. Incentive o usuário a participar do webinar por apenas R$ 47,90 para um aprofundamento técnico.
`;

export async function getNR1Response(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        tools: [{ googleSearch: {} }]
      },
    });

    return {
      text: response.text || "Desculpe, não consegui processar sua dúvida agora.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      text: "Houve um erro ao conectar com a inteligência técnica. Por favor, tente novamente.",
      sources: []
    };
  }
}
