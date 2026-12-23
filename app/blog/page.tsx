import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BlogExplorer } from "@/components/sections/BlogExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CATEGORIAS, PLANES, getFoto } from "@/lib/blog";
import { agendaMonth } from "@/lib/agenda";

// El mes de agenda viaja en el HTML: lo regeneramos cada hora.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Blog: ${PLANES.length} planes gratis para ayudar a tu perro`,
  description:
    "Planes paso a paso, gratis y 100% en positivo: tirones de correa, ladridos, miedos, cachorros, ansiedad por separación y más. Para entender a tu perro y acompañarlo.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const grupos = CATEGORIAS.map((c) => ({
    ...c,
    planes: PLANES.filter((p) => p.categoria === c.id).map((p) => ({
      slug: p.slug,
      title: p.title,
      resumen: p.resumen,
      duracion: p.duracion,
      src: getFoto(p.slug).src,
    })),
  }));

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[400px] bg-radial-spot"
        />
        <Container size="wide">
          <Reveal>
            <h1 className="max-w-4xl text-display-xl text-brand-ink">
              Lo que te pasa con tu perro tiene explicación. Te damos una mano.
            </h1>
            <p className="mb-8 mt-5 max-w-2xl text-base leading-relaxed text-brand-slate sm:text-lg">
              {PLANES.length} planes gratis para hacer en casa, uno por cada
              situación. Todos en positivo: primero entendemos qué siente, y
              desde ahí lo ayudamos.
            </p>
          </Reveal>
          <BlogExplorer grupos={grupos} />
        </Container>
      </section>
      <FinalCTA initialMonth={agendaMonth()} />
    </>
  );
}
