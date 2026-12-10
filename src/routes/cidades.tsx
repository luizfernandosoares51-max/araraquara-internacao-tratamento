import { withSearchIntent } from "@/lib/search-intent-metadata";
import { RegionalPriorityLinks } from "@/components/regional-priority-links";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";

import { cityDirectory } from "@/lib/city-pages";
import { expansionCities } from "@/lib/expansion-cities";
import { cityServiceLinks, regionalServiceCities, regionalServiceLabels } from "@/lib/regional-services";
import { phoneDisplay, phoneHref, siteUrl, whatsappHref } from "@/lib/site";
import { visualAssets } from "@/lib/visual-assets";
import { InteractiveTriage } from "@/components/interactive-triage";
import { PublicNetworkGuidance } from "@/components/public-network-guidance";

export const Route = createFileRoute("/cidades")({
  staticData: { sitemap: true },
  head: () => withSearchIntent("/cidades", {
    meta: [
      { title: "Cidades atendidas | Central de Acolhimento e Reabilitação" },
      {
        name: "description",
        content:
          "Araraquara é a cidade principal do atendimento da Central de Acolhimento e Reabilitação, que também orienta famílias de cidades da região.",
      },
      { property: "og:title", content: "Cidades atendidas | Central de Acolhimento e Reabilitação" },
      {
        property: "og:description",
        content:
          "Atendimento com sede em Araraquara/SP e orientação para famílias de cidades da região.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/cidades` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/cidades` }],
  }),
  component: CidadesPage,
});

function CidadesPage() {
  return (
    <div className="site-editorial min-h-screen bg-deep font-body text-foreground">
      <main className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <Link
          to="/"
          className="glass-panel mb-8 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-glass-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Voltar para a página inicial
        </Link>
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
          Cidades
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
          Cidades atendidas pela Central de Acolhimento e Reabilitação
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
          A unidade fica em Araraquara/SP, cidade principal do nosso atendimento. Famílias de outras
          cidades da região também podem receber orientação, conforme a avaliação feita no primeiro
          contato.
        </p>
        <RegionalPriorityLinks />
        <figure className="mt-8 overflow-hidden rounded-lg border border-border bg-glass shadow-xl shadow-background/20">
          <img src={visualAssets.cities.src} alt={visualAssets.cities.alt} width={1600} height={1067} fetchPriority="high" decoding="async" className="aspect-[16/8] w-full object-cover" />

        </figure>
        <PublicNetworkGuidance />

        <div className="-mx-5 mt-10 sm:-mx-8"><InteractiveTriage /></div>

        <h2 className="mt-10 font-display text-xl font-semibold">Páginas disponíveis</h2>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <li>
            <Link
              to="/clinica-de-recuperacao-em-araraquara"
              className="glass-panel flex items-center justify-between rounded-2xl px-5 py-4 font-medium transition-colors hover:bg-glass-strong"
            >
              Araraquara / SP
              <span className="text-xs text-muted-foreground">Ver página</span>
            </Link>
          </li>
          {expansionCities.map((city) => (
            <li key={city.slug}>
              <Link to={city.mainPath} className="glass-panel flex items-center justify-between rounded-2xl px-5 py-4 font-medium transition-colors hover:bg-glass-strong">
                {city.name} / SP
                <span className="text-xs text-muted-foreground">{city.ownUnit ? "Unidade própria" : "Ver página"}</span>
              </Link>
            </li>
          ))}
          {cityDirectory.map((city) => (
            <li key={city.slug}>
              <Link
                to="/$citySlug"
                params={{ citySlug: `clinica-de-recuperacao-em-${city.slug}` }}
                className="glass-panel flex items-center justify-between rounded-2xl px-5 py-4 font-medium transition-colors hover:bg-glass-strong"
              >
                {city.name} / SP
                <span className="text-xs text-muted-foreground">Ver página</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-display text-xl font-semibold">Serviços especializados por cidade</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2" data-city-service-directory>
          <div className="glass-panel rounded-2xl px-5 py-4">
            <h3 className="font-semibold">Araraquara / SP</h3>
            <ul className="mt-2 space-y-1 text-sm">{cityServiceLinks("araraquara").map(link => <li key={link.to}><Link to={link.to} className="inline-flex min-h-11 items-center text-secondary underline underline-offset-4">{link.label}</Link></li>)}</ul>
          </div>
          {regionalServiceCities.map(city => (
            <div key={city.slug} className="glass-panel rounded-2xl px-5 py-4">
              <h3 className="font-semibold">{city.name} / SP</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li><Link to={city.paths.involuntary} className="inline-flex min-h-11 items-center text-secondary underline underline-offset-4">{regionalServiceLabels.involuntary}</Link></li>
                <li><Link to={city.paths.rescue} className="inline-flex min-h-11 items-center text-secondary underline underline-offset-4">{regionalServiceLabels.rescue}</Link></li>
                <li><Link to={city.paths.women} className="inline-flex min-h-11 items-center text-secondary underline underline-offset-4">{regionalServiceLabels.women}</Link></li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-5 py-4 text-sm font-semibold text-whatsapp-foreground"
          >
            <MessageCircle className="size-5" aria-hidden="true" /> Falar no WhatsApp
          </a>
          <a
            href={phoneHref}
            className="glass-panel flex min-h-14 items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold"
          >
            <Phone className="size-4" aria-hidden="true" /> Ligar agora · {phoneDisplay}
          </a>
        </div>
      </main>
    </div>
  );
}
