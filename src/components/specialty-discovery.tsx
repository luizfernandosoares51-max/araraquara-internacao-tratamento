import { Link, useRouter } from "@tanstack/react-router";
import { routeCityName } from "@/lib/contextual-whatsapp";

/** Static route inventory keeps every specialty discoverable in initial HTML. */
export function SpecialtyDiscovery({ pathname }: { pathname: string }) {
  const router = useRouter();
  const city = routeCityName(pathname);
  if (!city || pathname.startsWith("/clinica-de-recuperacao-em-") || pathname.startsWith("/lp-")) return null;
  const links = Object.values(router.routesById).filter(route => route.options.staticData?.sitemap === true && route.fullPath !== pathname && !route.fullPath.includes("$") && routeCityName(route.fullPath) === city);
  return <section className="home-serene mx-auto max-w-6xl border-t border-border px-5 py-8 text-foreground sm:px-8" aria-label={`Outras orientações para ${city}`}>
    <h2 className="font-display text-xl font-semibold">Explore outras orientações para {city}</h2>
    <details className="regional-disclosure mt-3"><summary className="min-h-12 cursor-pointer py-3 font-semibold text-primary">Ver páginas e especialidades de {city}</summary>
      <div><ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{links.map(route => <li key={route.id}><Link to={route.fullPath} className="flex min-h-12 items-center rounded-md border border-border px-3 py-2 text-sm font-semibold text-primary">{route.fullPath.slice(1).replace(/-/g, " ")}</Link></li>)}</ul></div>
    </details>
  </section>;
}
