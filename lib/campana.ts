// ============================================================
// Entre Canes — Campaña solidaria "Unidos por Ellos"
// ------------------------------------------------------------
// Vive en /unidos-por-ellos. Los datos de la inundación llevan
// fecha y fuente a propósito: si se actualizan, cambiar las dos.
//
// TODO (completar cuando esté):
//   - Dirección y horarios para acercar donaciones (hoy, por WhatsApp).
// ============================================================
import { SITE, buildWhatsAppLink } from "@/lib/constants";

export const CAMPANA = {
  path: "/unidos-por-ellos",
  name: "Unidos por Ellos",
  /** Novedad en la portada del inicio. En false vuelve la foto de siempre */
  enInicio: true,
  url: `${SITE.url}/unidos-por-ellos`,
  destino: "Corrientes",
  salida: "10 de enero",
  /** La misma fecha, para la cuenta regresiva de la portada */
  salidaISO: "2027-01-10",
  cuenta: {
    alias: "ENTRECANES1",
    titular: "Agustín Ángel Fernández",
    cuit: "20-42567535-5",
  },
  necesitamos: ["Alimento", "Pipetas para pulgas y garrapatas", "Curabicheras"],
};

export const CAMPANA_MESSAGES = {
  general: "Hola! Quiero sumarme a Unidos por Ellos 🐾",
  donacion:
    "Hola! Quiero acercar una donación para Unidos por Ellos. ¿Dónde y cuándo la puedo llevar?",
  aporte:
    "Hola! Hice un aporte para Unidos por Ellos. Te paso el comprobante:",
  consulta:
    "Hola! Antes de donar para Unidos por Ellos, quería hacerles una consulta:",
  punto:
    "Hola! Quiero sumarme como punto de recolección de Unidos por Ellos. Mi local o espacio está en:",
};

export const CAMPANA_SHARE_TEXT =
  "Cientos de perros están luchando por sobrevivir a las inundaciones en Corrientes. Entre Canes junta donaciones y se las lleva. Sumate a Unidos por Ellos:";

/** En la campaña, los botones de WhatsApp del sitio hablan de la campaña */
export function isCampanaPath(pathname: string | null) {
  return pathname === CAMPANA.path;
}

export const campanaWhatsAppLink = (
  message: keyof typeof CAMPANA_MESSAGES = "general"
) => buildWhatsAppLink(CAMPANA_MESSAGES[message]);

/** Agustín cuenta la campaña. Trae los subtítulos grabados en la imagen */
export const VIDEO_AGUSTIN = {
  src: "/campana/agustin.mp4",
  poster: "/campana/agustin-portada.webp",
  /** El mismo video en el canal de Entre Canes: se usa en el inicio */
  youtubeId: "-zddkYp4X2k",
  duracion: "1:21",
};

/** Video propio del servidor: TN autorizó su uso para esta campaña */
export const VIDEO_TN = {
  src: "/campana/corrientes-tn.mp4",
  poster: "/campana/corrientes-tn.webp",
  captions: "/campana/corrientes-tn.vtt",
  source: "https://www.facebook.com/reel/1186455137266431/",
};

/** Insertado desde YouTube: no copiamos el archivo, los derechos son de terceros */
export const VIDEO_PERROS = {
  youtubeId: "uSxCrXx6C_c",
  title: "Prefectura rescata en lancha a una manada de perros en Paso de la Patria",
  source: "https://www.youtube.com/shorts/uSxCrXx6C_c",
};

/** Cuadro del mismo video, para la portada. Lleva el crédito a la vista */
export const FOTO_RESCATE = {
  src: "/campana/rescate.webp",
  alt: "Perros rescatados de la inundación, a salvo arriba de una lancha en Paso de la Patria",
  credito: "Imagen: Prefectura Naval, vía Canal 26",
};

/** Altura del río Paraná en Paso de la Patria, en metros */
export const RIO = {
  min: 6.5,
  max: 9,
  actual: { m: 8.72, label: "El río, el 26 de diciembre" },
  marcas: [
    { m: 8.5, label: "Lo que aguantaban las defensas" },
    { m: 7, label: "Nivel de evacuación" },
  ],
};
