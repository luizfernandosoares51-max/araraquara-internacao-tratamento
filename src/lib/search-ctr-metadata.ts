/**
 * High-CTR search titles and descriptions requested from Search Console data.
 * Institution confirmed (30/11/2026) a 24h specialized team for removal; never
 * promise an ICU ambulance, since transport may be a therapeutic support vehicle.
 */
export const titleMax = 60;
export const descriptionMax = 155;

export type SearchText = { title: string; description: string };

export function firstWithin(max: number, candidates: string[]): string {
  const fit = candidates.find((candidate) => candidate.length <= max);
  return fit ?? candidates[candidates.length - 1]!.slice(0, max).trimEnd();
}

export const homeCtrMetadata: SearchText = {
  title: "Centro de Reabilitação Morada do Sol | Internação 24h SP",
  description: "Unidades Masculina e Feminina em Araraquara, São Carlos e Matão. Psiquiatra, enfermagem 24h e plantão de remoção. Atendimento humanizado no WhatsApp.",
};

export function cityCtrMetadata(cityName: string): SearchText {
  return {
    title: firstWithin(titleMax, [
      `Clínica de Recuperação em ${cityName} SP | Plantão e Remoção 24h`,
      `Clínica de Recuperação em ${cityName} SP | Plantão e Remoção`,
      `Clínica de Recuperação em ${cityName} SP | Plantão 24h`,
      `Clínica de Recuperação em ${cityName} | Plantão 24h`,
      `Clínica de Recuperação em ${cityName} SP`,
    ]),
    description: firstWithin(descriptionMax, [
      `Tratamento especializado para dependência química e alcoolismo atendendo ${cityName} e região. Unidades Masculina e Feminina com médico psiquiatra. Chame no WhatsApp.`,
      `Tratamento para dependência química e alcoolismo atendendo ${cityName} e região. Unidades Masculina e Feminina com médico psiquiatra. Chame no WhatsApp.`,
      `Tratamento para dependência química e alcoolismo em ${cityName} e região. Unidades Masculina e Feminina com psiquiatra. Chame no WhatsApp.`,
    ]),
  };
}

export function rescueCtrMetadata(cityName: string): SearchText {
  return {
    title: firstWithin(titleMax, [
      `Remoção e Resgate 24h em ${cityName} | Equipe Especializada`,
      `Remoção e Resgate 24h em ${cityName} SP | Plantão 24h`,
      `Remoção e Resgate 24h em ${cityName} | Plantão 24h`,
      `Remoção e Resgate 24h em ${cityName} SP`,
    ]),
    description: firstWithin(descriptionMax, [
      `Orientação, agendamento e remoção segura 24h em ${cityName} e região, com equipe especializada, voluntária ou involuntária conforme a lei. Sigilo à família.`,
      `Orientação, agendamento e remoção segura 24h em ${cityName} e região, com equipe especializada, conforme a lei. Sigilo e apoio à família.`,
    ]),
  };
}

type HeadMeta = Record<string, string | undefined>;

/** Replace title/description in an existing head() result, keeping canonical, schema and other tags. */
export function withSearchText<T extends { meta?: HeadMeta[] }>(head: T, text: SearchText): T {
  const meta = (head.meta ?? []).map((entry) => {
    if ("title" in entry) return { ...entry, title: text.title };
    const key = entry["name"] ?? entry["property"];
    if (key === "description" || key === "og:description" || key === "twitter:description") return { ...entry, content: text.description };
    if (key === "og:title" || key === "twitter:title") return { ...entry, content: text.title };
    return entry;
  });
  return { ...head, meta };
}
