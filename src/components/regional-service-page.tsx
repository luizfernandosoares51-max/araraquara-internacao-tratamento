import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { SatelliteBreadcrumb } from "@/components/regional-authority-blocks";
import { RegionalContactActions } from "@/components/regional-contact-actions";
import { RegionalCareLinks } from "@/components/regional-care-links";
import { TreatmentStandardBlocks, treatmentHeading } from "@/components/treatment-standard-blocks";
import { InteractiveTriage } from "@/components/interactive-triage";
import { CityServicesSection } from "@/components/city-services-section";
import { Button } from "@/components/ui/button";
import { institutionalIdentity } from "@/lib/institutional";
import { specialtySources } from "@/lib/araraquara-specialties";
import { regionalServiceCity, regionalServicePage, regionalServiceWhatsappHref, type RegionalServiceKey, type RegionalServiceSlug } from "@/lib/regional-services";
import { visualAssets } from "@/lib/visual-assets";

const images = { involuntary: visualAssets.specialties.involuntary, rescue: visualAssets.specialties.transport, women: visualAssets.specialties.women };

export function RegionalServicePageView({ slug, service }: { slug: RegionalServiceSlug; service: RegionalServiceKey }) {
  const city = regionalServiceCity(slug);
  const page = regionalServicePage(city, service);
  const image = images[service];
  const whatsapp = regionalServiceWhatsappHref(city, service);
  return <div className="site-editorial min-h-screen bg-deep font-body text-foreground"><main>
    <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8 sm:py-6">
      <SatelliteBreadcrumb cityName={city.name} cityPath={city.parentPath} label={page.label} />
    </div>
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-4 sm:px-8 sm:pt-10">
        <p className="hidden text-xs font-semibold uppercase text-secondary sm:block">{city.name} · Unidades em Araraquara e São Carlos</p>
        <h1 className="mt-5 max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-5xl">{treatmentHeading(page.label, city.name)}</h1>
        <RegionalContactActions cityName={city.name} />
        <p className="mt-4 max-w-3xl font-display text-xl font-semibold leading-snug sm:text-2xl">{page.heading}</p>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">{page.intro}</p>
        <p className="mt-4 text-xs text-muted-foreground">Triagem e agendamento 24h; não é serviço de emergência.</p>
      </div>
      <figure className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <img src={image.src} alt={image.alt} width={1440} height={960} decoding="async" fetchPriority="high" className="aspect-[3/2] w-full rounded-lg object-cover sm:aspect-[16/7]" />
      </figure>
    </section>
    <InteractiveTriage defaultCity={city.name} />
    <aside className="border-b border-border bg-glass px-5 py-7 sm:px-8" aria-label="Segurança e limites do atendimento"><div className="mx-auto flex max-w-6xl items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-secondary" aria-hidden="true" /><p className="max-w-4xl text-sm leading-relaxed">{page.notice}</p></div></aside>
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
      <article className="min-w-0 space-y-12" data-specialty-content>
        {page.sections.map(section => <section key={section.title}><h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{section.title}</h2><div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">{section.paragraphs.map(text => <p key={text}>{text}</p>)}</div></section>)}
        <section><h2 className="font-display text-2xl font-semibold sm:text-3xl">{page.accessTitle}</h2><p className="mt-5 leading-relaxed text-muted-foreground">{page.access}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">Tempos de viagem são apenas referência. Confira o trajeto no mapa e combine o horário com a equipe.</p></section>
      </article>
      <aside className="self-start border-l-2 border-accent pl-5" aria-label="Triagem 24h">
        <h2 className="font-display text-xl font-semibold">Triagem 24h</h2>
        <ol className="mt-6 space-y-6">{["Conte a situação pelo telefone ou WhatsApp.", "Receba orientação sobre avaliação, destino e documentos.", "Confirme vaga, data e horário antes de viajar."].map((step, i) => <li key={step}><p className="text-xs font-semibold text-secondary">0{i + 1}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step}</p></li>)}</ol>
        <div className="mt-8 border-t border-border pt-6"><MapPin className="size-5 text-secondary" aria-hidden="true" /><p className="mt-3 text-sm font-semibold">Sede em Araraquara</p><address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">{institutionalIdentity.fullAddress}</address><Button asChild variant="link" className="mt-3 h-auto min-h-12 max-w-full whitespace-normal px-0 text-left text-secondary"><a href={institutionalIdentity.mapsHref} target="_blank" rel="noopener noreferrer">Como chegar <ArrowRight aria-hidden="true" /></a></Button></div>
      </aside>
    </div>
    <RegionalCareLinks />
    <section className="border-y border-border bg-glass px-5 py-14 sm:px-8"><div className="mx-auto max-w-6xl">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">Perguntas de famílias de {city.name}</h2>
      <div className="mt-7 divide-y divide-border border-y border-border">{page.faqs.map(faq => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-semibold marker:content-none">{faq.question}<span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-secondary group-open:rotate-45" aria-hidden="true">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div>
    </div></section>
    <CityServicesSection slug={slug} />
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h2 className="font-display text-xl font-semibold">Fontes e responsabilidade da informação</h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Conteúdo educativo, sem diagnóstico, prescrição ou parecer jurídico. Os serviços e profissionais citados foram informados pela instituição; as fontes públicas abaixo fundamentam a orientação geral e não certificam a Central.</p>
      <ul className="mt-5 space-y-3 text-sm">{specialtySources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4">{source.label}</a></li>)}</ul>
    </section>
    <section className="border-t border-border px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl">
      <h2 className="max-w-3xl font-display text-2xl font-semibold sm:text-3xl">Fale agora com a triagem 24h</h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Conte o que preocupa sua família em {city.name}. A equipe explica avaliação, disponibilidade e encaminhamento, sem garantia de vaga ou resultado.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Button asChild className="h-auto min-h-12 max-w-full whitespace-normal bg-whatsapp py-3 text-whatsapp-foreground hover:bg-whatsapp/90"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Falar pelo WhatsApp</a></Button><Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal border-border bg-glass py-3"><Link to="/contato">Solicitar orientação <ArrowRight aria-hidden="true" /></Link></Button></div>
      <Button asChild variant="link" className="mt-7 h-auto min-h-12 max-w-full whitespace-normal px-0 text-left text-secondary"><Link to={city.parentPath}><ArrowLeft className="shrink-0" aria-hidden="true" />Voltar à página de {city.name}</Link></Button>
    </div></section>
    <TreatmentStandardBlocks cityName={city.name} cityPath={city.parentPath} />
  </main></div>;
}
