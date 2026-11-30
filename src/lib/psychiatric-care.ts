import { siteUrl } from "./site";

/** Psychiatric admission page for Araraquara: institution-declared team, hospital limits and matching FAQ schema. */
export const psychiatricPagePath = "/internacao-psiquiatrica-araraquara";
export const psychiatricPageUrl = `${siteUrl}${psychiatricPagePath}`;

export const psychiatricMetadata = {
  title: "Internação Psiquiátrica em Araraquara SP | Plantão 24h",
  description: "Crises psiquiátricas, depressão grave e diagnóstico duplo em Araraquara: psiquiatra Dr. Mayrton Mascaro Junior, enfermagem 24h e WhatsApp 24h.",
} as const;

export const psychiatricScope = {
  psychiatrist: { name: "Dr. Mayrton Mascaro Junior", registration: "CRM-SP 119.473" },
  nurse: { name: "Isabelly Letícia Rosa", registration: "COREN-SP 788016" },
  ownUnitHospitalWard: false,
  involuntaryAdmissionByHabilitatedUnit: true,
  emergencyPhone: "192",
  emotionalSupportPhone: "188",
} as const;

export const psychiatricWhatsappMessage = "Olá, vim pelo site (página de Internação Psiquiátrica em Araraquara) e preciso de orientação sobre uma crise psiquiátrica.";

export const psychiatricFaqs = [
  { question: "Quando procurar urgência antes de falar com a Central?", answer: "Se houver risco de suicídio, agressividade, surto com perda de contato com a realidade, intoxicação grave ou sinais clínicos de alerta, acione o SAMU 192 ou vá ao pronto-socorro mais próximo. O CVV atende pelo 188. Depois do atendimento de urgência, a Central orienta a família sobre os próximos passos." },
  { question: "Quem faz a avaliação psiquiátrica?", answer: "A instituição informa o acompanhamento do médico psiquiatra Dr. Mayrton Mascaro Junior (CRM-SP 119.473), responsável pela avaliação clínica psiquiátrica, prescrição quando indicada e acompanhamento médico. A indicação de cada cuidado depende dessa avaliação individual." },
  { question: "A unidade de Araraquara é um hospital psiquiátrico?", answer: "Não. A unidade própria realiza acolhimento voluntário com acompanhamento psiquiátrico e de enfermagem. Quando a avaliação indica internação hospitalar ou internação involuntária, a Central orienta a família e encaminha para estabelecimentos habilitados, com responsabilidade médica, conforme a Lei 10.216/2001." },
  { question: "Como funciona o cuidado com diagnóstico duplo?", answer: "Quando a dependência química aparece junto com depressão, ansiedade, transtorno bipolar ou outro quadro psiquiátrico, a avaliação considera os dois aspectos. O plano une acompanhamento médico, suporte psicológico e rotina terapêutica, com encaminhamento sempre que o quadro exigir outro nível de cuidado." },
  { question: "Como a enfermagem acompanha os pacientes?", answer: "A instituição informa que a enfermeira Isabelly Letícia Rosa (COREN-SP 788016) coordena os cuidados de enfermagem 24 horas, com monitoramento de sinais vitais e assistência humanizada na unidade." },
] as const;

export const psychiatricFaqSchema = {
  "@type": "FAQPage",
  mainEntity: psychiatricFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
};
