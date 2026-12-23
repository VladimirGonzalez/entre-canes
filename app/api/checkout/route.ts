import { NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/lib/constants";
import { getInfoproducto } from "@/lib/infoproductos";
import { crearCheckout } from "@/lib/mercadopago";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { id?: unknown } | null;
  const producto =
    typeof body?.id === "string" ? getInfoproducto(body.id) : undefined;
  if (!producto) {
    return NextResponse.json({ error: "Producto inexistente" }, { status: 404 });
  }

  // En producción se vuelve siempre al dominio oficial; en previews y en
  // local, a la misma dirección desde la que se compró.
  const origin =
    process.env.VERCEL_ENV === "production" ? SITE.url : req.nextUrl.origin;

  try {
    return NextResponse.json({ url: await crearCheckout(producto, origin) });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json(
      { error: "No pudimos abrir el pago" },
      { status: 502 }
    );
  }
}
