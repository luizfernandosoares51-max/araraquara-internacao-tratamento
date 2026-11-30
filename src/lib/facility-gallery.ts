import salao from "@/assets/facility/araraquara-salao-convivencia.webp.asset.json";
import jogos from "@/assets/facility/araraquara-espaco-jogos.webp.asset.json";
import externa from "@/assets/facility/araraquara-area-externa-estacionamento.webp.asset.json";
import beliches from "@/assets/facility/araraquara-quarto-beliches.webp.asset.json";
import banheiro from "@/assets/facility/araraquara-quarto-banheiro.webp.asset.json";
import placa from "@/assets/facility/araraquara-identificacao-morada-do-sol.webp.asset.json";
import horta from "@/assets/facility/araraquara-horta-hidroponica.webp.asset.json";
import scCozinha from "@/assets/facility/sao-carlos-cozinha.webp.asset.json";
import scPiscina from "@/assets/facility/sao-carlos-area-piscina.webp.asset.json";
import scBanheiro from "@/assets/facility/sao-carlos-banheiro.webp.asset.json";
import scColetivo from "@/assets/facility/sao-carlos-quarto-coletivo.webp.asset.json";
import scIndividual from "@/assets/facility/sao-carlos-quarto-individual.webp.asset.json";
import scSala from "@/assets/facility/sao-carlos-sala-estar.webp.asset.json";
import scQuadra from "@/assets/facility/sao-carlos-quadra-areia.webp.asset.json";
import mt1 from "@/assets/facility/clinica-de-recuperacao-matao-sp-1.webp.asset.json";
import mt2 from "@/assets/facility/clinica-de-recuperacao-matao-sp-2.webp.asset.json";
import mt3 from "@/assets/facility/clinica-de-recuperacao-matao-sp-3.webp.asset.json";
import mt4 from "@/assets/facility/clinica-de-recuperacao-matao-sp-4.webp.asset.json";
import mt5 from "@/assets/facility/clinica-de-recuperacao-matao-sp-5.webp.asset.json";
import at1 from "@/assets/facility/atividades-terapeuticas-clinica-araraquara-sp-1.webp.asset.json";
import at2 from "@/assets/facility/atividades-terapeuticas-clinica-araraquara-sp-2.webp.asset.json";
import at3 from "@/assets/facility/atividades-terapeuticas-clinica-araraquara-sp-3.webp.asset.json";
import at4 from "@/assets/facility/atividades-terapeuticas-clinica-araraquara-sp-4.webp.asset.json";
import at5 from "@/assets/facility/atividades-terapeuticas-clinica-araraquara-sp-5.webp.asset.json";
import { institutionalIdentity } from "./institutional";
import { siteUrl } from "./site";

export type FacilityPhoto = {
  id: string;
  title: string;
  caption: string;
  alt: string;
  src: string;
  width: number;
  height: number;
};

const brand = "Clínica de recuperação em Araraquara SP - Morada do Sol";

function photo(id: string, title: string, caption: string, place: string, src: string, width: number, height: number): FacilityPhoto {
  return { id, title, caption, alt: `${place} - ${brand}`, src, width, height };
}

/**
 * Fotos reais da unidade masculina de Araraquara enviadas pela instituição.
 * Foto com visitantes identificáveis (incluindo criança) ficou de fora por privacidade;
 * documentos afixados, placa de veículo e pessoa ao fundo foram borrados.
 */
export const facilityPhotos: FacilityPhoto[] = [
  photo("salao-convivencia", "Salão de Convivência e Atividades", "Ambiente amplo e iluminado, com mesa de tênis de mesa e espaço para encontros e atividades em grupo durante o acolhimento voluntário em Araraquara SP.", "Salão de convivência com mesa de tênis de mesa", salao.url, 1080, 810),
  photo("espaco-jogos", "Espaço de Lazer com Jogos", "Momentos de descontração ajudam a construir uma rotina mais equilibrada no cuidado da dependência química e do alcoolismo.", "Espaço de lazer com máquinas de jogos eletrônicos", jogos.url, 1080, 1437),
  photo("area-externa", "Área Externa Arborizada", "Área ampla com palmeiras e estacionamento, que facilita a chegada dos familiares nas visitas agendadas à unidade masculina.", "Área externa arborizada com palmeiras e estacionamento", externa.url, 1080, 1603),
  photo("quarto-beliches", "Acomodação com Beliches", "Quarto organizado, com roupas de cama, mesa e espaço para objetos pessoais, pensado para o descanso e a tranquilidade.", "Quarto com beliches, mesa de madeira e televisão", beliches.url, 1080, 1572),
  photo("quarto-banheiro", "Quarto com Banheiro", "Acomodação com acesso ao banheiro e armário, apoiando uma rotina de higiene e cuidado pessoal durante a reabilitação em saúde mental.", "Quarto com beliche e acesso ao banheiro", banheiro.url, 1080, 1572),
  photo("identificacao-morada-do-sol", "Identificação Institucional", "Placa do Centro de Reabilitação Terapêutico Morada do Sol, mantenedor vinculado da Central. Os documentos afixados foram desfocados por privacidade.", "Placa institucional do Centro de Reabilitação Terapêutico Morada do Sol", placa.url, 1080, 804),
  photo("horta-hidroponica", "Horta Hidropônica e Laborterapia", "Cultivo de hortaliças como parte da laborterapia, atividade que estimula responsabilidade, rotina e contato com a natureza.", "Horta hidropônica com alfaces usada na laborterapia", horta.url, 1080, 1920),
  { id: "atividades-terapeuticas-1", title: "Oficina de Artesanato em Papel", caption: "Atividade em grupo com papéis coloridos, que estimula concentração, coordenação e convivência. Rostos desfocados por privacidade.", alt: "Atividades terapêuticas na Clínica de Recuperação em Araraquara SP - Centro de Reabilitação Terapêutico Morada do Sol - oficina de artesanato com papéis coloridos", src: at1.url, width: 1080, height: 1440 },
  { id: "atividades-terapeuticas-2", title: "Trabalho Manual em Grupo", caption: "Montagem de peças decorativas em mesa coletiva, parte da rotina terapêutica da unidade masculina. Rostos desfocados por privacidade.", alt: "Atividades terapêuticas na Clínica de Recuperação em Araraquara SP - Centro de Reabilitação Terapêutico Morada do Sol - trabalho manual em grupo na mesa coletiva", src: at2.url, width: 1080, height: 1440 },
  { id: "atividades-terapeuticas-3", title: "Oficina de Papel Crepom", caption: "Recorte e modelagem de papel crepom em grupo. Rostos desfocados por privacidade.", alt: "Atividades terapêuticas na Clínica de Recuperação em Araraquara SP - Centro de Reabilitação Terapêutico Morada do Sol - oficina de recorte de papel crepom", src: at3.url, width: 1080, height: 1440 },
  { id: "atividades-terapeuticas-4", title: "Convivência na Oficina", caption: "Momento de integração entre os acolhidos durante a atividade manual. Rostos desfocados por privacidade.", alt: "Atividades terapêuticas na Clínica de Recuperação em Araraquara SP - Centro de Reabilitação Terapêutico Morada do Sol - convivência durante a oficina manual", src: at4.url, width: 1080, height: 1440 },
  { id: "atividades-terapeuticas-5", title: "Lazer com Jogos Eletrônicos", caption: "Horário de lazer com máquinas de jogos no espaço de convivência. Pessoas desfocadas por privacidade.", alt: "Atividades terapêuticas na Clínica de Recuperação em Araraquara SP - Centro de Reabilitação Terapêutico Morada do Sol - momento de lazer com jogos eletrônicos", src: at5.url, width: 1080, height: 1440 },
];

export const facilityGalleryId = "estrutura-fisica";
export const maleGalleryId = "estrutura-fisica-araraquara";
export const femaleGalleryId = "estrutura-fisica-sao-carlos";

/** Fotos reais da unidade feminina de São Carlos enviadas pela instituição (sem pessoas identificáveis). Endereço não informado. */
function fem(id: string, title: string, caption: string, alt: string, src: string): FacilityPhoto {
  return { id: `sc-${id}`, title, caption, alt, src, width: 1080, height: 802 };
}

export const femalePhotos: FacilityPhoto[] = [
  fem("area-piscina", "Área de Lazer com Piscina", "Espaço ao ar livre, cercado de verde, com mesas e sombra para momentos de descanso e convivência tranquila.", "Clínica de recuperação feminina em São Carlos SP - área de lazer com piscina e área verde", scPiscina.url),
  fem("quadra-areia", "Quadra de Areia em Meio à Natureza", "Atividades físicas ao ar livre, entre palmeiras e árvores, ajudam a construir uma rotina mais leve e saudável.", "Acolhimento feminino em São Carlos SP - quadra de areia e área verde arborizada", scQuadra.url),
  fem("sala-estar", "Sala de Estar Acolhedora", "Ambiente amplo e iluminado, com sofás e janelas abertas para a natureza, pensado para conversas e acolhimento.", "Clínica de recuperação feminina em São Carlos SP - sala de estar acolhedora", scSala.url),
  fem("quarto-coletivo", "Quarto Compartilhado", "Acomodação organizada, com camas arrumadas e ventilação, oferecendo descanso em um ambiente seguro.", "Acolhimento feminino especializado em São Carlos SP - quarto compartilhado e ambiente seguro", scColetivo.url),
  fem("quarto-individual", "Acomodação com Armário", "Quarto com cama, armário e climatização, apoiando privacidade e cuidado pessoal durante o acolhimento.", "Clínica de recuperação feminina em São Carlos SP - acomodação com armário e climatização", scIndividual.url),
  fem("banheiro", "Banheiro Limpo e Organizado", "Banheiro revestido e bem cuidado, favorecendo higiene e conforto na rotina diária.", "Unidade feminina de acolhimento em São Carlos SP - banheiro limpo e organizado", scBanheiro.url),
  fem("cozinha", "Cozinha Ampla", "Cozinha revestida e equipada, onde a alimentação do dia a dia é preparada com cuidado.", "Clínica de recuperação feminina em São Carlos SP - cozinha ampla e equipada", scCozinha.url),
];

export const mataoGalleryId = "estrutura-fisica-matao";

/** Fotos da unidade de Matão; uso autorizado pela instituição (30/11/2026), recortadas sem a interface do Maps. Endereço não informado. */
export const mataoPhotos: FacilityPhoto[] = [
  { id: "mt-piscina-por-do-sol", title: "Piscina ao Pôr do Sol", caption: "Área de lazer com piscina e palmeiras, um espaço tranquilo para descanso e contemplação ao fim do dia.", alt: "Clínica de recuperação em Matão SP - piscina ao pôr do sol no Centro de Reabilitação Terapêutico Morada do Sol", src: mt1.url, width: 1080, height: 1342 },
  { id: "mt-sala-estar", title: "Sala de Estar e Convivência", caption: "Ambiente com poltronas e sofás, pensado para conversas, acolhimento e convivência.", alt: "Centro de Reabilitação Terapêutico Morada do Sol em Matão SP - sala de estar e convivência", src: mt2.url, width: 1080, height: 800 },
  { id: "mt-jardim", title: "Jardim e Quiosques", caption: "Jardim cuidado, com caminhos e quiosques cobertos, favorecendo momentos de reflexão ao ar livre.", alt: "Clínica de recuperação em Matão SP - jardim com estátua e quiosques do Morada do Sol", src: mt3.url, width: 1080, height: 1068 },
  { id: "mt-piscina-quiosque", title: "Piscina com Quiosque", caption: "Piscina ao lado de um quiosque de madeira, em meio a árvores e área verde.", alt: "Acolhimento em Matão SP - piscina e quiosque do Centro de Reabilitação Terapêutico Morada do Sol", src: mt4.url, width: 1080, height: 980 },
  { id: "mt-patio", title: "Pátio Arborizado", caption: "Pátio amplo com palmeiras, canteiros e quiosques, onde acontecem atividades e convivência ao ar livre.", alt: "Clínica de recuperação em Matão SP - pátio arborizado com palmeiras e quiosques do Morada do Sol", src: mt5.url, width: 1080, height: 800 },
];

export function mataoGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Estrutura física da unidade em Matão (SP)",
    about: { "@id": `${siteUrl}/#organization` },
    contentLocation: { "@type": "Place", name: "Unidade em Matão - SP", address: { "@type": "PostalAddress", addressLocality: "Matão", addressRegion: "SP", addressCountry: "BR" } },
    associatedMedia: mataoPhotos.map((item) => ({ "@type": "ImageObject", contentUrl: new URL(item.src, siteUrl).toString(), name: item.title, caption: item.caption, description: item.alt, width: item.width, height: item.height })),
  };
}

export function femaleGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Estrutura física da unidade feminina em São Carlos (SP)",
    about: { "@id": `${siteUrl}/#organization` },
    contentLocation: { "@type": "Place", name: "Unidade feminina em São Carlos - SP", address: { "@type": "PostalAddress", addressLocality: "São Carlos", addressRegion: "SP", addressCountry: "BR" } },
    associatedMedia: femalePhotos.map((item) => ({ "@type": "ImageObject", contentUrl: new URL(item.src, siteUrl).toString(), name: item.title, caption: item.caption, description: item.alt, width: item.width, height: item.height })),
  };
}

export function facilityGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Estrutura física da unidade masculina em Araraquara (SP)",
    about: { "@id": `${siteUrl}/#organization` },
    contentLocation: { "@type": "Place", name: "Unidade masculina em Araraquara - SP", address: institutionalIdentity.postalAddress },
    associatedMedia: facilityPhotos.map((item) => ({
      "@type": "ImageObject",
      contentUrl: new URL(item.src, siteUrl).toString(),
      name: item.title,
      caption: item.caption,
      description: item.alt,
      width: item.width,
      height: item.height,
    })),
  };
}
