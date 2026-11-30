import { lazy, Suspense, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const AssistantDialog = lazy(() => import("./acolhimento-assistant").then(module => ({ default: module.AcolhimentoAssistant })));

export function AssistantTrigger() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activated, setActivated] = useState(false);
  return <>
    <Button
      ref={triggerRef}
      className="floating-assistant h-12 w-[9.5rem] gap-1.5 rounded-full px-2.5 text-[11px] leading-tight shadow-lg sm:w-auto sm:px-3"
      aria-label="Falar com nosso assistente"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => { setActivated(true); setOpen(true); }}
    >
      <MessageCircle className="size-3.5" aria-hidden="true" />
      <span className="assistant-mobile-label">Assistente</span>
      <span className="assistant-desktop-label whitespace-normal text-center sm:whitespace-nowrap">Falar com nosso assistente</span>
    </Button>
    {activated && <Suspense fallback={null}><AssistantDialog open={open} setOpen={setOpen} restoreFocus={() => triggerRef.current?.focus()} /></Suspense>}
  </>;
}