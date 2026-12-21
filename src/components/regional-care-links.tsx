import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const links = [
  { to: "/clinica-de-recuperacao-em-araraquara", label: "Acolhimento masculino em Araraquara" },
  { to: "/clinica-recuperacao-feminina-sao-carlos", label: "Unidade feminina em São Carlos" },
  { to: "/cidades", label: "Todas as cidades e a orientação regional" },
] as const;

/** Contextual paths to the declared units and the public city hub. */
export function RegionalCareLinks() {
  return <nav className="border-y border-border bg-background px-5 py-10 text-foreground sm:px-8" aria-labelledby="regional-care-links">
    <div className="mx-auto max-w-6xl">
      <h2 id="regional-care-links" className="font-display text-2xl font-semibold">Unidades e orientação regional</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {links.map(link => <li key={link.to}><Link to={link.to} className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold transition-colors hover:border-secondary"><span>{link.label}</span><ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" /></Link></li>)}
      </ul>
    </div>
  </nav>;
}
