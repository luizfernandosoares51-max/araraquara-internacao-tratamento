import { siteUrl, whatsappNumber } from "./site";
import { cityCtrMetadata, descriptionMax, firstWithin, rescueCtrMetadata, titleMax } from "./search-ctr-metadata";
import { getExpansionServiceGuidance } from "./city-service-guidance";

/**
 * Bauru (reactivated 01/12/2026), Araçatuba, Sorocaba and Vargem Grande Paulista.
 * Araçatuba's own unit is an institution declaration without a supplied address, so
 * no street address is published. Involuntary care happens in habilitated units,
 * the female unit is in São Carlos, and rescue copy never uses the word "ambulância".
 */
export type ExpansionServiceKey = "involuntary" | "voluntary" | "women" | "rescue" | "insurance" | "elderly" | "youth" | "medication" | "alcohol" | "cocaine" | "gambling" | "dual";
type Faq = { question: string; answer: string };

export const expansionCities = [
  {
    slug: "bauru", name: "Bauru", mainPath: "/clinica-de-recuperacao-em-bauru-sp", ownUnit: false,
    paths: { involuntary: "/internacao-involuntaria-bauru", voluntary: "/internacao-voluntaria-bauru", women: "/clinica-recuperacao-feminina-bauru", rescue: "/resgate-remocao-bauru", insurance: "/clinica-recuperacao-convenio-bauru", elderly: "/clinica-recuperacao-idosos-bauru", medication: "/dependencia-medicamentos-tarja-preta-bauru", alcohol: "/tratamento-alcoolismo-bauru", cocaine: "/tratamento-cocaina-crack-bauru" },
    region: "Bauru e região centro-oeste paulista",
    context: "Bauru é um polo do centro-oeste paulista. Famílias da cidade fazem o primeiro contato pelo plantão 24h e planejam a viagem com a equipe antes de sair.",
    access: "De Bauru, uma referência é a SP-225 até a região de Jaú e, depois, a SP-255 em direção a Araraquara. Para a unidade feminina em São Carlos, o caminho segue pela SP-310. Confira o trajeto completo no mapa.",
    localFaq: { question: "Bauru tem unidade própria da instituição?", answer: "Não. Famílias de Bauru recebem orientação 24h e são encaminhadas para as unidades da instituição, como Araraquara (masculina) e São Carlos (feminina), ou para serviços habilitados." },
  },
  {
    slug: "aracatuba", name: "Araçatuba", mainPath: "/clinica-de-recuperacao-em-aracatuba-sp", ownUnit: true,
    paths: { involuntary: "/internacao-involuntaria-aracatuba", voluntary: "/internacao-voluntaria-aracatuba", women: "/clinica-recuperacao-feminina-aracatuba", rescue: "/resgate-remocao-aracatuba", insurance: "/clinica-recuperacao-convenio-aracatuba", elderly: "/clinica-recuperacao-idosos-aracatuba", youth: "/tratamento-dependencia-jovens-aracatuba", medication: "/dependencia-medicamentos-tarja-preta-aracatuba", alcohol: "/tratamento-alcoolismo-aracatuba", cocaine: "/tratamento-cocaina-crack-aracatuba", gambling: "/tratamento-jogos-compulsivos-apostas-aracatuba", dual: "/diagnostico-duplo-saude-mental-aracatuba" },
    region: "Araçatuba e região noroeste paulista",
    context: "A instituição informa que conta com unidade física própria em Araçatuba, para homens e mulheres em alas separadas, com estrutura de acolhimento, equipe médica e psiquiátrica e plantão 24h para atender a cidade e a região noroeste paulista.",
    access: "Unidade em Araçatuba - SP | Atendimento e visitas mediante agendamento com nossa central 24h. A unidade atende homens e mulheres, em alas separadas, e recebe a cidade e o noroeste paulista.",
    localFaq: { question: "Onde fica a unidade de Araçatuba?", answer: "Unidade em Araçatuba - SP | Atendimento e visitas mediante agendamento com nossa central 24h pelo (16) 99765-4579. A unidade atende homens e mulheres, em alas separadas." },
  },
  {
    slug: "sorocaba", name: "Sorocaba", mainPath: "/clinica-de-recuperacao-em-sorocaba-sp", ownUnit: false,
    paths: { involuntary: "/internacao-involuntaria-sorocaba", voluntary: "/internacao-voluntaria-sorocaba", women: "/clinica-recuperacao-feminina-sorocaba", rescue: "/resgate-remocao-sorocaba", insurance: "/clinica-recuperacao-convenio-sorocaba", elderly: "/clinica-recuperacao-idosos-sorocaba", youth: "/tratamento-dependencia-jovens-sorocaba", medication: "/dependencia-medicamentos-tarja-preta-sorocaba", alcohol: "/tratamento-alcoolismo-sorocaba", cocaine: "/tratamento-cocaina-crack-sorocaba", gambling: "/tratamento-jogos-compulsivos-apostas-sorocaba", dual: "/diagnostico-duplo-saude-mental-sorocaba" },
    region: "Sorocaba e Região Metropolitana",
    context: "Famílias de Sorocaba e da Região Metropolitana recebem atendimento imediato 24h por telefone e WhatsApp. A equipe orienta, organiza a remoção discreta e explica as opções de convênio e particular.",
    access: "De Sorocaba, a viagem até as unidades do interior costuma usar a Castello Branco (SP-280) ou a Rodovia dos Bandeirantes (SP-348) e, depois, a Washington Luís (SP-310). A viagem é longa, por isso data, horário e paradas são combinados antes.",
    localFaq: { question: "Sorocaba tem unidade própria da instituição?", answer: "Não. Sorocaba recebe orientação 24h a distância e remoção planejada para as unidades da instituição ou para serviços habilitados." },
  },
  {
    slug: "vargem-grande-paulista", name: "Vargem Grande Paulista", mainPath: "/clinica-de-recuperacao-em-vargem-grande-paulista-sp", ownUnit: false,
    paths: { involuntary: "/internacao-involuntaria-vargem-grande-paulista", voluntary: "/internacao-voluntaria-vargem-grande-paulista", women: "/clinica-recuperacao-feminina-vargem-grande-paulista", rescue: "/resgate-remocao-vargem-grande-paulista", insurance: "/clinica-recuperacao-convenio-vargem-grande-paulista", elderly: "/clinica-recuperacao-idosos-vargem-grande-paulista", youth: "/tratamento-dependencia-jovens-vargem-grande-paulista", medication: "/dependencia-medicamentos-tarja-preta-vargem-grande-paulista", alcohol: "/tratamento-alcoolismo-vargem-grande-paulista", cocaine: "/tratamento-cocaina-crack-vargem-grande-paulista", gambling: "/tratamento-jogos-compulsivos-apostas-vargem-grande-paulista", dual: "/diagnostico-duplo-saude-mental-vargem-grande-paulista" },
    region: "Vargem Grande Paulista, Cotia, Granja Viana e Região Oeste da Grande SP",
    context: "Vargem Grande Paulista, Cotia, Granja Viana e a Região Oeste da Grande SP têm acesso rápido pela Rodovia Raposo Tavares (SP-270). Famílias da região recebem acolhimento imediato 24h por telefone e WhatsApp.",
    access: "A Raposo Tavares (SP-270) liga Vargem Grande Paulista, Cotia e Granja Viana ao Rodoanel e às rodovias para o interior. A remoção até as unidades é planejada com a equipe, sem prazo de chegada garantido.",
    localFaq: { question: "Famílias de Cotia e Granja Viana também são atendidas?", answer: "Sim. O plantão 24h orienta famílias de Vargem Grande Paulista, Cotia, Granja Viana e da Região Oeste da Grande SP." },
  },
] as const;

export type ExpansionCity = (typeof expansionCities)[number];
export type ExpansionSlug = ExpansionCity["slug"];

export const expansionLabels: Record<ExpansionServiceKey, string> = {
  involuntary: "Internação Involuntária", voluntary: "Internação Voluntária", women: "Clínica de Recuperação Feminina",
  rescue: "Remoção e Resgate 24h", insurance: "Convênio e Particular", elderly: "Idosos: Álcool e Medicamentos",
  youth: "Jovens e Adolescentes", medication: "Dependência de Tarja Preta", alcohol: "Tratamento do Alcoolismo",
  cocaine: "Cocaína e Crack", gambling: "Jogos e Apostas", dual: "Saúde Mental e Duplo Diagnóstico",
};

export function expansionCity(slug: ExpansionSlug): ExpansionCity {
  const city = expansionCities.find((item) => item.slug === slug);
  if (!city) throw new Error("Cidade indisponível");
  return city;
}

export function expansionServiceKeys(city: ExpansionCity): ExpansionServiceKey[] {
  return Object.keys(city.paths) as ExpansionServiceKey[];
}

export function expansionPath(city: ExpansionCity, key: ExpansionServiceKey): string {
  const path = (city.paths as Partial<Record<ExpansionServiceKey, string>>)[key];
  if (!path) throw new Error("Página indisponível");
  return path;
}

function unitLine(city: ExpansionCity) {
  return city.ownUnit
    ? `A unidade própria de ${city.name}, informada pela instituição, recebe homens e mulheres em alas separadas, após avaliação. Também há unidades em Araraquara (masculina), São Carlos (feminina) e Matão.`
    : `As unidades da instituição ficam em Araraquara (masculina), São Carlos (feminina), Matão e Araçatuba. O destino é definido após a avaliação.`;
}

type Template = { heading: string; intro: string; notice: string; sections: { title: string; paragraphs: string[] }[]; faqs: Faq[]; desc: string };

function template(city: ExpansionCity, key: ExpansionServiceKey): Template {
  const n = city.name;
  const sos = "Em risco à vida, convulsões ou alteração de consciência, ligue SAMU 192.";
  switch (key) {
    case "involuntary": return {
      desc: `Internação involuntária em ${n} conforme a Lei 13.840/2019: avaliação médica, unidade habilitada e apoio imediato à família 24h.`,
      heading: `Internação involuntária em ${n} conforme a Lei 13.840/2019`,
      intro: `Quando alguém de ${n} recusa ajuda e corre riscos, o plantão 24h explica à família os passos da lei, organiza a avaliação médica e orienta o encaminhamento a uma unidade de saúde habilitada.`,
      notice: `A internação involuntária acontece só em unidade de saúde habilitada, com autorização de médico registrado no CRM. ${sos}`,
      sections: [
        { title: "O que a lei exige", paragraphs: ["O pedido parte de familiar ou responsável legal e precisa de autorização médica. A medida só é indicada quando outros recursos de cuidado não são suficientes.", "O prazo máximo é de 90 dias, e o estabelecimento comunica a internação ao Ministério Público e à Defensoria Pública em até 72 horas."] },
        { title: `Apoio à família de ${n}`, paragraphs: [city.context, "Conte ao plantão os riscos observados e tratamentos anteriores. A equipe explica documentos, custos e próximos passos."] },
      ],
      faqs: [{ question: "A família pode pedir a interrupção?", answer: "Sim. A família ou o responsável legal pode pedir ao médico a interrupção do tratamento a qualquer momento." }, { question: `O plantão atende ${n} à noite?`, answer: "Sim. O plantão funciona 24h pelo (16) 99765-4579. Ele orienta e agenda, mas não substitui o SAMU 192." }],
    };
    case "voluntary": return {
      desc: `Internação voluntária e acolhimento imediato para ${n}: consentimento, rotina terapêutica e apoio à família. Plantão 24h no WhatsApp.`,
      heading: `Internação voluntária e acolhimento para ${n}`,
      intro: `Quando a pessoa de ${n} decide pedir ajuda, o plantão 24h agiliza a conversa inicial, confirma a vaga e organiza a chegada com a família.`,
      notice: "O acolhimento voluntário depende de consentimento e avaliação. Não é internação hospitalar nem garantia de vaga.",
      sections: [
        { title: "Uma decisão informada", paragraphs: ["A pessoa conhece a rotina, as regras de convivência, os custos e as visitas antes de entrar. Pode sair quando quiser, conforme a lei.", unitLine(city)] },
        { title: "Rotina de cuidado", paragraphs: ["A rotina reúne apoio psicológico, 12 Passos, laborterapia, convivência terapêutica e prevenção à recaída, entre 07h e 22h.", "A família participa com visitas agendadas e conversas com a equipe."] },
      ],
      faqs: [{ question: "Quem está em acolhimento voluntário pode sair?", answer: "Sim. O acolhimento voluntário depende do consentimento da pessoa, que pode pedir para sair a qualquer momento." }, { question: "Há vaga imediata?", answer: "A disponibilidade é confirmada pelo WhatsApp oficial (16) 99765-4579 depois da conversa inicial." }],
    };
    case "women": return {
      desc: `Tratamento feminino especializado para mulheres de ${n}: unidade só para mulheres, segurança e acompanhamento psiquiátrico. Plantão 24h.`,
      heading: `Tratamento feminino especializado para ${n}`,
      intro: city.ownUnit ? `Mulheres de ${n} contam com a unidade própria da cidade, com ala feminina separada e atendimento especializado. A unidade feminina de São Carlos também é uma opção.` : `Mulheres de ${n} são orientadas para a unidade feminina da instituição em São Carlos, um espaço só para mulheres, com segurança e acompanhamento.`,
      notice: `A unidade feminina faz acolhimento voluntário após avaliação; não é hospital. ${sos}`,
      sections: [
        { title: "Um espaço só para mulheres", paragraphs: ["A convivência entre mulheres facilita falar de maternidade, relações, violência e culpa. As regras de segurança são explicadas antes do ingresso.", "A rotina inclui apoio psicológico, 12 Passos, laborterapia e prevenção à recaída."] },
        { title: "Acompanhamento psiquiátrico", paragraphs: ["A equipe declarada pela instituição inclui médico psiquiatra e coordenação de enfermagem. Desintoxicação médica e crises seguem para unidades habilitadas.", city.access] },
      ],
      faqs: [{ question: "Onde fica a unidade feminina?", answer: city.ownUnit ? `Em ${n}, a unidade própria tem ala feminina separada. Há também a unidade feminina de São Carlos.` : "Em São Carlos. A sede de Araraquara atende homens." }, { question: "A família pode visitar?", answer: "Sim, com agendamento e conforme o plano de cuidado." }],
    };
    case "rescue": return {
      desc: "",
      heading: `Remoção especializada 24h em ${n} com equipe treinada`,
      intro: `O plantão 24h orienta famílias de ${n} e agenda a remoção com equipe especializada de remoção e veículos descaracterizados, para preservar a privacidade da pessoa e da família.`,
      notice: `A remoção é agendada após avaliação e não é atendimento de emergência. ${sos}`,
      sections: [
        { title: "Como a remoção é feita", paragraphs: ["A família relata a situação. A equipe avalia riscos, destino e documentos e confirma data, horário e forma do transporte.", "A remoção pode ser voluntária ou involuntária conforme a lei. Na involuntária, o destino é um estabelecimento de saúde habilitado, com autorização médica."] },
        { title: `Trajeto desde ${n}`, paragraphs: [city.access, unitLine(city)] },
      ],
      faqs: [{ question: "Os veículos são identificados?", answer: "Não. A remoção usa veículos descaracterizados, sem identificação chamativa, com equipe especializada." }, { question: "A remoção tem custo?", answer: "Sim, o serviço é particular. O valor depende da distância e do caso e é informado antes do agendamento." }],
    };
    case "insurance": return {
      desc: `Internação particular e orientação sobre convênio e plano de saúde para famílias de ${n}. Documentos, reembolso e avaliação. Plantão 24h.`,
      heading: `Convênio, plano de saúde e atendimento particular para ${n}`,
      intro: `Famílias de ${n} recebem orientação sobre o atendimento particular e sobre como consultar o plano de saúde para internação médica ou reembolso.`,
      notice: "O acolhimento é particular. Cobertura e reembolso dependem do contrato e da operadora; não há garantia.",
      sections: [
        { title: "O que perguntar ao plano", paragraphs: ["Pergunte sobre cobertura para internação psiquiátrica, rede credenciada e reembolso de serviço particular. Peça a resposta por escrito, com protocolo.", "Internação médica coberta pelo plano acontece na rede habilitada indicada pela operadora."] },
        { title: "Documentos e orientação", paragraphs: ["A equipe orienta sobre os documentos que a operadora costuma pedir. Laudos médicos são emitidos pelo médico responsável.", unitLine(city)] },
      ],
      faqs: [{ question: "O plano é obrigado a pagar a clínica?", answer: "Não automaticamente. Depende do contrato, da rede e da indicação médica. Só a operadora confirma." }, { question: "Quais planos posso consultar?", answer: "Qualquer operadora, como Unimed, Bradesco Saúde, SulAmérica, Amil e outras. Os nomes são exemplos, não convênios firmados." }],
    };
    case "elderly": return {
      desc: `Tratamento para idosos de ${n} com dependência de álcool e medicamentos: avaliação médica, enfermagem e participação da família. Plantão 24h.`,
      heading: `Álcool e medicamentos na terceira idade: cuidado para ${n}`,
      intro: `Em idosos de ${n}, o álcool e o excesso de remédios podem parecer sinais da idade. A avaliação cuidadosa ajuda a família a escolher o caminho certo.`,
      notice: `Confusão súbita ou queda com batida na cabeça exigem urgência. ${sos}`,
      sections: [
        { title: "Sinais de atenção", paragraphs: ["Quedas, esquecimentos, sonolência e isolamento podem ter relação com álcool ou remédios para dormir e dor, mas também com outras causas.", "Leve a lista de todos os remédios. Nunca suspenda um medicamento por conta própria."] },
        { title: "Cuidado e autonomia", paragraphs: ["A instituição declara coordenação de enfermagem 24 horas e médico psiquiatra na equipe. Necessidades hospitalares seguem para unidades habilitadas.", "A pessoa idosa participa das decisões, e a família ajuda com informações e visitas."] },
      ],
      faqs: [{ question: "Há programa para demência?", answer: "Não há programa confirmado para demência. A avaliação verifica se o acolhimento é adequado." }, { question: "Posso suspender os remédios de um idoso que bebe?", answer: "Não. Mudanças devem ser feitas pelo médico responsável." }],
    };
    case "youth": return {
      desc: `Orientação para famílias de jovens e adolescentes de ${n} com uso de álcool e drogas: escuta, avaliação e rede de cuidado. Plantão 24h.`,
      heading: `Jovens e adolescentes: orientação para famílias de ${n}`,
      intro: `Mudanças de comportamento, notas e amizades podem preocupar a família de ${n}. O plantão 24h escuta e orienta sobre avaliação e serviços adequados à idade.`,
      notice: `O acolhimento de menores de 18 anos não está confirmado nas unidades. Adolescentes são orientados para serviços habilitados, como o CAPS infantojuvenil. ${sos}`,
      sections: [
        { title: "Conversar sem acusar", paragraphs: ["Fale de fatos concretos, em um momento calmo. Ameaças e humilhação costumam afastar o jovem.", "A escola, a unidade de saúde e o CAPS infantojuvenil podem fazer parte do cuidado."] },
        { title: "Jovens adultos", paragraphs: ["Jovens a partir de 18 anos podem ser avaliados para o acolhimento voluntário nas unidades da instituição.", unitLine(city)] },
      ],
      faqs: [{ question: "A clínica recebe menores de idade?", answer: "Não há confirmação de acolhimento de menores. A família é orientada a buscar serviços habilitados para adolescentes." }, { question: "Jovens de 18 anos podem ser acolhidos?", answer: "Sim, após avaliação e com consentimento, no acolhimento voluntário." }],
    };
    case "medication": return {
      desc: `Desintoxicação de medicamentos controlados e tarja preta para ${n}: benzodiazepínicos, ansiolíticos e analgésicos, com médico. Plantão 24h.`,
      heading: `Dependência de tarja preta: redução segura para ${n}`,
      intro: `Remédios para dormir, ansiedade ou dor podem causar dependência mesmo com receita. Famílias de ${n} recebem orientação 24h para uma redução segura com médico.`,
      notice: `Parar de uma vez benzodiazepínicos ou opioides pode causar convulsões. Não interrompa sozinho. ${sos}`,
      sections: [
        { title: "Remédios que mais causam dependência", paragraphs: ["Benzodiazepínicos como clonazepam, diazepam e alprazolam, remédios para dormir e analgésicos opioides são os mais comuns.", "Aumentar a dose sem orientação e buscar várias receitas são sinais de alerta."] },
        { title: "Desintoxicação assistida", paragraphs: ["A redução é gradual e planejada por médico. Quando precisa de hospital, acontece em estabelecimento habilitado.", "Depois, o acolhimento voluntário ajuda com apoio psicológico e prevenção à recaída."] },
      ],
      faqs: [{ question: "Posso parar o clonazepam sozinho?", answer: "Não é recomendado. A retirada brusca pode causar convulsões. Faça com acompanhamento médico." }, { question: "Quem usa com receita pode ficar dependente?", answer: "Sim. O uso prolongado pode causar dependência, mesmo com receita." }],
    };
    case "alcohol": return {
      desc: `Tratamento do alcoolismo para ${n}: avaliação, acolhimento, prevenção à recaída e apoio à família. Desintoxicação com médico. Plantão 24h.`,
      heading: `Tratamento especializado do alcoolismo para ${n}`,
      intro: `Quando o álcool afeta a saúde, o trabalho e a família em ${n}, o primeiro passo pode ser uma conversa com o plantão 24h.`,
      notice: `A abstinência após uso intenso pode exigir avaliação médica. ${sos}`,
      sections: [
        { title: "Trabalhar não quer dizer estar bem", paragraphs: ["Manter o emprego não descarta prejuízos. Dificuldade de reduzir e conflitos merecem avaliação.", "Não improvise remédios para cortar o álcool em casa."] },
        { title: "Cuidado depois da desintoxicação", paragraphs: ["A desintoxicação médica acontece em estabelecimento habilitado quando necessária. O acolhimento voluntário trabalha rotina, vínculos e prevenção à recaída.", unitLine(city)] },
      ],
      faqs: [{ question: "Parar de beber de repente é perigoso?", answer: "Pode ser, após uso intenso. Procure avaliação médica antes de interromper." }, { question: "A família participa?", answer: "Sim, com visitas agendadas e conversas com a equipe." }],
    };
    case "cocaine": return {
      desc: `Tratamento para dependência de cocaína e crack em ${n}: avaliação, acolhimento, prevenção à recaída e apoio à família. Plantão 24h.`,
      heading: `Dependência de cocaína e crack: caminho de cuidado para ${n}`,
      intro: `Mudanças no sono, nos gastos e nas amizades podem preocupar a família de ${n}. O plantão 24h escuta e orienta sem julgamento.`,
      notice: `Dor no peito, convulsões ou agitação intensa são urgência. ${sos}`,
      sections: [
        { title: "Falar de fatos, não de rótulos", paragraphs: ["Conte episódios concretos e tentativas anteriores de ajuda. Profissionais avaliam o padrão de uso e a saúde.", "A fissura varia de pessoa para pessoa e não tem prazo fixo para passar."] },
        { title: "Acolhimento e prevenção à recaída", paragraphs: ["O acolhimento voluntário reúne psicologia, 12 Passos, laborterapia e plano de prevenção à recaída.", unitLine(city)] },
      ],
      faqs: [{ question: "Mudar de cidade acaba com a fissura?", answer: "Não. A mudança de ambiente pode ajudar, mas não garante a recuperação." }, { question: "Preciso de diagnóstico antes de ligar?", answer: "Não. Basta contar a situação ao plantão." }],
    };
    case "gambling": return {
      desc: `Orientação para compulsão por jogos e apostas em ${n}: dívidas, família e avaliação profissional. Plantão 24h no WhatsApp.`,
      heading: `Compulsão por jogos e apostas: orientação para ${n}`,
      intro: `Tentar recuperar o que perdeu pode aumentar as dívidas e as brigas. Famílias de ${n} recebem escuta e orientação sobre avaliação profissional.`,
      notice: "Programa específico para apostas não está confirmado. Risco de suicídio exige urgência: SAMU 192 ou CVV 188.",
      sections: [
        { title: "Quando as apostas tomam conta", paragraphs: ["Esconder gastos, pedir dinheiro e abandonar compromissos são sinais para buscar ajuda.", "Não é preciso esperar uma dívida enorme para conversar."] },
        { title: "A família também precisa de apoio", paragraphs: ["Limites financeiros podem ser combinados sem humilhação. Não envie senhas ou extratos no primeiro contato.", "A avaliação define se o acolhimento faz sentido."] },
      ],
      faqs: [{ question: "Dívida de aposta exige internação?", answer: "Não automaticamente. A avaliação considera comportamento, sofrimento e riscos." }, { question: "Preciso mandar extratos?", answer: "Não. Conte só a situação geral." }],
    };
    case "dual": return {
      desc: `Saúde mental, surto psicótico e duplo diagnóstico em ${n}: avaliação psiquiátrica, urgência e encaminhamento seguro. Plantão 24h.`,
      heading: `Saúde mental, surto psicótico e duplo diagnóstico em ${n}`,
      intro: `Quando o uso de substâncias vem junto com depressão, ansiedade ou surto psicótico, a família de ${n} precisa de avaliação psiquiátrica e de um caminho seguro.`,
      notice: `Em surto com risco, tentativa de suicídio ou agressividade, ligue SAMU 192 ou procure a urgência. As unidades não são hospital psiquiátrico.`,
      sections: [
        { title: "Segurança em primeiro lugar", paragraphs: ["Não confronte nem faça contenção por conta própria. Chame a urgência e siga as orientações.", "Conte à equipe de saúde os remédios e tratamentos em andamento."] },
        { title: "Avaliação psiquiátrica e continuidade", paragraphs: ["O psiquiatra declarado pela instituição participa da avaliação e do acompanhamento. Internação hospitalar acontece em serviços habilitados.", "Depois da crise, a família pode discutir o acolhimento voluntário e a continuidade do cuidado."] },
      ],
      faqs: [{ question: "Posso chamar a clínica em vez do SAMU?", answer: "Em risco imediato, ligue SAMU 192. O plantão orienta depois da urgência." }, { question: "Duplo diagnóstico sempre exige internação?", answer: "Não. A modalidade depende de avaliação médica e dos riscos." }],
    };
  }
}

export function expansionServicePage(city: ExpansionCity, key: ExpansionServiceKey) {
  const t = template(city, key);
  const local = getExpansionServiceGuidance(city.slug, key);
  return {
    label: expansionLabels[key], heading: t.heading, intro: t.intro, notice: t.notice,
    sections: [...t.sections, { title: `${city.name}: ${local.focus}`, paragraphs: [...local.paragraphs] }],
    faqs: [...t.faqs, local.faq, city.localFaq] as Faq[],
  };
}

export function expansionServiceText(city: ExpansionCity, key: ExpansionServiceKey) {
  if (key === "rescue") return rescueCtrMetadata(city.name);
  const label = expansionLabels[key];
  return {
    title: firstWithin(titleMax, [`${label} em ${city.name} SP | Plantão 24h`, `${label} em ${city.name} SP`, `${label} em ${city.name}`]),
    description: firstWithin(descriptionMax, [template(city, key).desc]),
  };
}

export function expansionMainText(city: ExpansionCity) {
  if (!city.ownUnit) return cityCtrMetadata(city.name);
  return {
    title: firstWithin(titleMax, [`Clínica de Recuperação em ${city.name} SP | Unidade Própria 24h`, `Clínica de Recuperação em ${city.name} SP | Unidade 24h`]),
    description: firstWithin(descriptionMax, [`Unidade física própria em ${city.name} SP, com equipe médica, psiquiátrica e plantão 24h. Acolhimento imediato no noroeste paulista. Chame no WhatsApp.`]),
  };
}

export function expansionMainFaqs(city: ExpansionCity): Faq[] {
  return [
    city.localFaq,
    { question: `O plantão atende ${city.name} 24 horas?`, answer: "Sim. O plantão de orientação funciona 24h pelo telefone e WhatsApp (16) 99765-4579." },
    { question: "A clínica faz internação involuntária?", answer: "A internação involuntária acontece em unidade de saúde habilitada, com autorização médica, conforme a Lei 13.840/2019. As unidades da instituição fazem acolhimento voluntário." },
  ];
}

export function expansionWhatsappHref(city: ExpansionCity, topic: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá, sou de ${city.name} e gostaria de orientação sobre ${topic.toLocaleLowerCase("pt-BR")}.`)}`;
}

function headFor(path: string, title: string, description: string, crumbs: { name: string; path: string }[], faqs: Faq[]) {
  const url = `${siteUrl}${path}`;
  return {
    meta: [
      { title }, { name: "description", content: description }, { name: "robots", content: "index, follow" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "pt-BR" },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path}` })) },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ] }) }],
  };
}

export function expansionMainHead(slug: ExpansionSlug) {
  const city = expansionCity(slug);
  const { title, description } = expansionMainText(city);
  return headFor(city.mainPath, title, description, [{ name: "Início", path: "/" }, { name: "Cidades", path: "/cidades" }, { name: city.name, path: city.mainPath }], expansionMainFaqs(city));
}

export function expansionServiceHead(slug: ExpansionSlug, key: ExpansionServiceKey) {
  const city = expansionCity(slug);
  const path = expansionPath(city, key);
  const { title, description } = expansionServiceText(city, key);
  const page = expansionServicePage(city, key);
  return headFor(path, title, description, [{ name: "Início", path: "/" }, { name: "Cidades", path: "/cidades" }, { name: city.name, path: city.mainPath }, { name: page.label, path }], page.faqs);
}
