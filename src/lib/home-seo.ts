import { whatsappHref } from "./site";
import { homeCtrMetadata } from "./search-ctr-metadata";
import { conversionFaqs, conversionFaqSchema } from "./conversion-faq";

export const homeTitle = homeCtrMetadata.title;
export const homeDescription = homeCtrMetadata.description;
export const vacancyConsultationHref = whatsappHref;

export const homeRegionalLinks = [
  { to: "/clinica-de-recuperacao-em-araraquara", label: "Clínica de Recuperação em Araraquara SP" },
  { to: "/clinica-de-recuperacao-em-ribeirao-preto-sp", label: "Orientação para famílias de Ribeirão Preto" },
  { to: "/clinica-de-recuperacao-em-sao-carlos-sp", label: "Unidade Feminina São Carlos SP" },
  { to: "/clinica-de-recuperacao-em-rio-claro-sp", label: "Orientação para famílias de Rio Claro" },
  { to: "/clinica-de-recuperacao-em-matao-sp", label: "Unidade Matão SP" },
  { to: "/resgate-remocao-araraquara", label: "Remoção e Resgate 24h em Araraquara" },
  { to: "/internacao-psiquiatrica-araraquara", label: "Internação Psiquiátrica em Araraquara" },
] as const;

export const homeFaqs = conversionFaqs;
export const homeFaqSchema = conversionFaqSchema;