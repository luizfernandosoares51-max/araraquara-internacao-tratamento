import { Link, useRouter } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { routeCityName } from "@/lib/contextual-whatsapp";

/** Static route inventory keeps every specialty discoverable in initial HTML. */
export function SpecialtyDiscovery({ pathname }: { pathname: string }) {
  const router = useRouter();
  const city = routeCityName(pathname);
  if (!city || pathname.startsWith("/clinica-de-recuperacao-em-") || pathname.startsWith("/lp-")) return null;
  const links = Object.values(router.routesById).filter(route => route.options.staticData?.sitemap === true && route.fullPath !== pathname && !route.fullPath.includes("$") && routeCityName(route.fullPath) === city);
  return <section className="specialty-discovery home-serene mx-auto max-w-6xl border-t border-discovery-border bg-discovery-surface px-5 py-8 text-discovery-heading sm:px-8" aria-label={`Outras orientações para ${city}`}>
    <h2 className="font-display text-xl font-semibold text-discovery-heading">Explore outras orientações para {city}</h2>
    <details className="regional-disclosure group mt-3"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-discovery-border px-4 py-3 text-[15px] font-semibold text-discovery-heading marker:content-none">Ver páginas e especialidades de {city}<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
      <div className="mt-3"><ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{links.map(route => <li key={route.id}><Link to={route.fullPath} className="flex min-h-12 items-center rounded-full border border-discovery-border bg-discovery-link px-4 py-3 text-[15px] font-semibold leading-snug text-discovery-link-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-discovery-heading">{route.fullPath.slice(1).replace(/-/g, " ")}</Link></li>)}</ul></div>
    </details>
  </section>;
}
