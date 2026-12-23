// ============================================================
// Entre Canes — Infoproductos (guías PDF y cursos en video)
// ------------------------------------------------------------
// Se pagan con Mercado Pago y se entregan solos: la persona paga,
// vuelve a /tienda/gracias y ahí aparece el botón de acceso.
//
// Con la lista vacía, la sección no se muestra en la tienda.
//
// OJO: este repo es PÚBLICO. Acá va solo la ficha de venta.
//   - PDF:   el archivo se sube al Blob PRIVADO de Vercel como
//            infoproductos/<id>.pdf  (nunca a /public ni al repo).
//   - Curso: el link va en la variable de entorno que indique
//            `accesoEnv` (nunca escrito acá).
// ============================================================

type InfoproductoBase = {
  /** Solo minúsculas, números y guiones. Máximo 31 caracteres. */
  id: string;
  name: string;
  /** Precio final en pesos argentinos */
  price: number;
  description: string;
  /** Lo que incluye, en frases cortas */
  incluye: string[];
  /** Portada en /public/infoproductos */
  image: string;
  highlight?: string;
};

export type Infoproducto = InfoproductoBase &
  (
    | { tipo: "pdf" }
    | {
        tipo: "curso";
        /** Nombre de la variable de entorno que tiene el link del curso */
        accesoEnv: string;
      }
  );

export const INFOPRODUCTOS: Infoproducto[] = [
  // Ejemplo:
  // {
  //   id: "guia-cachorros",
  //   tipo: "pdf",
  //   name: "Guía de cachorros",
  //   price: 12000,
  //   description: "...",
  //   incluye: ["PDF de 40 páginas", "Planilla semanal"],
  //   image: "/infoproductos/guia-cachorros.jpg",
  // },
];

export function getInfoproducto(id: string): Infoproducto | undefined {
  return INFOPRODUCTOS.find((p) => p.id === id);
}
