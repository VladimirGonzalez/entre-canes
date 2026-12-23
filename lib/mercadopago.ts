import "server-only";
import { randomUUID } from "crypto";
import { SITE } from "@/lib/constants";
import { getInfoproducto, type Infoproducto } from "@/lib/infoproductos";

// ============================================================
// Mercado Pago — Checkout Pro (API de Preferencias), sin SDK.
// ------------------------------------------------------------
// No hay base de datos: cada compra lleva una referencia única e
// imposible de adivinar (external_reference), y el acceso se decide
// siempre preguntándole a Mercado Pago por esa referencia. Nunca se
// confía en lo que diga la URL de vuelta.
// Si un pago se devuelve, el acceso se corta solo.
// ============================================================

const API = "https://api.mercadopago.com";

/** 32 caracteres al azar + "_" + id del producto (máximo 64 para MP) */
const REF_REGEX = /^[0-9a-f]{32}_([a-z0-9-]{1,31})$/;

type Payment = {
  id: number;
  status: string;
  external_reference: string | null;
};

export type EstadoCompra =
  | { estado: "aprobado"; producto: Infoproducto; pagoId: number }
  | { estado: "pendiente"; producto: Infoproducto }
  | { estado: "rechazado"; producto: Infoproducto }
  | { estado: "sin-pago"; producto: Infoproducto }
  | { estado: "invalido" };

async function mp<T>(path: string, init?: RequestInit): Promise<T> {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) throw new Error("Falta MERCADOPAGO_ACCESS_TOKEN");
  const res = await fetch(`${API}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`Mercado Pago respondió ${res.status} en ${path.split("?")[0]}`);
  }
  return (await res.json()) as T;
}

/** Crea el checkout y devuelve la URL de pago de Mercado Pago */
export async function crearCheckout(producto: Infoproducto, origin: string) {
  const ref = `${randomUUID().replace(/-/g, "")}_${producto.id}`;
  const vuelta = `${origin}/tienda/gracias?ref=${ref}`;
  const https = origin.startsWith("https://");

  const pref = await mp<{ init_point: string }>("/checkout/preferences", {
    method: "POST",
    body: JSON.stringify({
      items: [
        {
          id: producto.id,
          title: `${producto.name} — ${SITE.name}`,
          quantity: 1,
          currency_id: "ARS",
          unit_price: producto.price,
        },
      ],
      external_reference: ref,
      statement_descriptor: "ENTRECANES",
      // Mercado Pago descarta las URLs sin https (por ejemplo, localhost)
      ...(https && {
        back_urls: { success: vuelta, pending: vuelta, failure: vuelta },
        auto_return: "approved",
      }),
    }),
  });
  return pref.init_point;
}

/** Consulta en Mercado Pago cómo está la compra de esa referencia */
export async function consultarCompra(
  ref: string | undefined,
  paymentId?: string
): Promise<EstadoCompra> {
  const producto = getInfoproducto(ref?.match(REF_REGEX)?.[1] ?? "");
  if (!ref || !producto) return { estado: "invalido" };

  const pagos: Payment[] = [];

  // Recién pagado, el pago puede tardar en aparecer en la búsqueda:
  // si la vuelta trae el id, lo pedimos directo.
  if (paymentId && /^\d{1,20}$/.test(paymentId)) {
    try {
      pagos.push(await mp<Payment>(`/v1/payments/${paymentId}`));
    } catch {
      // Id inexistente o de otra cuenta: seguimos con la búsqueda.
    }
  }
  if (!pagos.some((p) => p.external_reference === ref && p.status === "approved")) {
    const { results } = await mp<{ results: Payment[] }>(
      `/v1/payments/search?sort=date_created&criteria=desc&external_reference=${ref}`
    );
    pagos.push(...results);
  }

  // El filtro es la verificación: solo cuentan pagos de ESTA referencia.
  const propios = pagos.filter((p) => p.external_reference === ref);
  const aprobado = propios.find((p) => p.status === "approved");
  if (aprobado) return { estado: "aprobado", producto, pagoId: aprobado.id };
  if (
    propios.some((p) =>
      ["pending", "in_process", "authorized"].includes(p.status)
    )
  )
    return { estado: "pendiente", producto };
  if (propios.length > 0) return { estado: "rechazado", producto };
  return { estado: "sin-pago", producto };
}
