import { SatelliteBreadcrumb } from "@/components/regional-authority-blocks";
import { RegionalContactActions } from "@/components/regional-contact-actions";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { TreatmentStandardBlocks, treatmentHeading } from "@/components/treatment-standard-blocks";
import { Button } from "@/components/ui/button";
import { InteractiveTriage } from "@/components/interactive-triage";
import { SpecialtyIcon } from "./sao-carlos-specialties";
import { saoCarlosSpecialties, specialtySources } from "@/lib/sao-carlos-specialties";
import type { SaoCarlosSpecialtyKey as SpecialtyKey } from "@/lib/sao-carlos-specialties";
import { institutionalAffiliation, institutionalIdentity } from "@/lib/institutional";
import { phoneDisplay, phoneHref, whatsappHref } from "@/lib/site";
import { visualAssets } from "@/lib/visual-assets";

const womenWhatsappLabel = "Falar no WhatsApp Agora – Plantão 24h";

export function SaoCarlosSpecialtyPage({ specialty }: { specialty: SpecialtyKey }) {
  const page = saoCarlosSpecialties[specialty];
  const image = visualAssets.saoCarlosSpecialties[specialty];
  const isWomen = specialty === "women";
  const womenContact = isWomen ? { whatsappLabel: womenWhatsappLabel } : {};

  return <div className="home-serene site-editorial min-h-screen bg-background font-body text-foreground">
    <main>
      <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8 sm:py-6">
        <SatelliteBreadcrumb cityName="São Carlos" cityPath="/clinica-de-recuperacao-em-sao-carlos-sp" label={page.label} />
      </div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-4 sm:px-8 sm:pt-10">
          <div className="hidden items-center gap-3 sm:flex"><SpecialtyIcon name={page.key} /><p className="text-xs font-semibold uppercase text-secondary">{isWomen ? "São Carlos · Unidade Feminina" : "São Carlos · Orientação regional"}</p></div>
          <h1 className="mt-5 max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-5xl">{page.h1 ?? treatmentHeading(page.label, "São Carlos")}</h1>
          <RegionalContactActions cityName="São Carlos" {...womenContact} />
          <p className="mt-4 max-w-3xl font-display text-xl font-semibold leading-snug sm:text-2xl">{page.heading}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{page.intro}</p>
        </div>
        <figure className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
          <img src={image.src} alt={image.alt} width={1440} height={960} decoding="async" fetchPriority="high" className="aspect-[3/2] w-full rounded-lg object-cover sm:aspect-[16/7]" />
        </figure>
      </section>
      <InteractiveTriage defaultCity="São Carlos" />
      <aside className="border-b border-border bg-muted px-5 py-7 sm:px-8" aria-label="Limites do atendimento e segurança"><div className="mx-auto flex max-w-6xl items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-secondary" aria-hidden="true" /><p className="max-w-4xl text-sm leading-relaxed">{page.notice}</p></div></aside>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
        <article className="min-w-0 space-y-12" data-specialty-content>
          {page.sections.map(section => <section key={section.title}>
            <h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{section.title}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">{section.paragraphs.map(text => <p key={text}>{text}</p>)}</div>
            {isWomen ? <RegionalContactActions cityName="São Carlos" summary={false} whatsappLabel={womenWhatsappLabel} /> : null}
          </section>)}
        </article>
        <aside className="self-start border-l-2 border-accent pl-5" aria-label="Organizar os próximos passos">
          <h2 className="font-display text-xl font-semibold">Próximos passos</h2>
          <ol className="mt-6 space-y-6">{page.steps.map((step, index) => <li key={step.title}><p className="text-xs font-semibold text-secondary">0{index + 1}</p><h3 className="mt-2 text-sm font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p></li>)}</ol>
          <div className="mt-8 border-t border-border pt-6"><MapPin className="size-5 text-secondary" aria-hidden="true" />
            {isWomen ? <>
              <p className="mt-3 text-sm font-semibold">Unidade feminina em São Carlos</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Vinculada ao {institutionalAffiliation.parentName}, CNPJ {institutionalAffiliation.parentCnpj}. O endereço é informado pelo contato oficial antes da visita ou do deslocamento.</p>
            </> : <>
              <p className="mt-3 text-sm font-semibold">Sede própria em Araraquara</p>
              <address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">{institutionalIdentity.fullAddress}</address>
              <Button asChild variant="link" className="mt-3 h-auto min-h-12 max-w-full whitespace-normal px-0 text-left"><a href={institutionalIdentity.mapsHref} target="_blank" rel="noopener noreferrer">Como chegar <ArrowRight aria-hidden="true" /></a></Button>
            </>}
          </div>
        </aside>
      </div>
      <section className="border-y border-border bg-muted px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-6xl"><h2 className="font-display text-2xl font-semibold sm:text-3xl">Perguntas sobre {page.label.toLocaleLowerCase("pt-BR")}</h2>
          <div className="mt-7 divide-y divide-border border-y border-border">{page.faqs.map(faq => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-semibold marker:content-none">{faq.question}<span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-secondary group-open:rotate-45" aria-hidden="true">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <h2 className="font-display text-xl font-semibold">Fontes e responsabilidade da informação</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Conteúdo educativo, sem diagnóstico, prescrição ou parecer jurídico. Os serviços e responsáveis descritos foram informados pela instituição; as fontes públicas abaixo fundamentam a orientação geral, não certificam a Central.</p>
        <ul className="mt-5 space-y-3 text-sm">{specialtySources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4">{source.label}</a></li>)}</ul>
        <Button asChild variant="link" className="mt-5 h-auto min-h-12 max-w-full whitespace-normal px-0 text-left"><Link to="/transparencia">Transparência e responsabilidade técnica <ArrowRight aria-hidden="true" /></Link></Button>
      </section>
      <section className="border-t border-border px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-display text-2xl font-semibold sm:text-3xl">Orientação para sua família em São Carlos</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">Explique suas dúvidas e consulte as condições do acolhimento ou encaminhamento, sem compromisso de admissão ou garantia de vaga.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Button asChild className="h-auto min-h-12 max-w-full whitespace-normal bg-whatsapp py-3 text-whatsapp-foreground hover:bg-whatsapp/90"><a href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />{isWomen ? womenWhatsappLabel : "Falar pelo WhatsApp"}</a></Button><Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3"><a href={phoneHref}><Phone aria-hidden="true" />{phoneDisplay}</a></Button></div>
        <Button asChild variant="link" className="mt-7 h-auto min-h-12 max-w-full whitespace-normal px-0 text-left"><Link to="/clinica-de-recuperacao-em-sao-carlos-sp"><ArrowLeft className="shrink-0" aria-hidden="true" />{isWomen ? "Conhecer a apresentação regional de São Carlos" : "Conhecer o acolhimento em Araraquara para famílias de São Carlos"}</Link></Button>
      </div></section>
      <TreatmentStandardBlocks cityName="São Carlos" cityPath="/clinica-de-recuperacao-em-sao-carlos-sp" careLocation={isWomen ? "unidade feminina em São Carlos" : "sede própria em Araraquara"} />
    </main>
  </div>;
}
