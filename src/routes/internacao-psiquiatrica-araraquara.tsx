import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contextualWhatsappHref } from "@/lib/contextual-whatsapp";
import { institutionalIdentity } from "@/lib/institutional";
import { multidisciplinaryTeam } from "@/lib/multidisciplinary-team";
import { psychiatricFaqSchema, psychiatricFaqs, psychiatricMetadata, psychiatricPagePath, psychiatricPageUrl, psychiatricScope } from "@/lib/psychiatric-care";
import { phoneDisplay, phoneHref, siteUrl } from "@/lib/site";

const { title, description } = psychiatricMetadata;

export const Route = createFileRoute("/internacao-psiquiatrica-araraquara")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: psychiatricPageUrl },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: psychiatricPageUrl }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "MedicalClinic",
            "@id": `${psychiatricPageUrl}#clinic`,
            name: "Central de Acolhimento e Reabilitação — Internação Psiquiátrica em Araraquara",
            url: psychiatricPageUrl,
            description,
            telephone: "+5516997654579",
            medicalSpecialty: "Psychiatric",
            address: institutionalIdentity.postalAddress,
            hasMap: institutionalIdentity.mapsHref,
            areaServed: { "@type": "City", name: "Araraquara, SP" },
            parentOrganization: { "@type": "MedicalOrganization", name: "Centro de Reabilitação Terapêutico Morada do Sol", taxID: institutionalIdentity.cnpj, url: siteUrl },
          },
          psychiatricFaqSchema,
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Araraquara", item: `${siteUrl}/clinica-de-recuperacao-em-araraquara` },
            { "@type": "ListItem", position: 3, name: "Internação Psiquiátrica", item: psychiatricPageUrl },
          ] },
        ],
      }),
    }],
  }),
  component: PsychiatricPage,
});

const careTopics = [
  { title: "Crises psiquiátricas e surtos", text: "Alterações bruscas de comportamento, confusão, desconfiança intensa ou perda de contato com a realidade pedem avaliação médica rápida. Com risco, a prioridade é a urgência pública." },
  { title: "Depressão grave", text: "Tristeza persistente, isolamento, abandono do cuidado pessoal e falas sobre morte merecem atenção imediata da família e avaliação psiquiátrica." },
  { title: "Diagnóstico duplo", text: "Dependência química junto com depressão, ansiedade ou outro transtorno exige um plano que trate os dois quadros, com acompanhamento médico e psicológico." },
] as const;

function PsychiatricPage() {
  const whatsapp = contextualWhatsappHref(psychiatricPagePath);
  const team = multidisciplinaryTeam.filter((member) => member.id === "psychiatry" || member.id === "nursing");
  return (
    <div className="home-serene site-editorial min-h-screen bg-background font-body text-foreground">
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-8 sm:pt-10">
            <nav aria-label="Navegação estrutural" className="text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-secondary">Início</Link></li><li aria-hidden="true">/</li>
                <li><Link to="/clinica-de-recuperacao-em-araraquara" className="hover:text-secondary">Araraquara</Link></li><li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">Internação Psiquiátrica</li>
              </ol>
            </nav>
            <h1 className="mt-4 max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-5xl">Internação Psiquiátrica em Araraquara e Região</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">Acompanhamento do médico psiquiatra {psychiatricScope.psychiatrist.name} ({psychiatricScope.psychiatrist.registration}), enfermagem 24h, estrutura segura e acolhimento humanizado para crises, depressão grave e diagnóstico duplo.</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal bg-whatsapp py-3 text-whatsapp-foreground hover:bg-whatsapp/90"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Falar no WhatsApp 24h</a></Button>
              <Button asChild size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal py-3"><a href={phoneHref}><Phone aria-hidden="true" />{phoneDisplay}</a></Button>
            </div>
            <p className="mt-5 flex max-w-3xl items-start gap-3 rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" />Risco de suicídio, agressividade ou surto grave: ligue para o SAMU {psychiatricScope.emergencyPhone} ou vá ao pronto-socorro. Apoio emocional: CVV {psychiatricScope.emotionalSupportPhone}.</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Quando a família deve buscar avaliação psiquiátrica</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {careTopics.map((topic) => <article key={topic.title} className="rounded-lg border border-border bg-card p-5 text-card-foreground"><h3 className="font-display text-lg font-semibold">{topic.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{topic.text}</p></article>)}
          </div>
        </section>

        <section className="border-y border-border bg-muted">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Psiquiatra e enfermagem que acompanham o cuidado</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Profissionais e registros informados pela instituição.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {team.map((member) => (
                <article key={member.id} className="team-card grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground">
                  {member.portrait ? <img src={member.portrait.url} alt={member.portrait.alt} width={96} height={96} loading="lazy" decoding="async" className="size-20 rounded-full object-cover sm:size-24" /> : null}
                  <div className="min-w-0"><h3 className="font-display text-lg font-semibold">{member.name}</h3><p className="text-sm font-medium text-secondary">{member.role}{member.registration ? ` · ${member.registration}` : ""}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Acolhimento na unidade e internação hospitalar</h2>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>A unidade própria em Araraquara oferece acolhimento voluntário com acompanhamento psiquiátrico, enfermagem, suporte psicológico e uma rotina terapêutica estruturada.</p>
            <p>Quando a avaliação indica internação hospitalar ou internação involuntária, a Central orienta a família sobre os trâmites da Lei 10.216/2001 e encaminha para estabelecimentos habilitados, que assumem a decisão e a responsabilidade médica.</p>
          </div>
          <p className="mt-6 flex max-w-3xl items-start gap-3 text-sm leading-relaxed"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" />Vagas e indicação de cada cuidado dependem de avaliação individual e da disponibilidade, confirmadas no WhatsApp.</p>
          <div className="mt-6 flex items-start gap-3 text-sm"><MapPin className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" /><address className="not-italic leading-relaxed text-muted-foreground">{institutionalIdentity.fullAddress}</address></div>
        </section>

        <section className="border-y border-border bg-muted">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Perguntas sobre internação psiquiátrica</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {psychiatricFaqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-semibold marker:content-none">{faq.question}<span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-secondary group-open:rotate-45" aria-hidden="true">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="max-w-3xl font-display text-2xl font-semibold sm:text-3xl">Fale agora com o plantão de orientação</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Conte o que está acontecendo. A equipe orienta os próximos passos com sigilo, sem diagnóstico à distância.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal bg-whatsapp py-3 text-whatsapp-foreground hover:bg-whatsapp/90"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Falar no WhatsApp 24h</a></Button>
            <Button asChild size="lg" variant="link" className="h-auto min-h-12 whitespace-normal px-0"><Link to="/clinica-de-recuperacao-em-araraquara">Conhecer a unidade de Araraquara<ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </section>
      </main>
    </div>
  );
}
