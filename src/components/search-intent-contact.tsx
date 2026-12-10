import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contextualWhatsappHref } from "@/lib/contextual-whatsapp";
import { intentParentLabels, searchIntentFor } from "@/lib/search-intent-metadata";
import { phoneDisplay, phoneHref } from "@/lib/site";

/** Contact actions first, then SUS/CAPS clarity and internal links, for search-intent URLs. */
export function SearchIntentContact({ pathname }: { pathname: string }) {
  const intent = searchIntentFor(pathname);
  if (!intent) return null;
  const parent = intent.parentPath;
  return <section aria-labelledby="intencao-contato-titulo" className="home-serene border-t border-border bg-muted/40 text-foreground" data-search-intent-contact>
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <h2 id="intencao-contato-titulo" className="font-display text-2xl font-semibold sm:text-3xl">Converse agora, com sigilo e sem julgamento</h2>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button asChild className="h-auto min-h-11 whitespace-normal bg-whatsapp px-4 py-3 text-base font-semibold text-whatsapp-foreground hover:bg-whatsapp/90">
          <a href={contextualWhatsappHref(pathname)} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5 shrink-0" aria-hidden="true" />Falar no WhatsApp agora</a>
        </Button>
        <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal px-4 py-3 text-base font-semibold">
          <a href={phoneHref}><Phone className="size-5 shrink-0" aria-hidden="true" />Ligar: {phoneDisplay}</a>
        </Button>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        <strong className="text-foreground">Rede pública e acolhimento:</strong> o SUS e o CAPS da sua cidade são a porta de entrada gratuita para saúde mental, álcool e drogas, e podem ser procurados diretamente. A Central oferece, de forma complementar, orientação para acolhimento particular ou por reembolso e encaminhamento a unidades parceiras habilitadas, conforme avaliação e disponibilidade. Em risco à vida, ligue para o SAMU 192; em sofrimento emocional, o CVV atende pelo 188.
      </p>
      <nav aria-label="Páginas relacionadas" className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
        <Link to="/cidades" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Todas as cidades atendidas</Link>
        {parent ? <Link to={parent} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Clínica de recuperação em {intentParentLabels[parent]}</Link> : null}
        {pathname !== "/contato" ? <Link to="/contato" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Contato e emergências</Link> : null}
      </nav>
    </div>
  </section>;
}
