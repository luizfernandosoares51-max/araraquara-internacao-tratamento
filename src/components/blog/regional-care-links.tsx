import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { blogRegionalLinks } from "@/lib/regional-services";

/** "Atendimento Imediato na Sua Região": shown in the middle and at the end of blog articles. */
export function RegionalCareLinks({ position }: { position: "middle" | "end" }) {
  return <aside data-regional-care={position} className="not-prose my-8 rounded-lg border border-border bg-card/60 p-5 text-foreground" aria-label="Atendimento Imediato na Sua Região">
    <p className="flex items-center gap-2 font-display text-lg font-semibold"><MapPin className="size-5 shrink-0 text-secondary" aria-hidden="true" />Atendimento Imediato na Sua Região</p>
    <p className="mt-2 text-sm leading-6 text-muted-foreground">Plantão 24h para orientar sua família. Veja a página da sua cidade:</p>
    <ul className="mt-3 flex flex-wrap gap-2">
      {blogRegionalLinks.map(link => <li key={link.to}><Link to={link.to} className="inline-flex min-h-11 items-center rounded-md border border-border px-3 py-2 text-sm font-semibold text-secondary hover:bg-muted">{link.label}</Link></li>)}
    </ul>
  </aside>;
}
