import { conversionFaqSchema } from "./conversion-faq";
import { showConversionFaq } from "./contextual-whatsapp";
import { siteUrl } from "./site";

type Json = Record<string, unknown>;
type Head = { meta?: Json[]; scripts?: Json[] };

export function boundedSearchText(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const base = text.replace(/\s*\|.*$/, "");
  if (base.length <= limit) return base;
  const compact = base.replace(/Clínica de Recuperação/g, "Recuperação").replace(/Tratamento para/g, "Tratamento").replace(/ - SP/g, " SP");
  if (compact.length <= limit) return compact;
  const prefix = compact.slice(0, limit - 1);
  return `${prefix.slice(0, prefix.lastIndexOf(" ")) || prefix}…`;
}

/** Paths whose title and description were dictated word for word by the institution; never shortened. */
export const exactSearchCopyPaths = new Set(["/clinica-recuperacao-feminina-sao-carlos"]);

/** One FAQ graph per leaf, preserving other schemas and all visible answers. */
export function normalizePublicHead<T extends Head>(head: T, path: string): T {
  const questions: unknown[] = [];
  function withoutFaq(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(withoutFaq).filter(v => v !== undefined);
    if (!value || typeof value !== "object") return value;
    const node = value as Json;
    if (node["@type"] === "FAQPage") {
      if (Array.isArray(node["mainEntity"])) questions.push(...node["mainEntity"]);
      return undefined;
    }
    return Object.fromEntries(Object.entries(node).map(([key, child]) => [key, withoutFaq(child)]).filter(([, child]) => child !== undefined));
  }
  const scripts = (head.scripts ?? []).flatMap(script => {
    if (script["type"] !== "application/ld+json" || typeof script["children"] !== "string") return [script];
    try {
      const json = withoutFaq(JSON.parse(script["children"]));
      return json === undefined ? [] : [{ ...script, children: JSON.stringify(json) }];
    } catch { return [script]; }
  });
  if (path !== "/" && showConversionFaq(path)) questions.push(...conversionFaqSchema.mainEntity);
  const unique = [...new Map(questions.map(q => [JSON.stringify(q), q])).values()];
  if (unique.length) scripts.push({ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "@id": `${siteUrl}${path}#faq`, mainEntity: unique }) });
  const meta = exactSearchCopyPaths.has(path) ? (head.meta ?? []) : (head.meta ?? []).map(entry => {
    if (typeof entry["title"] === "string") return { ...entry, title: boundedSearchText(entry["title"], 60) };
    const key = entry["name"] ?? entry["property"];
    if (typeof entry["content"] !== "string") return entry;
    if (["description", "og:description", "twitter:description"].includes(String(key))) return { ...entry, content: boundedSearchText(entry["content"], 155) };
    if (["og:title", "twitter:title"].includes(String(key))) return { ...entry, content: boundedSearchText(entry["content"], 60) };
    return entry;
  });
  return { ...head, meta, scripts };
}

export function permanentPublicPath(url: URL, method: string): string | undefined {
  if (!["GET", "HEAD"].includes(method) || url.pathname === "/" || !url.pathname.endsWith("/") || url.pathname.startsWith("/api/") || url.pathname.startsWith("/_")) return undefined;
  return url.pathname.replace(/\/+$/, "") + url.search;
}
