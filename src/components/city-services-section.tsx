import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cityServiceLinks, type RegionalServiceSlug } from "@/lib/regional-services";

export function CityServicesSection({ slug }: { slug: RegionalServiceSlug | "araraquara" }) {
  const links = cityServiceLinks(slug);
  return <section data-city-services className="border-t border-border bg-background px-5 py-12 text-foreground sm:px-8" aria-labelledby={`servicos-${slug}`}>
    <div className="mx-auto max-w-6xl">
      <h2 id={`servicos-${slug}`} className="font-display text-2xl font-semibold sm:text-3xl">Serviços Especializados nesta Cidade</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(link => <li key={link.to}><Link to={link.to} className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold transition-colors hover:border-secondary"><span className="min-w-0">{link.label}</span><ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" /></Link></li>)}
      </ul>
    </div>
  </section>;
}
