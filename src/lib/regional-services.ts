import { siteUrl, whatsappNumber } from "./site";
import { regionalCityAccess } from "./regional-city-access";
import { descriptionMax, firstWithin, rescueCtrMetadata, titleMax } from "./search-ctr-metadata";
import { regionalServiceGuidance } from "./city-service-guidance";

/**
 * Involuntary, rescue and women's pages for priority regional cities.
 * Boundaries: involuntary hospitalization happens only in habilitated medical units
 * (Lei 13.840/2019); the female unit is in São Carlos; rescue never promises an
 * ambulance or ICU, because transport may be a therapeutic support vehicle.
 */
export type RegionalServiceKey = "involuntary" | "rescue" | "women";
type Faq = { question: string; answer: string };

export const regionalServiceScope = {
  femaleUnitCity: "São Carlos", maleUnitCity: "Araraquara", orientationHours: 24,
  ownInvoluntaryHospitalization: false, ownMedicalDetox: false, promisesAmbulance: false,
} as const;

export const regionalServiceCities = [
  {
    slug: "ibate", name: "Ibaté", accessKey: "ibate-sp", parentPath: "/clinica-de-recuperacao-em-ibate-sp",
    paths: { involuntary: "/internacao-involuntaria-ibate", rescue: "/resgate-remocao-ibate", women: "/clinica-recuperacao-feminina-ibate" },
    context: "Ibaté fica entre São Carlos e Araraquara, no corredor da Washington Luís (SP-310). Essa posição coloca a cidade perto das duas unidades da instituição: a masculina em Araraquara e a feminina em São Carlos.",
    saoCarlosAccess: "Ibaté faz divisa com São Carlos e se liga à cidade pela SP-310. Confirme com a equipe o local de recepção da unidade feminina antes de sair de casa.",
    faqs: {
      involuntary: { question: "A família de Ibaté precisa ir até Araraquara para pedir orientação?", answer: "Não. O primeiro contato pode ser por telefone ou WhatsApp. A equipe explica documentos, avaliação médica e serviços habilitados antes de qualquer deslocamento." },
      rescue: { question: "A remoção pode sair de qualquer bairro de Ibaté?", answer: "A equipe avalia a origem, as condições da pessoa e a segurança antes de confirmar data, horário e forma do transporte. Não há saída automática nem prazo garantido." },
      women: { question: "Mulheres de Ibaté são acolhidas na sede de Araraquara?", answer: "Não. A unidade de Araraquara é masculina. Mulheres são orientadas para a unidade feminina em São Carlos, cidade vizinha a Ibaté." },
    },
  },
  {
    slug: "ibitinga", name: "Ibitinga", accessKey: "ibitinga-sp", parentPath: "/clinica-de-recuperacao-em-ibitinga-sp",
    paths: { involuntary: "/internacao-involuntaria-ibitinga", rescue: "/resgate-remocao-ibitinga", women: "/clinica-recuperacao-feminina-ibitinga" },
    context: "Ibitinga, conhecida pelo polo do bordado, se liga a Araraquara pela Rodovia Deputado Victor Maida (SP-331), com conexão à SP-310. A distância pede planejamento da viagem, das visitas e da comunicação com a família.",
    saoCarlosAccess: "De Ibitinga, o caminho até São Carlos costuma passar por Araraquara e seguir pela SP-310. Confira o trajeto no mapa e combine o horário de chegada com a equipe.",
    faqs: {
      involuntary: { question: "Quem pode pedir a internação involuntária de um morador de Ibitinga?", answer: "Pela Lei 13.840/2019, o pedido parte de familiar ou responsável legal. Na falta deles, pode partir de servidor da saúde, da assistência social ou do Sisnad, exceto da segurança pública. Sempre depende de autorização de médico registrado no CRM." },
      rescue: { question: "A viagem desde Ibitinga torna a remoção mais difícil?", answer: "A distância entra no planejamento: horário, acompanhantes e paradas são combinados antes. A equipe confirma a viabilidade conforme o caso, sem prometer tempo de chegada." },
      women: { question: "Familiares de Ibitinga podem visitar a unidade feminina?", answer: "Sim, com agendamento e conforme o plano de cuidado. Como a viagem é mais longa, combine dia e horário com antecedência." },
    },
  },
  {
    slug: "taquaritinga", name: "Taquaritinga", accessKey: "taquaritinga-sp", parentPath: "/clinica-de-recuperacao-em-taquaritinga-sp",
    paths: { involuntary: "/internacao-involuntaria-taquaritinga", rescue: "/resgate-remocao-taquaritinga", women: "/clinica-recuperacao-feminina-taquaritinga" },
    context: "Taquaritinga fica no eixo da SP-333, com ligação à Washington Luís (SP-310) em direção a Araraquara. Para a família, isso significa organizar a saída com antecedência e manter um ponto de contato com a equipe.",
    saoCarlosAccess: "De Taquaritinga, o acesso a São Carlos passa pela SP-333 e pela SP-310, atravessando a região de Araraquara. Confirme o percurso completo antes de viajar.",
    faqs: {
      involuntary: { question: "A internação involuntária tem prazo máximo?", answer: "Sim. A lei prevê o tempo necessário à desintoxicação, com prazo máximo de 90 dias e término definido pelo médico responsável. A família de Taquaritinga pode pedir a interrupção ao médico a qualquer momento." },
      rescue: { question: "É preciso avisar a pessoa antes da remoção em Taquaritinga?", answer: "A forma de abordagem é combinada com a equipe, priorizando diálogo e segurança. A família não deve tentar contenção por conta própria." },
      women: { question: "Uma mulher de Taquaritinga pode levar os filhos pequenos?", answer: "Não há confirmação de acolhimento de crianças com a mãe. Converse com a equipe sobre a rede de apoio da família antes do ingresso." },
    },
  },
  {
    slug: "jaboticabal", name: "Jaboticabal", accessKey: "jaboticabal-sp", parentPath: "/clinica-de-recuperacao-em-jaboticabal-sp",
    paths: { involuntary: "/internacao-involuntaria-jaboticabal", rescue: "/resgate-remocao-jaboticabal", women: "/clinica-recuperacao-feminina-jaboticabal" },
    context: "Jaboticabal tem a Brigadeiro Faria Lima (SP-326) como ligação principal com a Washington Luís (SP-310) e Araraquara. Famílias da cidade costumam combinar a primeira conversa por telefone antes de planejar a viagem.",
    saoCarlosAccess: "De Jaboticabal, siga pela SP-326 até a SP-310 e continue em direção a São Carlos. Confirme o trajeto e o local de recepção com a equipe.",
    faqs: {
      involuntary: { question: "A internação involuntária precisa ser comunicada a algum órgão?", answer: "Sim. A lei exige comunicar internações e altas ao Ministério Público, à Defensoria Pública e a outros órgãos de fiscalização em até 72 horas. Essa obrigação é do estabelecimento que interna, não da família de Jaboticabal." },
      rescue: { question: "Posso agendar uma remoção em Jaboticabal durante a madrugada?", answer: "O plantão atende 24h para orientar e agendar. O horário da saída é definido com a equipe conforme a segurança e o destino confirmado." },
      women: { question: "A unidade feminina recebe mulheres de Jaboticabal com dependência de álcool?", answer: "Pode receber após avaliação de compatibilidade. Abstinência intensa ou sinais de risco exigem avaliação médica antes do acolhimento." },
    },
  },
  {
    slug: "itapolis", name: "Itápolis", accessKey: "itapolis-sp", parentPath: "/clinica-de-recuperacao-em-itapolis-sp",
    paths: { involuntary: "/internacao-involuntaria-itapolis", rescue: "/resgate-remocao-itapolis", women: "/clinica-recuperacao-feminina-itapolis" },
    context: "Itápolis tem a SP-317 como saída regional, conectada à SP-333 e à Washington Luís (SP-310) até Araraquara. Famílias da cidade e da microrregião podem tirar dúvidas pelo plantão antes de qualquer viagem.",
    saoCarlosAccess: "De Itápolis, o caminho até São Carlos combina a SP-317, a SP-333 e a SP-310. Confira o percurso completo no mapa e o horário combinado com a equipe.",
    faqs: {
      involuntary: { question: "Preciso de laudo de um médico de Itápolis para começar?", answer: "Não necessariamente. A internação involuntária é autorizada por médico registrado no CRM do estado onde fica o estabelecimento que vai internar. Documentos que a família já tem podem ajudar na avaliação." },
      rescue: { question: "A remoção desde Itápolis sempre vai para Araraquara?", answer: "Não. O destino depende do encaminhamento: acolhimento voluntário na sede de Araraquara, unidade feminina em São Carlos ou estabelecimento médico habilitado indicado." },
      women: { question: "Existe unidade feminina em Itápolis?", answer: "Não. A unidade feminina fica em São Carlos. Famílias de Itápolis recebem orientação a distância e combinam a viagem com a equipe." },
    },
  },
  {
    slug: "descalvado", name: "Descalvado", accessKey: "descalvado-sp", parentPath: "/clinica-de-recuperacao-em-descalvado-sp",
    paths: { involuntary: "/internacao-involuntaria-descalvado", rescue: "/resgate-remocao-descalvado", women: "/clinica-recuperacao-feminina-descalvado" },
    context: "Descalvado fica no eixo da SP-215, que leva a São Carlos e se conecta à Washington Luís (SP-310) até Araraquara. Para muitas famílias da cidade, São Carlos está no meio do caminho.",
    saoCarlosAccess: "A SP-215 liga Descalvado diretamente a São Carlos, o que facilita visitas à unidade feminina. Confirme com a equipe o local e o horário de recepção.",
    faqs: {
      involuntary: { question: "A família de Descalvado pode acompanhar a avaliação médica?", answer: "A família pode relatar o histórico, levar informações e pedir esclarecimentos. A presença durante a avaliação segue as regras do serviço que atende." },
      rescue: { question: "Descalvado fica mais perto de São Carlos ou de Araraquara?", answer: "Pelo eixo da SP-215, São Carlos fica antes de Araraquara. O destino da remoção depende do encaminhamento confirmado pela equipe." },
      women: { question: "Por que a unidade feminina é prática para Descalvado?", answer: "A SP-215 liga as duas cidades, o que ajuda a organizar visitas e a participação da família. A proximidade não garante vaga, que é confirmada pelo WhatsApp." },
    },
  },
  {
    slug: "porto-ferreira", name: "Porto Ferreira", accessKey: "porto-ferreira-sp", parentPath: "/clinica-de-recuperacao-em-porto-ferreira-sp",
    paths: { involuntary: "/internacao-involuntaria-porto-ferreira", rescue: "/resgate-remocao-porto-ferreira", women: "/clinica-recuperacao-feminina-porto-ferreira" },
    context: "Porto Ferreira, conhecida pela cerâmica, usa o eixo da SP-215 e a conexão com a Washington Luís (SP-310) como referência até São Carlos e Araraquara. A equipe ajuda a família a planejar cada etapa a distância.",
    saoCarlosAccess: "De Porto Ferreira, o eixo da SP-215 leva a São Carlos passando pela região de Descalvado. Confira o trajeto completo e o horário de recepção antes de sair.",
    faqs: {
      involuntary: { question: "A internação involuntária é a primeira opção para Porto Ferreira?", answer: "Não. A legislação a reserva para quando outros recursos de cuidado se mostram insuficientes, sempre com avaliação médica. A família pode primeiro conhecer as alternativas no plantão." },
      rescue: { question: "Quanto custa a remoção desde Porto Ferreira?", answer: "O valor depende da distância, da equipe necessária e das condições do caso, e é informado antes do agendamento. Não há cobertura de plano garantida." },
      women: { question: "Uma mulher de Porto Ferreira em crise pode ir direto à unidade feminina?", answer: "Não. Em crise com risco à vida, ligue SAMU 192 ou procure a urgência. A unidade feminina faz acolhimento voluntário após avaliação, não atendimento de emergência." },
    },
  },
] as const;

export type RegionalServiceCity = (typeof regionalServiceCities)[number];
export type RegionalServiceSlug = RegionalServiceCity["slug"];

export const regionalServiceLabels: Record<RegionalServiceKey, string> = {
  involuntary: "Internação Involuntária",
  rescue: "Remoção e Resgate 24h",
  women: "Clínica de Recuperação Feminina",
};

export function regionalServiceCity(slug: RegionalServiceSlug): RegionalServiceCity {
  const city = regionalServiceCities.find((item) => item.slug === slug);
  if (!city) throw new Error("Cidade indisponível");
  return city;
}

export function regionalServiceText(city: RegionalServiceCity, key: RegionalServiceKey) {
  const name = city.name;
  if (key === "rescue") return rescueCtrMetadata(name);
  if (key === "involuntary") return {
    title: firstWithin(titleMax, [
      `Internação Involuntária em ${name} SP | Lei 13.840 e Plantão 24h`,
      `Internação Involuntária em ${name} SP | Orientação 24h`,
      `Internação Involuntária em ${name} SP`,
    ]),
    description: firstWithin(descriptionMax, [
      `Internação involuntária em ${name} conforme a Lei 13.840/2019: avaliação médica, encaminhamento a unidade habilitada e apoio imediato à família 24h.`,
      `Internação involuntária em ${name} conforme a Lei 13.840/2019, com avaliação médica e apoio à família 24h.`,
    ]),
  };
  return {
    title: firstWithin(titleMax, [
      `Clínica de Recuperação Feminina para ${name} SP | Unidade São Carlos`,
      `Clínica Feminina para ${name} SP | Unidade em São Carlos`,
      `Clínica Feminina para ${name} SP`,
    ]),
    description: firstWithin(descriptionMax, [
      `Unidade exclusiva para mulheres em São Carlos para famílias de ${name}: acolhimento voluntário, segurança e acompanhamento psiquiátrico. Plantão 24h.`,
      `Unidade feminina em São Carlos para mulheres de ${name}: acolhimento voluntário e acompanhamento psiquiátrico. Plantão 24h.`,
    ]),
  };
}

type Section = { title: string; paragraphs: string[] };
export type RegionalServicePage = {
  label: string; heading: string; intro: string; notice: string;
  sections: Section[]; faqs: Faq[]; accessTitle: string; access: string;
};

export function regionalServicePage(city: RegionalServiceCity, key: RegionalServiceKey): RegionalServicePage {
  const name = city.name;
  const route = regionalCityAccess[city.accessKey]?.route ?? "";
  const localFaq = city.faqs[key];
  const guidance = regionalServiceGuidance[city.slug][key];
  if (!guidance) throw new Error(`Orientação local indisponível para ${city.slug}/${key}`);
  const guidanceSection = { title: `${name}: ${guidance.focus}`, paragraphs: [...guidance.paragraphs] };
  if (key === "involuntary") return {
    label: regionalServiceLabels.involuntary,
    heading: `Internação involuntária para famílias de ${name}: o que diz a lei`,
    intro: `Quando alguém de ${name} recusa ajuda e corre riscos, a família precisa de informação clara e rápida. O plantão 24h explica os passos da Lei 13.840/2019, organiza a avaliação médica e orienta o encaminhamento para uma unidade de saúde habilitada.`,
    notice: "A internação involuntária acontece somente em unidade de saúde habilitada, após avaliação e autorização médica. A sede da Central faz acolhimento voluntário. Em risco imediato, ligue SAMU 192.",
    sections: [
      { title: "O que a Lei 13.840/2019 exige", paragraphs: [
        "A internação involuntária depende de pedido de familiar ou responsável legal e de autorização de médico registrado no CRM. Ela só é indicada quando outros recursos de cuidado se mostram insuficientes.",
        "O tempo é limitado ao necessário para a desintoxicação, com no máximo 90 dias, e o estabelecimento deve comunicar internação e alta ao Ministério Público e à Defensoria Pública em até 72 horas.",
      ] },
      { title: `Apoio imediato à família de ${name}`, paragraphs: [
        city.context,
        "No primeiro contato, conte o que está acontecendo, os riscos observados e tratamentos anteriores. A equipe explica documentos, custos e próximos passos sem pedir decisões apressadas.",
      ] },
      { title: "Avaliação médica e encaminhamento seguro", paragraphs: [
        "A equipe declarada pela instituição inclui médico psiquiatra e coordenação de enfermagem, que apoiam a avaliação e o acompanhamento. A internação em si acontece no estabelecimento habilitado indicado, que responde pelas condutas.",
        "Depois da fase médica, a família pode discutir a continuidade do cuidado, como o acolhimento voluntário em Araraquara ou na unidade feminina de São Carlos, sempre com consentimento.",
      ] },
      guidanceSection,
    ],
    faqs: [
      { question: "A Central interna pessoas contra a vontade na própria sede?", answer: "Não. A sede faz acolhimento voluntário. A internação involuntária acontece em unidade de saúde habilitada, com autorização médica e as comunicações exigidas por lei." },
      { question: `O plantão atende famílias de ${name} à noite e nos fins de semana?`, answer: "Sim. O plantão de orientação funciona 24h pelo telefone e WhatsApp (16) 99765-4579. Ele orienta e agenda, mas não substitui o SAMU 192 em emergências." },
      localFaq,
    ],
    accessTitle: `Acesso desde ${name}`,
    access: route,
  };
  if (key === "rescue") return {
    label: regionalServiceLabels.rescue,
    heading: `Remoção e resgate 24h em ${name} com equipe especializada`,
    intro: `O plantão 24h orienta famílias de ${name} e agenda a remoção com equipe especializada. O transporte é feito em veículo adequado e discreto, com cuidado para preservar a privacidade da pessoa e da família.`,
    notice: "A remoção é agendada após avaliação e não é atendimento de emergência. Em risco à vida, convulsões ou alteração de consciência, ligue SAMU 192.",
    sections: [
      { title: "Como a remoção é organizada", paragraphs: [
        "A família relata a situação ao plantão. A equipe avalia riscos, destino, documentos e o melhor horário, e só então confirma a data e a forma do transporte.",
        "A remoção pode ser voluntária ou involuntária, conforme a lei. Na involuntária, o destino é um estabelecimento de saúde habilitado e é preciso autorização médica.",
      ] },
      { title: `Discrição para a família de ${name}`, paragraphs: [
        city.context,
        "A abordagem é planejada para reduzir exposição perante vizinhos e parentes. A equipe orienta a família sobre o que dizer e o que levar, sem contenção improvisada.",
      ] },
      { title: "Destino e continuidade", paragraphs: [
        "Homens podem seguir para a sede de Araraquara e mulheres para a unidade feminina de São Carlos, quando o acolhimento voluntário é indicado. Necessidades médicas seguem para unidades habilitadas.",
        "Valores, horário e veículo são confirmados antes. Não há prazo de chegada garantido nem cobertura automática de plano de saúde.",
      ] },
      guidanceSection,
    ],
    faqs: [
      { question: "A remoção usa ambulância de UTI?", answer: "Não se promete ambulância de UTI. O transporte é feito em veículo adequado ao caso, com equipe especializada. Situações de risco à vida exigem SAMU 192." },
      { question: `A remoção em ${name} tem custo?`, answer: "Sim, o serviço é particular. O valor depende da distância, da equipe e das condições do caso e é informado antes do agendamento." },
      localFaq,
    ],
    accessTitle: `Trajeto desde ${name}`,
    access: route,
  };
  return {
    label: regionalServiceLabels.women,
    heading: `Unidade exclusiva para mulheres, com acesso desde ${name}`,
    intro: `Mulheres de ${name} são orientadas para a unidade feminina da instituição em São Carlos, um espaço só para mulheres. O plantão 24h explica a rotina, as visitas e as condições de acolhimento antes de qualquer decisão.`,
    notice: "A unidade feminina faz acolhimento voluntário após avaliação. Não é hospital nem serviço de emergência. Em risco à vida, ligue SAMU 192.",
    sections: [
      { title: "Um espaço seguro só para mulheres", paragraphs: [
        "A convivência apenas entre mulheres ajuda a falar de temas como maternidade, violência, relações e culpa com mais tranquilidade. As regras de convivência e de segurança são explicadas antes do ingresso.",
        "A rotina reúne apoio psicológico, 12 Passos, laborterapia, convivência terapêutica e prevenção à recaída, adaptada às necessidades de cada mulher.",
      ] },
      { title: "Acompanhamento psiquiátrico e cuidado integrado", paragraphs: [
        "A equipe declarada pela instituição inclui médico psiquiatra e coordenação de enfermagem, que acompanham a avaliação e o cuidado conforme indicação. Desintoxicação médica e crises agudas seguem para unidades habilitadas.",
        "A família pode participar com visitas agendadas e conversas com a equipe, sem assumir sozinha as decisões.",
      ] },
      { title: `Como chegar desde ${name}`, paragraphs: [city.saoCarlosAccess, city.context] },
      guidanceSection,
    ],
    faqs: [
      { question: "A unidade feminina fica em Araraquara?", answer: "Não. A unidade feminina fica em São Carlos. A sede de Araraquara atende homens." },
      { question: `Como saber se há vaga para uma mulher de ${name}?`, answer: "A disponibilidade é confirmada pelo WhatsApp oficial (16) 99765-4579, depois de uma conversa inicial. Não há reserva automática." },
      localFaq,
    ],
    accessTitle: "Unidade feminina em São Carlos",
    access: city.saoCarlosAccess,
  };
}

export function regionalServiceWhatsappHref(city: RegionalServiceCity, key: RegionalServiceKey) {
  const text = `Olá, sou de ${city.name} e gostaria de orientação sobre ${regionalServiceLabels[key].toLocaleLowerCase("pt-BR")}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function regionalServiceHead(slug: RegionalServiceSlug, key: RegionalServiceKey) {
  const city = regionalServiceCity(slug);
  const page = regionalServicePage(city, key);
  const { title, description } = regionalServiceText(city, key);
  const url = `${siteUrl}${city.paths[key]}`;
  return {
    meta: [
      { title }, { name: "description", content: description }, { name: "robots", content: "index, follow" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@graph": [
        { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "pt-BR" },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Cidades", item: `${siteUrl}/cidades` },
          { "@type": "ListItem", position: 3, name: city.name, item: `${siteUrl}${city.parentPath}` },
          { "@type": "ListItem", position: 4, name: page.label, item: url },
        ] },
        { "@type": "FAQPage", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      ],
    }) }],
  };
}

/** Links for the "Serviços Especializados nesta Cidade" section; Araraquara-only pages are labelled as such. */
export function cityServiceLinks(slug: RegionalServiceSlug | "araraquara") {
  if (slug === "araraquara") return [
    { to: "/internacao-involuntaria-araraquara", label: "Internação Involuntária em Araraquara" },
    { to: "/internacao-voluntaria-araraquara", label: "Acolhimento Voluntário em Araraquara" },
    { to: "/clinica-recuperacao-feminina-araraquara", label: "Clínica Feminina para Araraquara" },
    { to: "/clinica-recuperacao-idosos-araraquara", label: "Idosos: Álcool e Medicamentos" },
    { to: "/dependencia-medicamentos-tarja-preta-araraquara", label: "Dependência de Tarja Preta" },
    { to: "/resgate-remocao-araraquara", label: "Remoção e Resgate 24h em Araraquara" },
  ] as const;
  const city = regionalServiceCity(slug);
  return [
    { to: city.paths.involuntary, label: `Internação Involuntária em ${city.name}` },
    { to: "/internacao-voluntaria-araraquara", label: "Acolhimento Voluntário (sede em Araraquara)" },
    { to: city.paths.women, label: `Clínica Feminina para ${city.name}` },
    { to: "/clinica-recuperacao-idosos-araraquara", label: "Idosos: Álcool e Medicamentos (Araraquara)" },
    { to: "/dependencia-medicamentos-tarja-preta-araraquara", label: "Dependência de Tarja Preta (Araraquara)" },
    { to: city.paths.rescue, label: `Remoção e Resgate 24h em ${city.name}` },
  ] as const;
}

/** Cities linked from the blog's "Atendimento Imediato na Sua Região" block (Bauru reactivated 01/12/2026). */
export const blogRegionalLinks = [
  { to: "/clinica-de-recuperacao-em-araraquara", label: "Araraquara" },
  { to: "/clinica-de-recuperacao-em-sao-carlos-sp", label: "São Carlos" },
  { to: "/clinica-de-recuperacao-em-matao-sp", label: "Matão" },
  { to: "/clinica-de-recuperacao-em-ribeirao-preto-sp", label: "Ribeirão Preto" },
  { to: "/clinica-de-recuperacao-em-ibate-sp", label: "Ibaté" },
  { to: "/clinica-de-recuperacao-em-americo-brasiliense-sp", label: "Américo Brasiliense" },
  { to: "/clinica-de-recuperacao-em-bauru-sp", label: "Bauru" },
] as const;
