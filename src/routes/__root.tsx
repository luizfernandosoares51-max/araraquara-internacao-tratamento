import { whatsappHref } from "@/lib/site";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useMatches,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AssistantTrigger } from "../components/assistant-trigger";
import { FloatingWhatsApp } from "../components/floating-whatsapp";
import { InstitutionalFooter } from "../components/institutional-footer";
import { GlobalSiteHeader } from "../components/global-site-header";
import { MobileTrustBar } from "../components/mobile-trust-bar";
import { Button } from "../components/ui/button";
import { Phone } from "lucide-react";
import { phoneDisplay, phoneHref } from "../lib/site";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AccessibilityMenu } from "../components/AccessibilityMenu";
import { VLibrasWidget } from "../components/vlibras-widget";
import { ScrollToTop } from "../components/scroll-to-top";
import { SpecialtyDiscovery } from "../components/specialty-discovery";
import { ConversionFaq } from "../components/conversion-faq";
import { ContextualWhatsApp } from "../components/contextual-whatsapp";
import { SearchIntentContact } from "../components/search-intent-contact";
import { showConversionFaq } from "../lib/contextual-whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço acessado não existe ou foi alterado. Escolha uma das opções abaixo.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar para a Página Inicial
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Falar com o Plantão 24h no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Orientação para Dependência Química | Central de Acolhimento" },
      { name: "description", content: "Acolhimento e orientação para dependência química e alcoolismo." },
      { name: "author", content: "Central de Acolhimento e Reabilitação" },
      { name: "google-site-verification", content: "vfidt0iK1Mr_5RtPqwCQmTI3zTNnJsQKCZaI2_MivWM" },
      { property: "og:site_name", content: "Central de Acolhimento e Reabilitação" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preload", as: "style", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Space+Grotesk:wght@500;600;700&display=swap" },
      {
        rel: "stylesheet",
        id: "async-web-fonts",
        media: "print",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      { children: "(function(){var l=document.getElementById('async-web-fonts');if(!l)return;function on(){l.media='all'}if(l.sheet){on()}else{l.addEventListener('load',on)}})();" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: location => location.pathname });
  const campaignPage = useMatches({ select: (matches) => matches.some(match => match.staticData.campaignPage === true) });

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTop />
      <ContextualWhatsApp pathname={pathname} />
      <a href="#conteudo-principal" className="skip-to-content">Ir para o conteúdo principal</a>
      {campaignPage ? <div id="conteudo-principal" tabIndex={-1}><Outlet /></div> : <>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="public-page-content">
        <GlobalSiteHeader />
        <MobileTrustBar pathname={pathname} />
        <div id="conteudo-principal" tabIndex={-1}><Outlet /></div>
        <SearchIntentContact pathname={pathname} />
        {pathname !== "/" && showConversionFaq(pathname) && <ConversionFaq pathname={pathname} />}
        <SpecialtyDiscovery pathname={pathname} />
        <InstitutionalFooter />
        <div className="floating-contact-spacer" aria-hidden="true" />
      </div>
       </>}
       <div className={`floating-contact-bar home-serene ${campaignPage ? "campaign-global-dock" : ""}`} role="region" aria-label="Acessibilidade e contatos da Central">
         <AccessibilityMenu />
         <VLibrasWidget />
        <AssistantTrigger />
        <Button asChild size="icon" variant="outline" className="mobile-contact-call size-12 shrink-0 rounded-full text-foreground">
          <a href={phoneHref} aria-label={`Ligar para a Central: ${phoneDisplay}`} title="Ligar para a Central">
            <Phone className="size-5" aria-hidden="true" />
          </a>
        </Button>
        <FloatingWhatsApp />
      </div>
    </QueryClientProvider>
  );
}
