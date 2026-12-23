"use client";

import { useEffect, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

/** Abre el checkout de Mercado Pago para un infoproducto. */
export function BuyButton({
  id,
  name,
  price,
}: {
  id: string;
  name: string;
  price: number;
}) {
  const [estado, setEstado] = useState<"listo" | "cargando" | "error">("listo");

  // Si vuelve con "atrás" desde Mercado Pago, el botón no queda trabado.
  useEffect(() => {
    const reset = () => setEstado("listo");
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const comprar = async () => {
    setEstado("cargando");
    trackEvent("infoproducto_checkout", {
      content_ids: [id],
      content_name: name,
      value: price,
      currency: "ARS",
    });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = (await res.json()) as { url?: string };
      if (!res.ok || !data.url) throw new Error("checkout");
      window.location.assign(data.url);
    } catch {
      setEstado("error");
    }
  };

  return (
    <div>
      <Button
        onClick={comprar}
        disabled={estado === "cargando"}
        variant="amber"
        fullWidth
        aria-label={`Comprar ${name} con Mercado Pago`}
      >
        {estado === "cargando" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Abriendo Mercado Pago…
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4" />
            Comprar con Mercado Pago
          </>
        )}
      </Button>
      {estado === "error" && (
        <p role="alert" className="mt-3 text-xs leading-relaxed text-brand-slate">
          No pudimos abrir el pago. Probá de nuevo en un ratito o{" "}
          <a
            href={buildWhatsAppLink(`Hola! Quiero comprar "${name}" y no me abre el pago`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-ink underline underline-offset-2"
          >
            escribinos por WhatsApp
          </a>
          .
        </p>
      )}
    </div>
  );
}
