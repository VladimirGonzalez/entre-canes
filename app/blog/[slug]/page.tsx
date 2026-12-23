import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, MessageCircle, Share2 } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuizCTA } from "@/components/ui/QuizCTA";
import { PlanCard } from "@/components/sections/PlanCard";
import { SITE, buildWhatsAppLink } from "@/lib/constants";
import {
  PLANES,
  getCategoria,
  getFoto,
  getPlan,
  planesRelacionados,
} from "@/lib/blog";

type Props = { params: { slug: string } };

/** Fecha de publicación del blog, para buscadores */
const PUBLICADO = "2026-12-23";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLANES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const plan = getPlan(params.slug);
  if (!plan) return {};
  const foto = getFoto(plan.slug);
  return {
    title: plan.title,
    description: plan.resumen,
    alternates: { canonical: `/blog/${plan.slug}` },
    openGraph: {
      type: "article",
      title: plan.title,
      description: plan.resumen,
      url: `/blog/${plan.slug}`,
      images: [{ url: foto.src, width: 1200, height: 800, alt: foto.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: plan.title,
      description: plan.resumen,
      images: [foto.src],
    },
  };
}

export default function PlanPage({ params }: Props) {
  const plan = getPlan(params.slug);
  if (!plan) notFound();

  const foto = getFoto(plan.slug);
  const categoria = getCategoria(plan.categoria);
  const url = `${SITE.url}/blog/${plan.slug}`;
  const ayuda = buildWhatsAppLink(
    `Hola! Leí el plan "${plan.title}" y necesito una mano con mi perro.`
  );
  const compartir = `https://wa.me/?text=${encodeURIComponent(
    `${plan.title}: un plan gratis y en positivo ${url}`
  )}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: plan.title,
              description: plan.resumen,
              image: `${SITE.url}${foto.src}`,
              datePublished: PUBLICADO,
              inLanguage: "es-AR",
              isAccessibleForFree: true,
              mainEntityOfPage: url,
              author: { "@type": "Organization", name: SITE.name, url: SITE.url },
              publisher: { "@id": `${SITE.url}/#localbusiness` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE.url}/blog` },
                { "@type": "ListItem", position: 2, name: plan.title, item: url },
              ],
            },
          ],
        }}
      />

      <article className="pb-16 pt-8 sm:pt-12 lg:pb-24">
        <Container size="tight">
          <Link
            href={`/blog#${categoria.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-slate transition-colors hover:text-brand-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            {categoria.label}
          </Link>
          <h1 className="mt-5 text-display-xl text-brand-ink">{plan.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-slate sm:text-lg">
            {plan.resumen}
          </p>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-brand-ink">
            <Clock className="h-4 w-4 shrink-0 text-brand-amberDark" />
            Tiempo orientativo: {plan.duracion}
          </p>

          <figure className="mt-8">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-brand-line">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                priority
                sizes="(min-width: 896px) 832px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-brand-slate">
              Foto:{" "}
              <a
                href={foto.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-brand-ink"
              >
                {foto.autor} en {foto.fuente}
              </a>
            </figcaption>
          </figure>

          <div className="mx-auto max-w-2xl text-base leading-relaxed text-brand-slate sm:text-lg sm:leading-relaxed">
            <Bloque titulo="Te entendemos">
              {plan.teEntendemos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Bloque>

            <Bloque titulo="Qué le está pasando">
              {plan.quePasa.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Bloque>

            <Bloque titulo="Qué vas a necesitar">
              <ul className="space-y-3">
                {plan.necesitas.map((n) => (
                  <li key={n} className="flex items-start gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-brand-amberDark" />
                    {n}
                  </li>
                ))}
              </ul>
            </Bloque>

            <Bloque titulo="El plan, paso a paso">
              <p>
                Los tiempos son una guía: el ritmo lo marca tu perro. Si algo no
                sale, vuelvan un paso atrás y sigan desde ahí. Eso también es
                avanzar.
              </p>
              <ol className="space-y-10 pt-4">
                {plan.etapas.map((e, i) => (
                  <li key={e.titulo}>
                    <p className="text-sm font-medium text-brand-amberDark">
                      Etapa {i + 1} · {e.cuando}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-brand-ink">
                      {e.titulo}
                    </h3>
                    <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-brand-amber">
                      {e.pasos.map((p) => (
                        <li key={p} className="pl-1">
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 rounded-2xl bg-white p-4 text-base text-brand-ink ring-1 ring-brand-line">
                      <strong className="font-semibold">Vas bien si:</strong>{" "}
                      {e.listo}
                    </p>
                  </li>
                ))}
              </ol>
            </Bloque>

            <Bloque titulo="Dudas que suelen aparecer">
              <dl className="space-y-6">
                {plan.dudas.map((d) => (
                  <div key={d.q}>
                    <dt className="font-semibold text-brand-ink">{d.q}</dt>
                    <dd className="mt-2">{d.a}</dd>
                  </div>
                ))}
              </dl>
            </Bloque>

            <section className="mt-14 rounded-3xl bg-brand-ink p-7 text-white sm:p-9">
              <h2 className="text-display-md">Cuándo pedir ayuda</h2>
              <p className="mt-4 text-white/80">{plan.pediAyuda}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={ayuda} external variant="whatsapp">
                  <MessageCircle className="h-4 w-4" />
                  Contanos tu caso
                </Button>
                {plan.slug === "miedo-al-bano-y-al-cepillado" ? (
                  <Button href="/peluqueria" variant="amber">
                    Conocer la peluquería
                  </Button>
                ) : (
                  <QuizCTA source={`blog-${plan.slug}`} variant="amber">
                    Hacer el diagnóstico gratis
                  </QuizCTA>
                )}
              </div>
            </section>

            <p className="mt-8 text-sm leading-relaxed">
              Esta guía es informativa y no reemplaza la consulta con tu
              veterinario ni el acompañamiento de un profesional.
            </p>
            <a
              href={compartir}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-base font-medium text-brand-ink underline underline-offset-4"
            >
              <Share2 className="h-4 w-4" />
              Compartilo con alguien a quien le sirva
            </a>
          </div>
        </Container>
      </article>

      <section className="section-tight border-t border-brand-line bg-white">
        <Container size="wide">
          <h2 className="text-display-md text-brand-ink">Seguí leyendo</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {planesRelacionados(plan).map((p) => (
              <PlanCard
                key={p.slug}
                plan={{ ...p, src: getFoto(p.slug).src }}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function Bloque({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-display-md text-brand-ink">{titulo}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
