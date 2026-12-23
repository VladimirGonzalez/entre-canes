import type { CategoriaId, Plan } from "./tipos";
import { CACHORROS } from "./cachorros";
import { PASEO } from "./paseo";
import { CASA } from "./casa";
import { MIEDOS } from "./miedos";
import { DELICADOS } from "./delicados";
import { FAMILIA } from "./familia";
import { FOTOS } from "./fotos";

export type { CategoriaId, Etapa, Foto, Plan } from "./tipos";

export const CATEGORIAS: { id: CategoriaId; label: string; intro: string }[] = [
  {
    id: "cachorros",
    label: "Cachorros y adolescentes",
    intro: "Para arrancar bien, y para cuando parece que se olvidó de todo.",
  },
  {
    id: "paseo",
    label: "En la calle",
    intro: "Para volver a salir con ganas.",
  },
  {
    id: "casa",
    label: "En casa",
    intro: "Para convivir más tranquilos, vecinos incluidos.",
  },
  {
    id: "miedos",
    label: "Miedos y ansiedad",
    intro: "Para acompañarlo cuando algo lo supera.",
  },
  {
    id: "delicados",
    label: "Situaciones delicadas",
    intro: "Para dar los primeros pasos con seguridad.",
  },
  {
    id: "familia",
    label: "Familia y etapas",
    intro: "Para los cambios grandes: llegadas, encuentros y canas.",
  },
];

export const PLANES: Plan[] = [
  ...CACHORROS,
  ...PASEO,
  ...CASA,
  ...MIEDOS,
  ...DELICADOS,
  ...FAMILIA,
];

export function getPlan(slug: string): Plan | undefined {
  return PLANES.find((p) => p.slug === slug);
}

export function getCategoria(id: CategoriaId) {
  return CATEGORIAS.find((c) => c.id === id)!;
}

export function getFoto(slug: string) {
  const foto = FOTOS[slug];
  if (!foto) throw new Error(`Falta la foto de "${slug}" en lib/blog/fotos.ts`);
  return { ...foto, src: `/blog/${slug}.webp` };
}

/** Planes que el texto menciona: van primero en "Seguí leyendo" */
const MENCIONADOS: Record<string, string[]> = {
  "perro-come-cosas-de-la-calle": ["acostumbrar-perro-al-bozal"],
  "perro-salta-a-las-visitas": ["miedo-a-personas-desconocidas"],
  "perro-destruye-cosas": ["ansiedad-por-separacion"],
  "perro-ladra-en-el-balcon-o-patio": ["ansiedad-por-separacion"],
  "perro-pide-comida-en-la-mesa": ["perro-grune-cuando-come"],
  "miedo-al-veterinario": ["acostumbrar-perro-al-bozal"],
};

export function planesRelacionados(plan: Plan, max = 3): Plan[] {
  const mencionados = (MENCIONADOS[plan.slug] ?? []).map((s) => getPlan(s)!);
  const mismos = PLANES.filter((p) => p.categoria === plan.categoria);
  const i = mismos.findIndex((p) => p.slug === plan.slug);
  // Los siguientes de la categoría, dando la vuelta: todos reciben enlaces.
  return [...mencionados, ...mismos.slice(i + 1), ...mismos.slice(0, i)].slice(
    0,
    max
  );
}
