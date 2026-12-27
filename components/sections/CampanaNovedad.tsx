"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { CAMPANA, VIDEO_AGUSTIN } from "@/lib/campana";
import { CampanaShareButton } from "@/components/sections/CampanaCompartir";
import { useCuentaCampana } from "@/lib/useCuentaCampana";

/**
 * Barra pegada debajo del menú mientras se recorre el inicio. En compu aparece
 * al pasar la portada, donde ya está la tarjeta con el video.
 */
export function CampanaBarra() {
  const cuenta = useCuentaCampana();
  const [pasoPortada, setPasoPortada] = useState(false);

  useEffect(() => {
    const medir = () =>
      setPasoPortada(window.scrollY > window.innerHeight * 0.7);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);

  return (
    <aside
      aria-label={`Campaña ${CAMPANA.name}`}
      className={cn(
        "sticky top-16 z-30 bg-brand-ink text-white lg:fixed lg:inset-x-0 lg:transition-[transform,visibility] lg:duration-300",
        !pasoPortada && "lg:invisible lg:-translate-y-full"
      )}
    >
      <Container size="wide" className="flex items-center gap-3 py-2">
        <Image
          src={VIDEO_AGUSTIN.poster}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full object-cover object-[50%_25%] max-sm:hidden"
        />
        <p className="min-w-0 flex-1 text-sm leading-tight lg:flex lg:items-baseline lg:gap-4 lg:text-base">
          <span className="block text-[12.5px] font-semibold min-[375px]:text-[13px] min-[390px]:text-sm lg:text-base">
            Ayudá a los perros de {CAMPANA.destino}
          </span>
          <span className="mt-0.5 block text-xs tabular-nums text-white/80 lg:text-sm">
            Viaje solidario: {cuenta.toLowerCase()}
          </span>
        </p>
        <Link
          href={`${CAMPANA.path}#aporte`}
          onClick={() =>
            trackEvent("campana_inicio_click", { source: "barra-donar" })
          }
          className="inline-flex min-h-[40px] shrink-0 items-center rounded-full bg-brand-amber px-4 text-sm font-semibold text-brand-ink transition-colors duration-300 hover:bg-white sm:px-6 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-ink"
        >
          Donar
        </Link>
        <CampanaShareButton
          source="inicio-barra"
          label="Compartir la campaña"
          soloIcono
          className="-ml-1 h-10 w-10 shrink-0 border-white/25 bg-white/5 !p-0 text-white hover:border-white hover:bg-white/10"
        />
      </Container>
    </aside>
  );
}

/**
 * La campaña en la portada del inicio: el video de Agustín y el acceso a la
 * página. YouTube recién se carga cuando la persona toca play.
 */
export function CampanaNovedad() {
  const [play, setPlay] = useState(false);
  const cuenta = useCuentaCampana();

  return (
    <section
      aria-labelledby="campana-novedad"
      className={cn(
        "flex overflow-hidden rounded-4xl bg-brand-ink text-white shadow-card",
        // En el celular, al darle play el video pasa a ocupar todo el ancho.
        play && "max-sm:flex-col"
      )}
    >
      <div
        className={cn(
          "relative aspect-[9/16] shrink-0 bg-black",
          play ? "w-full sm:w-[54%]" : "w-1/2 sm:w-[54%]"
        )}
      >
        {play ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_AGUSTIN.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            title="Agustín, de Entre Canes, cuenta la campaña Unidos por Ellos"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              trackEvent("campana_video_play", { video: "agustin-inicio" });
              setPlay(true);
            }}
            aria-label={`Ver el video de Agustín, dura ${VIDEO_AGUSTIN.duracion}`}
            className="group absolute inset-0 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-amber"
          >
            <Image
              src={VIDEO_AGUSTIN.poster}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 22vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-brand-ink shadow-card transition-transform duration-300 group-hover:scale-105 sm:bottom-5 sm:left-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-amber">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <span className="tabular-nums">{VIDEO_AGUSTIN.duracion}</span>
            </span>
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 p-4 sm:p-7 lg:p-5 xl:p-7">
        <div>
          <p className="text-sm font-medium text-brand-amber">Novedad</p>
          <h2
            id="campana-novedad"
            className="mt-2 text-2xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-3xl xl:text-4xl"
          >
            {CAMPANA.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base">
            Juntamos donaciones para los perros de las inundaciones en{" "}
            {CAMPANA.destino}.
          </p>
        </div>
        <div>
          <p className="text-sm text-white/80">
            Salimos el {CAMPANA.salida}
          </p>
          <p className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight sm:text-2xl lg:text-xl xl:text-2xl">
            {cuenta}
          </p>
          <Link
            href={CAMPANA.path}
            onClick={() =>
              trackEvent("campana_inicio_click", { source: "tarjeta" })
            }
            className="mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-3 text-sm font-semibold text-brand-ink transition-colors duration-300 hover:bg-brand-amber focus:outline-none focus:ring-2 focus:ring-brand-amber focus:ring-offset-2 focus:ring-offset-brand-ink sm:text-base lg:text-sm xl:text-base"
          >
            Quiero ayudar
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          <CampanaShareButton
            source="inicio-tarjeta"
            label="Compartir"
            className="mt-2 w-full whitespace-nowrap border-white/25 bg-white/5 !px-3 !py-3 text-sm text-white hover:border-white hover:bg-white/10 sm:text-base lg:text-sm xl:text-base"
          />
        </div>
      </div>
    </section>
  );
}
