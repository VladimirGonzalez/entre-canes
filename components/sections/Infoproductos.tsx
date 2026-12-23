import Image from "next/image";
import { Check, Download, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionLabel";
import { BuyButton } from "@/components/ui/BuyButton";
import { INFOPRODUCTOS } from "@/lib/infoproductos";
import { formatPrice } from "@/lib/utils";

/** Guías y cursos que se pagan online. Sin productos cargados, no aparece. */
export function Infoproductos() {
  if (INFOPRODUCTOS.length === 0) return null;

  return (
    <section id="guias-y-cursos" className="section scroll-mt-16">
      <Container size="wide">
        <Reveal>
          <SectionTitle
            eyebrow="Guías y cursos"
            eyebrowVariant="amber"
            title="Para empezar hoy, desde tu casa."
            subtitle="Pagás con Mercado Pago y accedés en el momento."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INFOPRODUCTOS.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.04}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-paper">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  {p.highlight && (
                    <span className="absolute left-3 top-3 rounded-full bg-brand-amber px-3 py-1 text-xs font-semibold text-brand-ink">
                      {p.highlight}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-brand-slate">
                    {p.tipo === "pdf" ? (
                      <Download className="h-3.5 w-3.5" />
                    ) : (
                      <PlayCircle className="h-3.5 w-3.5" />
                    )}
                    {p.tipo === "pdf" ? "PDF para descargar" : "Curso en video"}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-brand-ink">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                    {p.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {p.incluye.map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-brand-slate"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-amberDark" />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <p className="mb-3 text-2xl font-semibold text-brand-ink">
                      {formatPrice(p.price)}
                    </p>
                    <BuyButton id={p.id} name={p.name} price={p.price} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
