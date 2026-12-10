/**
 * Search-intent titles, descriptions and WhatsApp context for official URLs with
 * impressions but few clicks. Home, Araraquara and São Carlos keep their current
 * metadata because they already earn consistent clicks.
 * Copy rules: complete sentences, no cure promises, no ambulance/ICU promises,
 * female unit in São Carlos, medication tapering always under medical supervision.
 */
export const intentRobots = "index, follow, max-snippet:-1";
export const intentTitleMax = 60;
export const intentDescriptionMin = 120;
export const intentDescriptionMax = 155;

export type SearchIntent = {
  title: string;
  description: string;
  /** Short context sent in the WhatsApp message, e.g. "internação voluntária em Rio Claro". */
  topic: string;
  /** Parent city page for internal linking, when the URL belongs to a city. */
  parentPath?: IntentParentPath;
};

export type IntentParentPath =
  | "/clinica-de-recuperacao-em-araraquara"
  | "/clinica-de-recuperacao-em-rio-claro-sp"
  | "/clinica-de-recuperacao-em-ribeirao-preto-sp";

export const intentParentLabels: Record<IntentParentPath, string> = {
  "/clinica-de-recuperacao-em-araraquara": "Araraquara",
  "/clinica-de-recuperacao-em-rio-claro-sp": "Rio Claro",
  "/clinica-de-recuperacao-em-ribeirao-preto-sp": "Ribeirão Preto",
};

const rc = "/clinica-de-recuperacao-em-rio-claro-sp" as const;
const rp = "/clinica-de-recuperacao-em-ribeirao-preto-sp" as const;

export const searchIntentPages: Record<string, SearchIntent> = {
  "/clinica-de-recuperacao-em-rincao-sp": {
    title: "Clínica de Recuperação em Rincão SP | Orientação 24h",
    description: "Famílias de Rincão recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Rincão",
  },
  "/clinica-de-recuperacao-em-santa-lucia-sp": {
    title: "Clínica de Recuperação em Santa Lúcia SP | Orientação 24h",
    description: "Famílias de Santa Lúcia recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Santa Lúcia",
  },
  "/clinica-de-recuperacao-em-boa-esperanca-do-sul-sp": {
    title: "Clínica de Recuperação em Boa Esperança do Sul | Apoio 24h",
    description: "Famílias de Boa Esperança do Sul têm orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Boa Esperança do Sul",
  },
  "/clinica-de-recuperacao-em-sertaozinho-sp": {
    title: "Clínica de Recuperação em Sertãozinho SP | Orientação 24h",
    description: "Famílias de Sertãozinho recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Sertãozinho",
  },
  "/clinica-de-recuperacao-em-bebedouro-sp": {
    title: "Clínica de Recuperação em Bebedouro SP | Orientação 24h",
    description: "Famílias de Bebedouro recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Bebedouro",
  },
  "/clinica-de-recuperacao-em-catanduva-sp": {
    title: "Clínica de Recuperação em Catanduva SP | Orientação 24h",
    description: "Famílias de Catanduva recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Catanduva",
  },
  "/clinica-de-recuperacao-em-cravinhos-sp": {
    title: "Clínica de Recuperação em Cravinhos SP | Orientação 24h",
    description: "Famílias de Cravinhos recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Cravinhos",
  },
  "/clinica-de-recuperacao-em-jardinopolis-sp": {
    title: "Clínica de Recuperação em Jardinópolis SP | Orientação 24h",
    description: "Famílias de Jardinópolis recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Jardinópolis",
  },
  "/clinica-de-recuperacao-em-brodowski-sp": {
    title: "Clínica de Recuperação em Brodowski SP | Orientação 24h",
    description: "Famílias de Brodowski recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Brodowski",
  },
  "/clinica-de-recuperacao-em-batatais-sp": {
    title: "Clínica de Recuperação em Batatais SP | Orientação 24h",
    description: "Famílias de Batatais recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Batatais",
  },
  "/clinica-de-recuperacao-em-barretos-sp": {
    title: "Clínica de Recuperação em Barretos SP | Orientação 24h",
    description: "Famílias de Barretos recebem orientação regional 24h, sigilo e escuta sem julgamento, com clareza sobre SUS, CAPS e acolhimento. Fale no WhatsApp.",
    topic: "orientação regional em Barretos",
  },
  "/contato": {
    title: "Contato 24h pelo WhatsApp | Central de Acolhimento",
    description: "Fale com a Central pelo WhatsApp ou pelo telefone (16) 99765-4579. Escuta sem julgamento, sigilo e orientação 24h para a família dar o próximo passo.",
    topic: "página de contato",
  },
  "/cidades": {
    title: "Cidades Atendidas no Interior de SP | Orientação 24h",
    description: "Veja as cidades do Interior de SP com orientação da Central, as unidades próprias e o contato direto. Sigilo, escuta sem julgamento e apoio 24h à família.",
    topic: "página de cidades atendidas",
  },
  "/blog": {
    title: "Blog sobre Dependência Química e Família | Central",
    description: "Artigos claros sobre dependência química, alcoolismo, apostas e apoio à família, com fontes oficiais e orientação sem julgamento em cada etapa do cuidado.",
    topic: "Blog",
  },
  "/termos-de-acolhimento": {
    title: "Termos de Acolhimento: Direitos e Limites | Central",
    description: "Entenda direitos, limites e responsabilidades antes do acolhimento: avaliação profissional, sigilo, acolhimento voluntário e o papel da rede SUS e do CAPS.",
    topic: "termos de acolhimento",
  },
  "/internacao-voluntaria-araraquara": {
    title: "Internação Voluntária em Araraquara | Acolhimento Sigiloso",
    description: "Quer parar e não sabe por onde começar? Acolhimento voluntário em Araraquara com suporte psicológico, 12 Passos e plano individual. Converse com sigilo.",
    topic: "internação voluntária em Araraquara",
    parentPath: "/clinica-de-recuperacao-em-araraquara",
  },
  "/tratamento-jogos-compulsivos-apostas": {
    title: "Vício em Apostas e Jogos Online | Orientação Sigilosa 24h",
    description: "Dívidas e segredos por causa de apostas ou bets? Receba orientação sigilosa e sem julgamento para a pessoa e a família reorganizarem a rotina com apoio.",
    topic: "vício em apostas e jogos online",
  },
  "/dependencia-medicamentos-tarja-preta-ribeirao-preto": {
    title: "Dependência de Tarja Preta em Ribeirão Preto | Orientação",
    description: "Uso abusivo de calmantes ou remédios para dormir em Ribeirão Preto? Orientação sigilosa à família; a redução da dose exige sempre avaliação médica.",
    topic: "dependência de medicamentos tarja preta em Ribeirão Preto",
    parentPath: rp,
  },
  "/tratamento-dependencia-jovens-ribeirao-preto": {
    title: "Jovem Usando Drogas em Ribeirão Preto? Apoio à Família",
    description: "Percebeu mudanças no seu filho em Ribeirão Preto? Orientação sigilosa e sem julgamento para a família agir cedo, com apoio da rede pública e do CAPS.",
    topic: "dependência química em jovens em Ribeirão Preto",
    parentPath: rp,
  },
  "/clinica-recuperacao-feminina-ribeirao-preto": {
    title: "Clínica Feminina para Ribeirão Preto | Unidade São Carlos",
    description: "Mulheres de Ribeirão Preto podem conhecer a unidade feminina em São Carlos, com privacidade, escuta sem julgamento e orientação 24h para a família.",
    topic: "acolhimento feminino para Ribeirão Preto",
    parentPath: rp,
  },
  "/clinica-de-recuperacao-em-americo-brasiliense-sp": {
    title: "Clínica de Recuperação em Américo Brasiliense | Apoio 24h",
    description: "Vizinha da sede em Araraquara, Américo Brasiliense conta com orientação 24h, sigilo e escuta sem julgamento para a família. Converse pelo WhatsApp.",
    topic: "clínica de recuperação em Américo Brasiliense",
  },
  "/clinica-de-recuperacao-em-matao-sp": {
    title: "Clínica de Recuperação em Matão SP | Unidade Própria 24h",
    description: "Unidade própria em Matão com acolhimento humanizado, sigilo e orientação 24h à família. Converse sem julgamento pelo WhatsApp e entenda o próximo passo.",
    topic: "clínica de recuperação em Matão",
  },
  "/clinica-de-recuperacao-em-ibate-sp": {
    title: "Clínica de Recuperação em Ibaté SP | Orientação 24h",
    description: "Famílias de Ibaté contam com orientação 24h, sigilo e escuta sem julgamento, perto das unidades de São Carlos e Araraquara. Fale agora pelo WhatsApp.",
    topic: "clínica de recuperação em Ibaté",
  },
  [rc]: {
    title: "Clínica de Recuperação em Rio Claro SP | Orientação 24h",
    description: "Precisa de ajuda em Rio Claro? Orientação 24h, sigilo e escuta sem julgamento sobre dependência química e álcool, com caminhos claros. Chame no WhatsApp.",
    topic: "clínica de recuperação em Rio Claro",
  },
  "/internacao-voluntaria-rio-claro": {
    title: "Internação Voluntária para Rio Claro | Acolhimento Sigiloso",
    description: "Decidiu buscar ajuda em Rio Claro? Acolhimento voluntário com suporte psicológico, 12 Passos e plano individual. Converse com sigilo e sem pressão.",
    topic: "internação voluntária para Rio Claro",
    parentPath: rc,
  },
  "/internacao-involuntaria-rio-claro": {
    title: "Internação Involuntária em Rio Claro | Orientação Legal 24h",
    description: "Família em Rio Claro diante de risco? Orientação 24h sobre internação involuntária pela Lei 13.840/2019, com avaliação médica e unidade habilitada.",
    topic: "internação involuntária em Rio Claro",
    parentPath: rc,
  },
  "/resgate-remocao-rio-claro": {
    title: "Remoção e Resgate 24h em Rio Claro | Equipe Especializada",
    description: "Orientação e agendamento de remoção segura 24h em Rio Claro, com equipe especializada e veículo descaracterizado, sempre conforme a lei e com sigilo.",
    topic: "remoção e resgate em Rio Claro",
    parentPath: rc,
  },
  "/tratamento-alcoolismo-rio-claro": {
    title: "Tratamento para Alcoolismo em Rio Claro | Orientação 24h",
    description: "O álcool está tomando conta da rotina em Rio Claro? Orientação sigilosa sobre abstinência, acolhimento voluntário e avaliação médica quando necessária.",
    topic: "tratamento para alcoolismo em Rio Claro",
    parentPath: rc,
  },
  "/tratamento-cocaina-crack-rio-claro": {
    title: "Tratamento para Crack e Cocaína em Rio Claro | Apoio 24h",
    description: "Fissura, sumiços e dívidas por crack ou cocaína em Rio Claro? Escuta sem julgamento, apoio psicossocial e orientação 24h sobre os próximos passos.",
    topic: "tratamento para crack e cocaína em Rio Claro",
    parentPath: rc,
  },
  "/clinica-recuperacao-feminina-rio-claro": {
    title: "Clínica de Recuperação Feminina para Rio Claro | Sigilo",
    description: "Mulheres de Rio Claro encontram orientação sigilosa e a unidade feminina em São Carlos, com privacidade, escuta sem julgamento e suporte psicossocial.",
    topic: "clínica feminina para Rio Claro",
    parentPath: rc,
  },
  "/tratamento-jogos-compulsivos-apostas-rio-claro": {
    title: "Vício em Apostas em Rio Claro | Orientação Sigilosa 24h",
    description: "Bets, caça-níqueis digitais ou jogos online geram dívidas em Rio Claro? Orientação sigilosa e sem julgamento para reorganizar a rotina em família.",
    topic: "vício em apostas em Rio Claro",
    parentPath: rc,
  },
  "/clinica-recuperacao-convenio-rio-claro": {
    title: "Clínica de Recuperação e Convênio em Rio Claro | Reembolso",
    description: "Atendimento particular para Rio Claro com orientação clara sobre reembolso do plano de saúde mediante laudo de médico externo, sem cobertura garantida.",
    topic: "convênio e reembolso em Rio Claro",
    parentPath: rc,
  },
  "/dependencia-medicamentos-tarja-preta-rio-claro": {
    title: "Dependência de Tarja Preta em Rio Claro | Orientação 24h",
    description: "Uso abusivo de calmantes, benzodiazepínicos ou zolpidem em Rio Claro? Orientação sigilosa à família; o desmame é sempre supervisionado por médico.",
    topic: "dependência de medicamentos tarja preta em Rio Claro",
    parentPath: rc,
  },
  "/tratamento-dependencia-jovens-rio-claro": {
    title: "Jovem Usando Drogas em Rio Claro? Orientação à Família",
    description: "Percebeu mudanças no seu filho em Rio Claro? Orientação sigilosa e sem julgamento para agir cedo, com apoio psicossocial e da rede pública e do CAPS.",
    topic: "dependência química em jovens em Rio Claro",
    parentPath: rc,
  },
  [rp]: {
    title: "Clínica de Recuperação em Ribeirão Preto | Orientação 24h",
    description: "Precisa de ajuda em Ribeirão Preto? Orientação 24h, sigilo e escuta sem julgamento sobre dependência química e álcool, com caminhos claros no WhatsApp.",
    topic: "clínica de recuperação em Ribeirão Preto",
  },
  "/internacao-voluntaria-ribeirao-preto": {
    title: "Internação Voluntária para Ribeirão Preto | Acolhimento",
    description: "Decidiu buscar ajuda em Ribeirão Preto? Acolhimento voluntário com suporte psicológico, 12 Passos e visitas agendadas. Converse com sigilo e sem pressão.",
    topic: "internação voluntária para Ribeirão Preto",
    parentPath: rp,
  },
  "/internacao-involuntaria-ribeirao-preto": {
    title: "Internação Involuntária em Ribeirão Preto | Orientação 24h",
    description: "Família em Ribeirão Preto diante de risco? Orientação 24h sobre internação involuntária pelas Leis 10.216 e 13.840, com avaliação médica obrigatória.",
    topic: "internação involuntária em Ribeirão Preto",
    parentPath: rp,
  },
  "/resgate-remocao-ribeirao-preto": {
    title: "Remoção e Resgate 24h em Ribeirão Preto | Plantão Sigiloso",
    description: "Orientação e agendamento de remoção segura 24h em Ribeirão Preto, com equipe especializada e veículo descaracterizado, conforme a lei e com sigilo.",
    topic: "remoção e resgate em Ribeirão Preto",
    parentPath: rp,
  },
  "/tratamento-alcoolismo-ribeirao-preto": {
    title: "Tratamento para Alcoolismo em Ribeirão Preto | Apoio 24h",
    description: "O álcool está afetando a família em Ribeirão Preto? Orientação sigilosa, acolhimento voluntário, equipe multidisciplinar e avaliação médica se preciso.",
    topic: "tratamento para alcoolismo em Ribeirão Preto",
    parentPath: rp,
  },
  "/tratamento-cocaina-crack-ribeirao-preto": {
    title: "Crack e Cocaína em Ribeirão Preto | Orientação Sigilosa 24h",
    description: "Fissura, sumiços e dívidas por crack ou cocaína em Ribeirão Preto? Escuta sem julgamento, suporte psicossocial e orientação 24h para o próximo passo.",
    topic: "tratamento para crack e cocaína em Ribeirão Preto",
    parentPath: rp,
  },
  "/clinica-de-recuperacao-em-franca-sp": {
    title: "Clínica de Recuperação em Franca SP | Orientação Sigilosa",
    description: "Famílias de Franca recebem orientação 24h, sigilo e escuta sem julgamento sobre dependência química e álcool, com caminhos claros. Fale pelo WhatsApp.",
    topic: "clínica de recuperação em Franca",
  },
  "/clinica-de-recuperacao-em-taquaritinga-sp": {
    title: "Clínica de Recuperação em Taquaritinga SP | Apoio 24h",
    description: "Taquaritinga fica na região da sede em Araraquara: orientação 24h, sigilo e escuta sem julgamento para a família decidir com calma. Fale pelo WhatsApp.",
    topic: "clínica de recuperação em Taquaritinga",
  },
  "/clinica-de-recuperacao-em-jaboticabal-sp": {
    title: "Clínica de Recuperação em Jaboticabal SP | Orientação 24h",
    description: "Famílias de Jaboticabal encontram escuta sem julgamento, sigilo e orientação 24h sobre dependência química e álcool, com caminhos claros no WhatsApp.",
    topic: "clínica de recuperação em Jaboticabal",
  },
  "/clinica-de-recuperacao-em-itapolis-sp": {
    title: "Clínica de Recuperação em Itápolis SP | Orientação 24h",
    description: "Em Itápolis e região, a família recebe orientação 24h, sigilo e escuta sem julgamento, além de clareza sobre o CAPS e o acolhimento. Fale no WhatsApp.",
    topic: "clínica de recuperação em Itápolis",
  },
  "/clinica-de-recuperacao-em-ibitinga-sp": {
    title: "Clínica de Recuperação em Ibitinga SP | Apoio Sigiloso 24h",
    description: "Ibitinga conta com orientação 24h, sigilo e escuta sem julgamento para quem enfrenta álcool ou drogas, com caminhos claros e humanos. Fale no WhatsApp.",
    topic: "clínica de recuperação em Ibitinga",
  },
};

export function searchIntentFor(pathname: string): SearchIntent | undefined {
  return searchIntentPages[pathname.replace(/\/$/, "") || "/"];
}

export function searchIntentWhatsappMessage(intent: SearchIntent): string {
  return `Olá, vim pelo site (${intent.topic}) e gostaria de uma orientação com sigilo.`;
}

type HeadMeta = Record<string, string | undefined>;

/** Replace title, description and robots when the path has a search-intent entry; keep canonical and schema. */
export function withSearchIntent<T extends { meta?: HeadMeta[] }>(path: string, head: T): T {
  const intent = searchIntentFor(path);
  if (!intent) return head;
  let hasRobots = false;
  const meta = (head.meta ?? []).map((entry) => {
    if ("title" in entry) return { ...entry, title: intent.title };
    const key = entry["name"] ?? entry["property"];
    if (key === "robots") { hasRobots = true; return { ...entry, content: intentRobots }; }
    if (key === "description" || key === "og:description" || key === "twitter:description") return { ...entry, content: intent.description };
    if (key === "og:title" || key === "twitter:title") return { ...entry, content: intent.title };
    return entry;
  });
  if (!hasRobots) meta.push({ name: "robots", content: intentRobots });
  return { ...head, meta };
}
