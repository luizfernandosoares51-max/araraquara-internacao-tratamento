import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { centralRegionNearby, centralRegionUnits } from "@/lib/regional-navigation";

export function CentralRegionNearbyUnits({ currentPath }: { currentPath: string }) {
  const links = [...centralRegionUnits, ...centralRegionNearby].filter((link) => link.to !== currentPath);
  return (
    <section aria-labelledby="unidades-regiao-central" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <h2 id="unidades-regiao-central" className="font-display text-2xl font-semibold leading-tight sm:text-3xl">Unidades Próximas na Região Central</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">Unidades próprias em Araraquara, São Carlos e Matão. Famílias de Ibaté, Américo Brasiliense, Ibitinga e Taquaritinga recebem orientação regional a partir delas.</p>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => {
            const Icon = link.ownUnit ? Building2 : MapPin;
            return (
              <li key={link.to}>
                <Link to={link.to} className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold text-card-foreground hover:bg-muted">
                  <Icon className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span className="min-w-0">{link.label}{link.ownUnit ? <span className="block text-xs font-normal text-muted-foreground">Unidade própria</span> : null}</span>
                  <ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
