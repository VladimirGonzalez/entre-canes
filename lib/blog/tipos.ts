// ============================================================
// Entre Canes — Blog: planes gratis por caso
// ------------------------------------------------------------
// Enfoque de TODO el contenido:
//   - 100% en positivo: sin correcciones, retos, tirones ni
//     "obediencia". Se trabaja con entorno, refuerzo y elección.
//   - Primero la persona: cada plan abre entendiendo lo que vive
//     (teEntendemos) y después explica qué le pasa al perro.
// Para sumar un plan: agregarlo en el archivo de su categoría y
// cargar su foto en fotos.ts. La página y el sitemap salen solos.
// ============================================================

export type CategoriaId =
  | "cachorros"
  | "paseo"
  | "casa"
  | "miedos"
  | "delicados"
  | "familia";

export type Etapa = {
  titulo: string;
  /** Ej: "Días 1 a 3" */
  cuando: string;
  pasos: string[];
  /** Cómo saber que se puede pasar a la etapa siguiente */
  listo: string;
};

export type Plan = {
  slug: string;
  title: string;
  /** Tarjeta y meta description */
  resumen: string;
  categoria: CategoriaId;
  duracion: string;
  /** Empatía con la persona, antes que nada */
  teEntendemos: string[];
  /** Qué le está pasando al perro */
  quePasa: string[];
  necesitas: string[];
  etapas: Etapa[];
  dudas: { q: string; a: string }[];
  /** Cuándo conviene sumar a un profesional o al veterinario */
  pediAyuda: string;
};

export type Foto = {
  alt: string;
  autor: string;
  fuente: "Pexels" | "Pixabay";
  /** Página de la foto, para el crédito */
  url: string;
};
