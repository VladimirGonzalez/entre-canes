"use client";

import { useEffect, useState } from "react";
import { CAMPANA } from "@/lib/campana";

/** Días que faltan para salir, contados con la fecha de Argentina. */
function diasParaSalir() {
  const hoy = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date());
  return Math.round(
    (Date.parse(CAMPANA.salidaISO) - Date.parse(hoy)) / 86_400_000
  );
}

/**
 * "Faltan N días" para el viaje. Las páginas quedan cacheadas, así que los
 * días se cuentan en el navegador; hasta entonces muestra la fecha.
 */
export function useCuentaCampana() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => setDias(diasParaSalir()), []);

  if (dias === null || dias < 0) return `El ${CAMPANA.salida}`;
  if (dias === 0) return "Hoy";
  return dias === 1 ? "Falta 1 día" : `Faltan ${dias} días`;
}
