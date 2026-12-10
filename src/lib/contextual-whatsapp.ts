import { regionalCityAccess } from "./regional-city-access";
import { whatsappHref, whatsappNumber } from "./site";
import { psychiatricPagePath, psychiatricWhatsappMessage } from "./psychiatric-care";
import { searchIntentFor, searchIntentWhatsappMessage } from "./search-intent-metadata";

const pageMessages: Record<string, string> = { [psychiatricPagePath]: psychiatricWhatsappMessage };

export function routeCityName(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, "");
  if (path.startsWith("/blog") || path.startsWith("/lp-")) return undefined;
  return Object.entries(regionalCityAccess).find(([slug]) =>
    path.endsWith(`-${slug}`) || path.endsWith(`-${slug.replace(/-sp$/, "")}`),
  )?.[1].name;
}

export function contextualWhatsappHref(pathname: string): string {
  const intent = searchIntentFor(pathname);
  const pageMessage = pageMessages[pathname.replace(/\/$/, "")] ?? (intent ? searchIntentWhatsappMessage(intent) : undefined);
  if (pageMessage) return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(pageMessage)}`;
  const city = routeCityName(pathname);
  if (!city) return whatsappHref;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá, vim pelo site (página de ${city}) e preciso de orientação sobre acolhimento.`)}`;
}

export function showConversionFaq(pathname: string): boolean {
  return pathname === "/" || Boolean(routeCityName(pathname)) || pathname === "/clinica-de-reabilitacao" || pathname === "/tratamento-jogos-compulsivos-apostas" || (Boolean(searchIntentFor(pathname)) && pathname !== "/blog");
}