import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, HandCoins, Instagram, MessageCircle, Package, Share2, Store } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import {
  CampanaAlias,
  CampanaFranja,
  CampanaWhatsAppButton,
  PortadaMedia,
  VideoPerros,
  VideoTN,
} from "@/components/sections/Campana";
import { CampanaShareButton } from "@/components/sections/CampanaCompartir";
import { SITE, SOCIAL } from "@/lib/constants";
import { CAMPANA, RIO, VIDEO_PERROS, VIDEO_TN } from "@/lib/campana";

const TITLE = "Unidos por Ellos — Donaciones para las mascotas de Corrientes";
const DESCRIPTION = `Campaña solidaria de Entre Canes por las inundaciones en Corrientes. Juntamos alimento, pipetas para pulgas y garrapatas, y curabicheras. El ${CAMPANA.salida} los llevamos. Sumate con una donación, un aporte o compartiendo.`;
const OG_IMAGE = {
  url: "/campana/og.jpg",
  width: 1200,
  height: 630,
  alt: "Unidos por Ellos, campaña solidaria de Entre Canes por las inundaciones en Corrientes",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CAMPANA.path },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: CAMPANA.url,
    siteName: SITE.name,
    title: `${CAMPANA.name} · ${SITE.name}`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CAMPANA.name} · ${SITE.name}`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const metros = (m: number) => `${m.toFixed(2).replace(".", ",")} m`;
const altura = (m: number) =>
  `${((m - RIO.min) / (RIO.max - RIO.min)) * 100}%`;

const RECORRIDO = [
  {
    title: "Juntamos",
    copy: "Recibimos el alimento, las pipetas, el curabicheras y todo lo que nos acerquen, y mostramos lo que se va sumando.",
  },
  {
    title: `Salimos el ${CAMPANA.salida}`,
    copy: `Agustín viaja a ${CAMPANA.destino} con las donaciones. Es el primer viaje de la campaña.`,
  },
  {
    title: "Entregamos",
    copy: "Lo reciben los refugios y las familias de la zona afectada. Filmamos la entrega para que veas a dónde llegó lo que diste.",
  },
];

const USO_DE_LA_PLATA = [
  {
    title: "Alimento, pipetas y curabicheras",
    copy: "Es lo que cargamos antes de salir, junto con las donaciones que nos acercan.",
  },
  {
    title: "Más alimento, comprado allá",
    copy: "En nuestro vehículo entran hasta 300 kg de alimento. Cuando lleguemos, compramos más en las zonas aledañas.",
  },
  {
    title: "Combustible y peajes",
    copy: "De Bella Vista, en Buenos Aires, a Paso de la Patria hay más de 900 km y unas 12 horas de ruta. Ida y vuelta, más de 1.800 km.",
  },
];

const linkFuente =
  "underline underline-offset-2 transition-colors hover:text-brand-ink";

export default function UnidosPorEllosPage() {
  return (
    <>
      {/* Portada: el texto a la izquierda; Agustín y los perros llegan hasta el borde */}
      <section className="bg-brand-ink text-white [container-type:inline-size] lg:grid lg:h-[clamp(520px,calc(100svh-210px),760px)] lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="px-4 pb-8 pt-8 sm:px-6 lg:self-center lg:py-10 lg:pl-[max(2rem,calc((100cqw-80rem)/2+2rem))] lg:pr-10 xl:pr-14">
          <p className="text-sm font-medium text-brand-amberLight">
            Campaña solidaria por las inundaciones en {CAMPANA.destino}
          </p>
          <h1 className="mt-3 text-display-2xl lg:mt-4 lg:text-[clamp(3.5rem,6.4vw,6.5rem)] lg:leading-[0.95]">
            Unidos <span className="lg:block">por Ellos</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90 lg:mt-7 lg:text-xl lg:leading-relaxed">
            Mientras vos estás tranquilo en tu casa, cientos de perros están
            luchando por sobrevivir a las inundaciones.
          </p>
          <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
            <Button href="#como-ayudar" variant="amber" size="lg">
              Quiero ayudar
              <ArrowDown className="h-5 w-5" />
            </Button>
            <CampanaShareButton
              source="campana-hero"
              label="Compartir"
              className="border-white/20 bg-white/5 text-white hover:border-white hover:bg-white/10"
            />
          </div>
        </div>

        <PortadaMedia className="lg:h-[clamp(520px,calc(100svh-210px),760px)] lg:w-[min(56vw,980px)]" />

        <div className="grid grid-cols-2 gap-3 px-4 py-5 sm:flex sm:px-6 lg:hidden">
          <Button
            href="#como-ayudar"
            variant="amber"
            size="lg"
            className="whitespace-nowrap px-3 sm:px-6"
          >
            Quiero ayudar
          </Button>
          <CampanaShareButton
            source="campana-hero"
            label="Compartir"
            className="whitespace-nowrap border-white/20 bg-white/5 px-3 text-white hover:border-white hover:bg-white/10 sm:px-6"
          />
        </div>
      </section>

      {/* Cuándo sale y cómo ayudar, sin tener que bajar */}
      <section
        aria-label="Fecha de salida y cómo ayudar"
        className="bg-brand-amber text-brand-ink"
      >
        <Container size="wide">
          <CampanaFranja />
        </Container>
      </section>

      {/* Qué está pasando */}
      <section className="section bg-white">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-xl text-display-lg text-brand-ink">
                Se quedaron sin alimento, sin refugio y sin cuidados.
              </h2>
              <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-brand-slate sm:text-lg">
                <p>
                  En Paso de la Patria, cerca del 80% del pueblo quedó afectado
                  por el agua y 490 familias tuvieron que dejar su casa. Con
                  ellas, sus animales.
                </p>
                <p>
                  Los rescatistas piden alimento, atención veterinaria y lugares
                  donde alojarlos por un tiempo. Por eso, desde Entre Canes
                  queremos hacer algo concreto.
                </p>
              </div>
            </div>

            <figure className="max-w-xl lg:col-span-5">
              <div className="relative h-72 border-l-2 border-brand-ink bg-brand-paper">
                <div
                  className="absolute inset-x-0 bottom-0 border-t-2 border-brand-amberDark bg-brand-amber/25"
                  style={{ height: altura(RIO.actual.m) }}
                />
                <p
                  className="absolute inset-x-0 flex items-baseline justify-between gap-3 px-4 pb-1"
                  style={{ bottom: altura(RIO.actual.m) }}
                >
                  <span className="text-sm font-semibold text-brand-ink">
                    {RIO.actual.label}
                  </span>
                  <span className="text-lg font-semibold tabular-nums text-brand-ink">
                    {metros(RIO.actual.m)}
                  </span>
                </p>
                {RIO.marcas.map((x) => (
                  <p
                    key={x.m}
                    className="absolute inset-x-0 flex translate-y-full justify-between gap-3 border-t border-dashed border-brand-ink/50 px-4 pt-1 text-sm text-brand-ink"
                    style={{ bottom: altura(x.m) }}
                  >
                    <span>{x.label}</span>
                    <span className="tabular-nums">{metros(x.m)}</span>
                  </p>
                ))}
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-brand-slate">
                Altura del río Paraná en Paso de la Patria. Fuentes:{" "}
                <a
                  href={VIDEO_TN.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkFuente}
                >
                  TN
                </a>{" "}
                y{" "}
                <a
                  href="https://primerapagina.info/informacion-general/corrientes--vecinos-rescatan-animales-mientras-la-crecida-desborda-las-defensas_a6b2fc81781a76202173f203f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkFuente}
                >
                  Primera Página
                </a>
                , con datos del municipio del 21 y el 23 de diciembre.
              </figcaption>
            </figure>
          </div>

          <div className="mt-14 flex flex-col gap-10 sm:flex-row sm:justify-center sm:gap-8 lg:mt-16 lg:gap-16">
            <figure className="w-full sm:max-w-[320px]">
              <VideoTN />
              <figcaption className="mx-auto mt-3 max-w-[320px] text-xs leading-relaxed text-brand-slate">
                Paso de la Patria, Corrientes.{" "}
                <a
                  href={VIDEO_TN.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkFuente}
                >
                  Video de TN Todo Noticias
                </a>
                , 26 de diciembre.
              </figcaption>
            </figure>
            <figure className="w-full sm:max-w-[320px]">
              <VideoPerros />
              <figcaption className="mx-auto mt-3 max-w-[320px] text-xs leading-relaxed text-brand-slate">
                Prefectura rescata en lancha a una manada de perros en Paso de la
                Patria.{" "}
                <a
                  href={VIDEO_PERROS.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkFuente}
                >
                  Video de Prefectura Naval, publicado por Canal 26
                </a>
                .
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Cómo ayudar */}
      <section
        id="como-ayudar"
        className="section scroll-mt-16 border-y border-brand-line bg-brand-paper"
      >
        <Container size="wide">
          <h2 className="text-display-lg text-brand-ink">
            Y vos podés ser parte.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col rounded-3xl bg-brand-ink p-7 text-white sm:p-10 lg:col-span-5">
              <Package className="h-7 w-7 text-brand-amber" />
              <h3 className="mt-5 text-display-md">Acercá una donación</h3>
              <ul className="mt-5 text-base sm:text-lg">
                {CAMPANA.necesitamos.map((n) => (
                  <li key={n} className="border-t border-white/15 py-3">
                    {n}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Y todo lo que pueda ayudar a estos animales. Escribinos y
                coordinamos dónde y cuándo la recibimos.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <CampanaWhatsAppButton
                  message="donacion"
                  source="campana-donacion"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" />
                  Coordinar por WhatsApp
                </CampanaWhatsAppButton>
              </div>
            </div>

            <div
              id="aporte"
              className="flex scroll-mt-24 flex-col rounded-3xl border border-brand-line bg-white p-7 lg:col-span-4"
            >
              <HandCoins className="h-7 w-7 text-brand-amberDark" />
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-brand-ink">
                Hacé un aporte económico
              </h3>
              <p className="mt-3 text-base leading-relaxed text-brand-slate">
                Transferí el monto que puedas. Es para comprar lo que
                llevamos y cubrir el viaje.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <CampanaAlias />
              </div>
            </div>

            <div className="flex flex-col rounded-3xl border border-brand-line bg-white p-7 lg:col-span-3">
              <Share2 className="h-7 w-7 text-brand-amberDark" />
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-brand-ink">
                Compartí el mensaje
              </h3>
              <p className="mt-3 text-base leading-relaxed text-brand-slate">
                Si hoy no podés donar, hacé que llegue a más personas. También
                suma.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <CampanaShareButton
                  source="campana-compartir"
                  label="Compartir"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-brand-line bg-white p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <Store className="h-7 w-7 text-brand-amberDark" />
              <h3 className="mt-5 text-display-md text-brand-ink">
                ¿Tenés un pet shop o una veterinaria?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-brand-slate sm:text-lg">
                Sumate como punto de recolección: recibís las donaciones de tus
                clientes y vecinos, y nosotros pasamos a buscarlas antes del{" "}
                {CAMPANA.salida}. Si sos educador canino o trabajás con
                animales, también podés ser parte.
              </p>
            </div>
            <CampanaWhatsAppButton
              message="punto"
              source="campana-punto-recoleccion"
              className="w-full shrink-0 sm:w-auto sm:self-start lg:self-center"
            >
              <MessageCircle className="h-5 w-5" />
              Ser punto de recolección
            </CampanaWhatsAppButton>
          </div>

          <div className="mt-12 grid gap-4 border-t-2 border-brand-ink pt-6 lg:grid-cols-12 lg:gap-6">
            <h3 className="text-display-md text-brand-ink lg:col-span-5">
              En qué se usa la plata
            </h3>
            <dl className="max-w-2xl text-base leading-relaxed text-brand-slate lg:col-span-7">
              {USO_DE_LA_PLATA.map((x) => (
                <div
                  key={x.title}
                  className="border-t border-brand-line py-5 first:border-t-0 first:pt-0"
                >
                  <dt className="text-lg font-semibold text-brand-ink">
                    {x.title}
                  </dt>
                  <dd className="mt-1">{x.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Para comprobar antes de donar */}
      <section className="section bg-white">
        <Container size="wide">
          <h2 className="text-display-lg text-brand-ink">
            Antes de donar, comprobalo vos.
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-brand-ink pt-5">
              <h3 className="text-lg font-semibold text-brand-ink">
                La cuenta es de quien viaja
              </h3>
              <p className="mt-2 text-base leading-relaxed text-brand-slate">
                Antes de confirmar, tu banco o billetera te muestra el titular.
                Tiene que decir {CAMPANA.cuenta.titular}. Si ves otro nombre u
                otro alias, no transfieras y avisanos.
              </p>
            </div>
            <div className="border-t-2 border-brand-ink pt-5">
              <h3 className="text-lg font-semibold text-brand-ink">
                Sabés quiénes somos
              </h3>
              <p className="mt-2 text-base leading-relaxed text-brand-slate">
                {SITE.name} es una escuela canina. En{" "}
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkFuente}
                >
                  nuestro Instagram
                </a>{" "}
                podés ver el trabajo de todos los días y las reseñas de las
                familias.
              </p>
            </div>
            <div className="border-t-2 border-brand-ink pt-5">
              <h3 className="text-lg font-semibold text-brand-ink">
                Te respondemos
              </h3>
              <p className="mt-2 text-base leading-relaxed text-brand-slate">
                Si algo no te cierra, preguntanos por WhatsApp antes de donar.
                Es el mismo número con el que atendemos en la escuela.
              </p>
              <CampanaWhatsAppButton
                message="consulta"
                source="campana-consulta"
                variant="ghost"
                className="mt-4"
              >
                <MessageCircle className="h-5 w-5" />
                Hacer una consulta
              </CampanaWhatsAppButton>
            </div>
          </div>
        </Container>
      </section>

      {/* El recorrido */}
      <section className="section border-t border-brand-line bg-white">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <blockquote className="text-display-lg text-brand-ink">
                “Yo llevo el alimento y me encargo de hacerlo llegar.”
              </blockquote>
              <p className="mt-4 text-base text-brand-slate">
                {CAMPANA.cuenta.titular}, de {SITE.name}
              </p>
              <figure className="mt-8 max-w-xl">
                <Image
                  src="/campana/recorrido.webp"
                  alt="Mapa del recorrido en auto entre Bella Vista, Buenos Aires, y Paso de la Patria, Corrientes: 958 km y 11 horas 55 minutos"
                  width={697}
                  height={560}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="h-auto w-full rounded-3xl"
                />
                <figcaption className="mt-3 text-xs leading-relaxed text-brand-slate">
                  El viaje entre Bella Vista, Buenos Aires, y Paso de la Patria,
                  Corrientes: 958 km de ida y otros tantos de vuelta.
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-xl text-base leading-relaxed text-brand-slate sm:text-lg">
                Vamos a mostrar todo el proceso, desde la recolección hasta la
                entrega, porque queremos que sepas a dónde va cada aporte.
              </p>
              <ol className="mt-8 max-w-xl">
                {RECORRIDO.map((p, i) => (
                  <li
                    key={p.title}
                    className="flex gap-5 border-t border-brand-line py-5"
                  >
                    <span className="w-6 shrink-0 text-lg font-semibold tabular-nums text-brand-amberDark">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-brand-ink">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-base leading-relaxed text-brand-slate">
                        {p.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Button
                href={SOCIAL.instagram}
                external
                variant="ghost"
                className="mt-4"
              >
                <Instagram className="h-4 w-4" />
                Seguí el recorrido en Instagram
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Cierre */}
      <section className="bg-brand-amber text-brand-ink">
        <Container size="wide" className="py-14 sm:py-20">
          <h2 className="max-w-3xl text-display-xl">Hoy ellos nos necesitan.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Formá parte de esta comunidad y sumate: sos importante para hacer un
            cambio y ayudar a muchas vidas. Demostremos que, cuando nos unimos,
            podemos hacer la diferencia.
          </p>
          <CampanaWhatsAppButton
            message="general"
            source="campana-final"
            variant="primary"
            className="mt-8 w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Sumarme a la campaña
          </CampanaWhatsAppButton>
        </Container>
      </section>
    </>
  );
}
