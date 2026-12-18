import { Link, useLocation } from "@tanstack/react-router";
import { RegionalSeoGrid } from "@/components/regional-seo-grid";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { institutionalAffiliation, institutionalIdentity, institutionalLinks } from "@/lib/institutional";
import { TechnicalResponsibility } from "@/components/technical-responsibility";
import { InstitutionalLocation } from "@/components/institutional-location";
import { emailDisplay, emailHref, phoneDisplay, phoneHref, instagramHref, facebookHref } from "@/lib/site";
import { contextualWhatsappHref } from "@/lib/contextual-whatsapp";

const saoCarlosWomenPath = "/clinica-recuperacao-feminina-sao-carlos";

export function InstitutionalFooter() {
  const pathname = useLocation({ select: location => location.pathname });
  const isSaoCarlosWomen = pathname === saoCarlosWomenPath;

  return (
    <footer className="home-serene border-t border-border bg-background px-5 py-12 text-foreground sm:px-8" aria-label="Informações institucionais">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          <section className="min-w-0">
            <h2 className="font-display text-xl font-semibold">{institutionalIdentity.publicName}</h2>
            <dl className="mt-5 space-y-3 text-sm leading-relaxed">
              <div><dt className="font-semibold">Empresa / Titular</dt><dd className="text-muted-foreground">{institutionalIdentity.legalName}</dd></div>
              <div><dt className="font-semibold">CNPJ</dt><dd className="text-muted-foreground">{institutionalIdentity.cnpj}</dd></div>
            </dl>
            <p className="mb-3 mt-5 text-sm font-semibold">Sede administrativa e acolhimento às famílias em Araraquara/SP</p>
            <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{institutionalAffiliation.statement} Os endereços não publicados e as visitas às unidades de São Carlos, Matão e Araçatuba são tratados pelo contato oficial; páginas regionais não comprovam outras filiais.</p>
            <InstitutionalLocation compact />
          </section>
          <section className="min-w-0">
            <h2 className="text-base font-semibold">Responsabilidade técnica e sanitária</h2>
            <div className="mt-5 text-sm leading-relaxed"><TechnicalResponsibility /></div>
            <p className="mt-4 text-sm font-semibold">Vigilância Sanitária</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{institutionalIdentity.sanitaryStatement}</p>
          </section>
          <section className="min-w-0">
            <h2 className="text-base font-semibold">Contato oficial e transparência</h2>
            <a href={phoneHref} className="mt-4 flex min-h-12 items-center gap-2 text-sm font-medium text-primary"><Phone className="size-4 shrink-0" aria-hidden="true" />{phoneDisplay}</a>
            <a href={emailHref} className="flex min-h-12 items-center gap-2 text-sm text-primary"><Mail className="size-4 shrink-0" aria-hidden="true" /><span className="break-all">{emailDisplay}</span></a>
            <nav aria-label="Transparência institucional" className="mt-4 flex flex-col">
              {institutionalLinks.map((link) => <Link key={link.href} to={link.href} className="flex min-h-12 items-center py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">{link.label}</Link>)}
              <Link to="/contato" className="flex min-h-12 items-center py-2 text-sm font-medium text-primary hover:underline">Contato e orientações de emergência</Link>
            </nav>
          </section>
        </div>
        {<section className="mt-8 border-t border-border pt-6" aria-label="Plantão de contato institucional">
          <p className="text-sm font-semibold">{isSaoCarlosWomen ? "Unidade feminina em São Carlos · orientação familiar 24h" : "Orientação familiar e contato oficial 24h"}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a href={contextualWhatsappHref(pathname)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-3 text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp/90"><MessageCircle className="size-4 shrink-0" aria-hidden="true" />Falar no WhatsApp Agora – Plantão 24h</a>
            <a href={phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold text-primary"><Phone className="size-4 shrink-0" aria-hidden="true" />Ligar com Sigilo · {phoneDisplay}</a>
          </div>
        </section>}
        <div className="mt-9"><RegionalSeoGrid /></div>
        <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
          <Link to="/">Início</Link><Link to="/cidades">Cidades</Link><Link to="/blog">Blog</Link><Link to="/videos">Vídeos</Link>
          <a href={instagramHref} target="_blank" rel="noopener noreferrer">Instagram</a><a href={facebookHref} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Conteúdo educativo, sem diagnóstico remoto, indicação automática de internação ou promessa de resultados. Em emergência médica, ligue 192 (SAMU); o contato da Central não substitui o atendimento de urgência.</p>
      </div>
    </footer>
  );
}