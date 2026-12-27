"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import {
  buildGroomingWhatsAppLink,
  buildWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { groomingMessageForPath } from "@/lib/peluqueria";
import { CAMPANA, campanaWhatsAppLink, isCampanaPath } from "@/lib/campana";

export function WhatsAppFloat() {
  const [showHint, setShowHint] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const pathname = usePathname();
  const groomingMessage = groomingMessageForPath(pathname);
  const campana = isCampanaPath(pathname);
  // En el inicio, el globo espera a que pase la portada: ahí está la campaña.
  const campanaEnPortada = pathname === "/" && CAMPANA.enInicio;

  useEffect(() => {
    const t = setTimeout(() => {
      if (!hintDismissed) setShowHint(true);
    }, 4500);
    return () => clearTimeout(t);
  }, [hintDismissed]);

  // En la campaña, el botón aparece después de la portada para no tapar la
  // franja con el alias, que ya tiene su link a WhatsApp.
  const [pasoPortada, setPasoPortada] = useState(false);
  useEffect(() => {
    if (!campana && !campanaEnPortada) return;
    // En el celular, la portada del inicio ocupa más de una pantalla.
    const pantallas = campanaEnPortada ? 1.5 : 0.8;
    const medir = () =>
      setPasoPortada(window.scrollY > window.innerHeight * pantallas);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, [campana, campanaEnPortada]);

  if (campana && !pasoPortada) return null;

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showHint && !campana && (!campanaEnPortada || pasoPortada) && (
          <motion.div
            key="hint"
            initial={{ opacity: 0, x: 12, y: 6 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative max-w-[260px] rounded-2xl border border-brand-line bg-white p-3 pr-7 text-xs leading-snug text-brand-ink shadow-card"
          >
            <button
              onClick={() => {
                setShowHint(false);
                setHintDismissed(true);
              }}
              className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full text-brand-mist transition-colors hover:bg-brand-paper hover:text-brand-ink"
              aria-label="Cerrar"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="font-medium text-brand-ink">
              {groomingMessage
                ? "¿Le toca baño a tu perro?"
                : "¿Necesitás ayuda con tu perro?"}
            </p>
            <p className="mt-1 text-brand-slate">
              {groomingMessage
                ? "Pedí tu turno por WhatsApp. Te pasamos el valor antes de confirmar."
                : "Escribinos por WhatsApp. Respondemos en menos de 1 hora."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={
          campana
            ? campanaWhatsAppLink()
            : groomingMessage
            ? buildGroomingWhatsAppLink(groomingMessage)
            : buildWhatsAppLink(WHATSAPP_MESSAGES.default)
        }
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("cta_whatsapp_click", {
            source: campana
              ? "float-campana"
              : groomingMessage
              ? "float-peluqueria"
              : "float",
          })
        }
        aria-label="Abrir WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card transition-all duration-300 hover:scale-105 hover:bg-[#1EB855] hover:shadow-lg sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-50 animate-soft-pulse" />
        <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} />
      </a>
    </div>
  );
}
