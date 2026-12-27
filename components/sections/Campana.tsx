"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { Check, Copy, Play, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import {
  CAMPANA,
  CAMPANA_MESSAGES,
  CAMPANA_SHARE_TEXT,
  VIDEO_AGUSTIN,
  VIDEO_PERROS,
  VIDEO_TN,
  campanaWhatsAppLink,
} from "@/lib/campana";

export function CampanaWhatsAppButton({
  message,
  source,
  children,
  variant = "whatsapp",
  className,
}: {
  message: keyof typeof CAMPANA_MESSAGES;
  source: string;
  children: ReactNode;
  variant?: "whatsapp" | "amber" | "primary" | "ghost";
  className?: string;
}) {
  return (
    <Button
      href={campanaWhatsAppLink(message)}
      external
      variant={variant}
      size="lg"
      className={className}
      onClick={() => trackEvent("cta_whatsapp_click", { source })}
    >
      {children}
    </Button>
  );
}

/** Alias para transferir, con botón para copiarlo. */
export function CampanaAlias() {
  const [estado, setEstado] = useState<"listo" | "copiado" | "error">("listo");

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(CAMPANA.cuenta.alias);
      trackEvent("campana_alias_copiado");
      setEstado("copiado");
      setTimeout(() => setEstado("listo"), 2500);
    } catch {
      setEstado("error");
    }
  };

  return (
    <div>
      <p className="text-sm text-brand-slate">Alias</p>
      <p className="mt-1 select-all break-words text-2xl font-semibold tracking-tight text-brand-ink">
        {CAMPANA.cuenta.alias}
      </p>
      <dl className="mt-3 space-y-1 text-sm leading-relaxed text-brand-slate">
        <div>
          <dt className="inline">A nombre de </dt>
          <dd className="inline font-medium text-brand-ink">
            {CAMPANA.cuenta.titular}
          </dd>
        </div>
        <div>
          <dt className="inline">CUIT </dt>
          <dd className="inline font-medium tabular-nums text-brand-ink">
            {CAMPANA.cuenta.cuit}
          </dd>
        </div>
      </dl>
      <Button
        onClick={copiar}
        variant="amber"
        size="lg"
        className="mt-4 w-full"
        aria-live="polite"
      >
        {estado === "copiado" ? (
          <Check className="h-5 w-5" />
        ) : (
          <Copy className="h-5 w-5" />
        )}
        {estado === "copiado" ? "Alias copiado" : "Copiar alias"}
      </Button>
      {estado === "error" && (
        <p role="alert" className="mt-2 text-sm text-brand-slate">
          No se pudo copiar. Mantené apretado el alias para seleccionarlo.
        </p>
      )}
      <a
        href={campanaWhatsAppLink("aporte")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("cta_whatsapp_click", { source: "campana-comprobante" })
        }
        className="mt-4 block text-center text-sm font-medium text-brand-ink underline decoration-brand-mist underline-offset-4 transition-colors hover:decoration-brand-ink"
      >
        Mandanos el comprobante
      </a>
    </div>
  );
}

/** Menú de compartir del celular; donde no existe, copia el link. */
export function CampanaShareButton({
  source,
  label = "Compartir la campaña",
  className,
}: {
  source: string;
  label?: string;
  className?: string;
}) {
  const [copiado, setCopiado] = useState(false);

  const compartir = async () => {
    trackEvent("campana_compartir", { source });
    const data = {
      title: CAMPANA.name,
      text: CAMPANA_SHARE_TEXT,
      url: CAMPANA.url,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(`${data.text} ${data.url}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch (err) {
      // Cerró el menú sin compartir: no hay nada que avisar.
      if (err instanceof DOMException && err.name === "AbortError") return;
      window.open(
        `https://wa.me/?text=${encodeURIComponent(`${data.text} ${data.url}`)}`,
        "_blank",
        "noopener"
      );
    }
  };

  return (
    <Button
      onClick={compartir}
      variant="ghost"
      size="lg"
      className={className}
      aria-live="polite"
    >
      {copiado ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
      {copiado ? "Link copiado" : label}
    </Button>
  );
}

const FRAME =
  "relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-3xl bg-brand-ink";

/** Video principal: arranca con sonido cuando la persona toca el botón. */
export function VideoAgustin() {
  const video = useRef<HTMLVideoElement>(null);
  const [empezo, setEmpezo] = useState(false);

  return (
    <div className={cn(
        FRAME,
        "max-w-[min(360px,38svh)] ring-1 ring-white/15 lg:max-w-[min(360px,45svh)]"
      )}>
      <video
        ref={video}
        className="h-full w-full object-cover"
        controls={empezo}
        playsInline
        preload="none"
        poster={VIDEO_AGUSTIN.poster}
        aria-label="Agustín, de Entre Canes, cuenta la campaña Unidos por Ellos"
        onPlay={(e) => {
          setEmpezo(true);
          if (e.currentTarget.currentTime < 1)
            trackEvent("campana_video_play", { video: "agustin" });
        }}
      >
        <source src={VIDEO_AGUSTIN.src} type="video/mp4" />
      </video>
      {!empezo && (
        <button
          type="button"
          onClick={() => {
            setEmpezo(true);
            video.current?.focus();
            // Si el navegador no lo deja arrancar, quedan los controles a mano.
            video.current?.play().catch(() => {});
          }}
          className="group absolute inset-0 flex items-end p-4"
        >
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-brand-ink shadow-card transition-transform duration-300 group-hover:scale-105">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-amber">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
            Escuchá a Agustín
            <span className="font-normal tabular-nums text-brand-slate">
              {VIDEO_AGUSTIN.duracion}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function VideoTN() {
  return (
    <div className={FRAME}>
      <video
        className="h-full w-full object-cover"
        controls
        playsInline
        preload="none"
        poster={VIDEO_TN.poster}
        aria-label="Informe de TN sobre la inundación en Paso de la Patria, Corrientes"
        onPlay={(e) => {
          if (e.currentTarget.currentTime < 1)
            trackEvent("campana_video_play", { video: "tn" });
        }}
      >
        <source src={VIDEO_TN.src} type="video/mp4" />
        <track
          kind="captions"
          src={VIDEO_TN.captions}
          srcLang="es"
          label="Español"
          default
        />
      </video>
    </div>
  );
}

/** YouTube recién se carga cuando la persona toca play. */
export function VideoPerros() {
  const [play, setPlay] = useState(false);

  return (
    <div className={FRAME}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_PERROS.youtubeId}?autoplay=1&playsinline=1&rel=0`}
          title={VIDEO_PERROS.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            trackEvent("campana_video_play", { video: "perros" });
            setPlay(true);
          }}
          className="group absolute inset-0"
          aria-label={`Ver video: ${VIDEO_PERROS.title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${VIDEO_PERROS.youtubeId}/oardefault.jpg`}
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-ink shadow-card transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
