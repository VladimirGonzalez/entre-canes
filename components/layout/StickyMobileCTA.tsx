"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Sparkles } from "lucide-react";
import {
  buildGroomingWhatsAppLink,
  buildWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "@/lib/constants";
import { QuizCTA } from "@/components/ui/QuizCTA";
import { trackEvent } from "@/lib/analytics";
import { groomingMessageForPath } from "@/lib/peluqueria";
import { isCampanaPath } from "@/lib/campana";

/** Scroll (px) desde el que se ve la barra. Lo usa también WhatsAppFloat. */
export const BARRA_DESDE = 600;

/**
 * Sticky bar mobile-only. Aparece al pasar el primer viewport. Mientras se ve,
 * el WhatsApp flotante se esconde: la barra ya trae su propio botón.
 * Lo escondemos en pantallas grandes (lg+).
 */
export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const groomingMessage = groomingMessageForPath(pathname);
  const campana = isCampanaPath(pathname);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > BARRA_DESDE);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="border-t border-brand-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-md gap-2 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          {campana ? (
            <a
              href="#como-ayudar"
              className="mr-20 flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-amber py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-amberDark hover:text-white"
            >
              Quiero donar
            </a>
          ) : groomingMessage ? (
            // En peluquería no ofrecemos el quiz de adiestramiento:
            // un solo CTA, directo al turno.
            <a
              href={buildGroomingWhatsAppLink(groomingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_whatsapp_click", {
                  source: "mobile-bar-peluqueria",
                })
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1EB855]"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir turno de peluquería
            </a>
          ) : (
            <>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.default)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_whatsapp_click", { source: "mobile-bar" })}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-brand-line bg-white py-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-ink"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
          <QuizCTA
            source="mobile-bar"
            raw
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-amber py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-amberDark hover:text-white"
          >
            <Sparkles className="h-4 w-4" />
            Diagnóstico gratis
          </QuizCTA>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
