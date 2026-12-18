import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contextualWhatsappHref } from "@/lib/contextual-whatsapp";
import { mobileTrustSeals } from "@/lib/mobile-trust";

/** Mobile-only trust seals and green WhatsApp CTA shown right under the header on every public page. */
export function MobileTrustBar({ pathname }: { pathname: string }) {
  const href = contextualWhatsappHref(pathname);
  return (
    <div className="border-b border-border bg-background px-4 py-2 md:hidden" data-mobile-trust-bar>
      <p className="text-center text-xs font-semibold text-foreground">{mobileTrustSeals.join(" • ")}</p>
      <Button asChild className="mt-2 h-auto min-h-11 w-full whitespace-normal bg-whatsapp px-4 py-2 text-base font-semibold text-whatsapp-foreground hover:bg-whatsapp/90">
        <a href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-5 shrink-0" aria-hidden="true" />Falar no WhatsApp Agora – Plantão 24h
        </a>
      </Button>
    </div>
  );
}
