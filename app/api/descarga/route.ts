import { NextResponse, type NextRequest } from "next/server";
import { get } from "@vercel/blob";
import { consultarCompra } from "@/lib/mercadopago";

export const dynamic = "force-dynamic";

/** Entrega el PDF o el link del curso, solo si el pago está aprobado. */
export async function GET(req: NextRequest) {
  const ref = req.nextUrl.searchParams.get("ref") ?? undefined;
  const paymentId = req.nextUrl.searchParams.get("payment_id") ?? undefined;

  const volver = () => {
    const url = new URL("/tienda/gracias", req.nextUrl.origin);
    if (ref) url.searchParams.set("ref", ref);
    url.searchParams.set("error", "entrega");
    return NextResponse.redirect(url, 303);
  };

  try {
    const compra = await consultarCompra(ref, paymentId);
    if (compra.estado !== "aprobado") {
      return NextResponse.json({ error: "Pago no confirmado" }, { status: 403 });
    }
    const { producto } = compra;

    if (producto.tipo === "curso") {
      const link = process.env[producto.accesoEnv];
      if (!link) throw new Error(`Falta la variable ${producto.accesoEnv}`);
      return NextResponse.redirect(link, 303);
    }

    const archivo = await get(`infoproductos/${producto.id}.pdf`, {
      access: "private",
    });
    if (!archivo || archivo.statusCode !== 200) {
      throw new Error(`No está el PDF de ${producto.id} en el Blob`);
    }
    return new NextResponse(archivo.stream, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${producto.id}-entre-canes.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("[descarga]", err);
    return volver();
  }
}
