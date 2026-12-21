import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { SatelliteBreadcrumb } from "@/components/regional-authority-blocks";
import { RegionalContactActions } from "@/components/regional-contact-actions";
import { RegionalCareLinks } from "@/components/regional-care-links";
import { InteractiveTriage } from "@/components/interactive-triage";
import { FacilityGallerySection } from "@/components/facility-gallery";
import { Button } from "@/components/ui/button";
import { expansionCity, expansionLabels, expansionMainFaqs, expansionServicePage, expansionWhatsappHref, type ExpansionCity, type ExpansionServiceKey, type ExpansionSlug } from "@/lib/expansion-cities";
import { specialtySources } from "@/lib/araraquara-specialties";
import { visualAssets } from "@/lib/visual-assets";

function Faqs({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  return <section className="border-y border-border bg-glass px-5 py-14 sm:px-8"><div className="mx-auto max-w-6xl">
    <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
    <div className="mt-7 divide-y divide-border border-y border-border">{faqs.map(faq => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-semibold marker:content-none">{faq.question}<span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-secondary group-open:rotate-45" aria-hidden="true">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div>
  </div></section>;
}

export function ExpansionSpecialtyLinks({ city }: { city: ExpansionCity }) {
  const entries = Object.entries(city.paths) as [ExpansionServiceKey, (typeof city.paths)[keyof typeof city.paths]][];
  return <section data-city-services className="border-t border-border bg-background px-5 py-12 text-foreground sm:px-8" aria-labelledby={`especialidades-${city.slug}`}>
    <div className="mx-auto max-w-6xl">
      <h2 id={`especialidades-${city.slug}`} className="font-display text-2xl font-semibold sm:text-3xl">Especialidades em {city.name}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map(([key, path]) => <li key={path}><Link to={path} className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold transition-colors hover:border-secondary"><span className="min-w-0">{expansionLabels[key]} em {city.name}</span><ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" /></Link></li>)}
      </ul>
    </div>
  </section>;
}

function Sources() {
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
    <h2 className="font-display text-xl font-semibold">Fontes e responsabilidade da informação</h2>
    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Conteúdo educativo, sem diagnóstico, prescrição ou parecer jurídico. Unidades, serviços e profissionais citados foram informados pela instituição; as fontes públicas abaixo não certificam a Central.</p>
    <ul className="mt-5 space-y-3 text-sm">{specialtySources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4">{source.label}</a></li>)}</ul>
  </section>;
}

export function ExpansionMainPage({ slug }: { slug: ExpansionSlug }) {
  const city = expansionCity(slug);
  const image = visualAssets.cities;
  return <div className="site-editorial min-h-screen bg-deep font-body text-foreground"><main>
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8 sm:pt-10">
        <nav aria-label="Navegação estrutural" className="text-xs text-muted-foreground"><Link to="/" className="hover:text-secondary">Início</Link> › <Link to="/cidades" className="hover:text-secondary">Cidades</Link> › <span className="text-foreground">{city.name}</span></nav>
        <h1 className="mt-5 max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-5xl">Clínica de Recuperação em {city.name} - SP{city.ownUnit ? " | Unidade Física Própria" : ""}</h1>
        <RegionalContactActions cityName={city.name} />
        <p className="mt-4 max-w-3xl font-display text-xl font-semibold leading-snug sm:text-2xl">{city.ownUnit ? `Unidade própria em ${city.name}, com plantão 24h para a cidade e o noroeste paulista` : `Atendimento imediato 24h para ${city.region}`}</p>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">{city.context}</p>
      </div>
      <figure className="mx-auto max-w-6xl px-5 pb-10 sm:px-8"><img src={image.src} alt={image.alt} width={1600} height={1067} decoding="async" fetchPriority="high" className="aspect-[3/2] w-full rounded-lg object-cover sm:aspect-[16/7]" /></figure>
    </section>
    <InteractiveTriage defaultCity={city.name} />
    <ExpansionSpecialtyLinks city={city} />
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8"><h2 className="font-display text-2xl font-semibold sm:text-3xl">{city.ownUnit ? `Como chegar à unidade de ${city.name}` : `Acesso desde ${city.name}`}</h2><p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{city.access}</p><p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Tempos de viagem são apenas referência. Combine data e horário com a equipe antes de sair.</p></section>
    <div className="bg-background px-5 text-foreground sm:px-8 lg:px-12"><div className="mx-auto max-w-7xl"><FacilityGallerySection cityName={city.name} /></div></div>
    <Faqs title={`Perguntas de famílias de ${city.name}`} faqs={expansionMainFaqs(city)} />
    <Sources />
  </main></div>;
}

const images = { involuntary: "involuntary", voluntary: "voluntary", women: "women", rescue: "transport", insurance: "insurance", elderly: "elderly", youth: "voluntary", medication: "medication", alcohol: "alcohol", cocaine: "cocaine", gambling: "gambling", dual: "involuntary" } as const;

export function ExpansionServicePage({ slug, service }: { slug: ExpansionSlug; service: ExpansionServiceKey }) {
  const city = expansionCity(slug);
  const page = expansionServicePage(city, service);
  const image = visualAssets.specialties[images[service]];
  return <div className="site-editorial min-h-screen bg-deep font-body text-foreground"><main>
    <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8 sm:py-6"><SatelliteBreadcrumb cityName={city.name} cityPath={city.mainPath} label={page.label} /></div>
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-4 sm:px-8 sm:pt-10">
        <h1 className="max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-5xl">{page.label} em {city.name} - SP</h1>
        <RegionalContactActions cityName={city.name} />
        <p className="mt-4 max-w-3xl font-display text-xl font-semibold leading-snug sm:text-2xl">{page.heading}</p>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">{page.intro}</p>
      </div>
      <figure className="mx-auto max-w-6xl px-5 pb-10 sm:px-8"><img src={image.src} alt={image.alt} width={1440} height={960} decoding="async" fetchPriority="high" className="aspect-[3/2] w-full rounded-lg object-cover sm:aspect-[16/7]" /></figure>
    </section>
    <InteractiveTriage defaultCity={city.name} />
    <aside className="border-b border-border bg-glass px-5 py-7 sm:px-8" aria-label="Segurança e limites do atendimento"><div className="mx-auto flex max-w-6xl items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-secondary" aria-hidden="true" /><p className="max-w-4xl text-sm leading-relaxed">{page.notice}</p></div></aside>
    <article className="mx-auto max-w-6xl space-y-12 px-5 py-14 sm:px-8" data-specialty-content>
      {page.sections.map(section => <section key={section.title}><h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{section.title}</h2><div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">{section.paragraphs.map(text => <p key={text}>{text}</p>)}</div></section>)}
    </article>
    <RegionalCareLinks />
    <Faqs title={`Perguntas de famílias de ${city.name}`} faqs={page.faqs} />
    <ExpansionSpecialtyLinks city={city} />
    <Sources />
    <section className="border-t border-border px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">Fale agora com a triagem 24h</h2>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button asChild className="h-auto min-h-12 whitespace-normal bg-whatsapp py-3 text-whatsapp-foreground hover:bg-whatsapp/90"><a href={expansionWhatsappHref(city, page.label)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Falar pelo WhatsApp</a></Button></div>
      <Button asChild variant="link" className="mt-7 h-auto min-h-12 whitespace-normal px-0 text-left text-secondary"><Link to={city.mainPath}><ArrowLeft className="shrink-0" aria-hidden="true" />Voltar à página de {city.name}</Link></Button>
    </div></section>
  </main></div>;
}
