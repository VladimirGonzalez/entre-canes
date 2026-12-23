"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { PlanCard, type PlanCardData } from "@/components/sections/PlanCard";

type Grupo = {
  id: string;
  label: string;
  intro: string;
  planes: PlanCardData[];
};

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Buscador + planes agrupados por tema. Sin JS se ven todos igual. */
export function BlogExplorer({ grupos }: { grupos: Grupo[] }) {
  const [busqueda, setBusqueda] = useState("");
  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean);

  const visibles = grupos
    .map((g) => ({
      ...g,
      planes: g.planes.filter((p) => {
        const texto = normalizar(`${p.title} ${p.resumen} ${g.label}`);
        return palabras.every((w) => texto.includes(w));
      }),
    }))
    .filter((g) => g.planes.length > 0);
  const total = visibles.reduce((n, g) => n + g.planes.length, 0);

  return (
    <>
      <div className="relative max-w-xl">
        <label htmlFor="buscar-plan" className="sr-only">
          Buscar un plan
        </label>
        <Search
          aria-hidden
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-slate"
        />
        <input
          id="buscar-plan"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="¿Qué les está pasando? Ej: ladra, correa, miedo"
          className="w-full rounded-full border border-brand-line bg-white py-3.5 pl-12 pr-5 text-base text-brand-ink placeholder:text-brand-slate focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-amber/60"
        />
      </div>

      {palabras.length === 0 ? (
        <nav aria-label="Temas" className="mt-5 flex flex-wrap gap-2">
          {grupos.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-medium text-brand-ink transition-colors hover:border-brand-ink"
            >
              {g.label}
            </a>
          ))}
        </nav>
      ) : (
        <p aria-live="polite" className="mt-5 text-sm text-brand-slate">
          {total === 0
            ? "No encontramos un plan con esas palabras. Probá con otra o contanos tu caso por WhatsApp."
            : `${total} ${total === 1 ? "plan" : "planes"}`}
        </p>
      )}

      {visibles.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-20 pt-14">
          <h2 className="text-display-md text-brand-ink">{g.label}</h2>
          <p className="mt-2 text-base text-brand-slate">{g.intro}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.planes.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
