import type { Metadata } from "next";
import { Clock, Download, MessageCircle, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AutoRefresh } from "@/components/ui/AutoRefresh";
import { buildWhatsAppLink } from "@/lib/constants";
import { consultarCompra, type EstadoCompra } from "@/lib/mercadopago";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tu compra",
  robots: { index: false, follow: false },
  // La dirección de esta página es la llave de la compra: no la compartimos.
  referrer: "no-referrer",
};

type Props = {
  searchParams: { [key: string]: string | string[] | undefined };
};

const uno = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function GraciasPage({ searchParams }: Props) {
  const ref = uno(searchParams.ref);
  const paymentId = uno(searchParams.payment_id);

  let compra: EstadoCompra | { estado: "error" };
  try {
    compra = await consultarCompra(ref, paymentId);
  } catch (err) {
    console.error("[gracias]", err);
    compra = { estado: "error" };
  }

  const nombre = "producto" in compra ? compra.producto.name : null;
  const ayuda = buildWhatsAppLink(
    `Hola! Compré ${nombre ? `"${nombre}"` : "en la tienda"} y necesito una mano con el acceso.${
      compra.estado === "aprobado" ? ` Pago N° ${compra.pagoId}.` : ""
    }`
  );

  if (compra.estado === "aprobado") {
    const { producto, pagoId } = compra;
    const qs = new URLSearchParams({ ref: ref!, payment_id: String(pagoId) });
    return (
      <Aviso
        titulo="¡Gracias! Ya es tuyo."
        texto={
          producto.tipo === "pdf"
            ? `Tu pago está confirmado. Descargá "${producto.name}" con el botón.`
            : `Tu pago está confirmado. Entrá a "${producto.name}" con el botón.`
        }
        nota="Guardá esta página en favoritos: con esta misma dirección podés volver a entrar cuando quieras."
        ayuda={ayuda}
      >
        {uno(searchParams.error) === "entrega" && (
          <p role="alert" className="text-sm font-medium text-brand-ink">
            No pudimos entregarte el material recién. Probá de nuevo y, si sigue
            igual, escribinos: tu pago está registrado con el N° {pagoId}.
          </p>
        )}
        {/* Enlace común: <Link> precargaría la descarga */}
        <a href={`/api/descarga?${qs}`} className="btn-amber">
          {producto.tipo === "pdf" ? (
            <Download className="h-4 w-4" />
          ) : (
            <PlayCircle className="h-4 w-4" />
          )}
          {producto.tipo === "pdf" ? "Descargar PDF" : "Entrar al curso"}
        </a>
      </Aviso>
    );
  }

  if (compra.estado === "pendiente" || compra.estado === "sin-pago") {
    return (
      <Aviso
        titulo={
          compra.estado === "pendiente"
            ? "Tu pago está en proceso."
            : "Todavía no vemos tu pago."
        }
        texto="Apenas Mercado Pago lo confirme, acá mismo aparece el botón para acceder. Si pagaste en efectivo, puede tardar un poco más."
        nota="Guardá esta página en favoritos y volvé a entrar más tarde: se actualiza sola."
        ayuda={ayuda}
      >
        <AutoRefresh />
        <p className="flex items-center gap-2 text-sm text-brand-slate">
          <Clock className="h-4 w-4" />
          Revisando el pago…
        </p>
        {compra.estado === "sin-pago" && (
          <Button href="/tienda#guias-y-cursos" variant="ghost">
            Volver a la tienda
          </Button>
        )}
      </Aviso>
    );
  }

  if (compra.estado === "rechazado") {
    return (
      <Aviso
        titulo="El pago no se completó."
        texto="Mercado Pago no lo aprobó. Podés intentar de nuevo con otro medio de pago."
        ayuda={ayuda}
      >
        <Button href="/tienda#guias-y-cursos" variant="amber">
          Intentar de nuevo
        </Button>
      </Aviso>
    );
  }

  return (
    <Aviso
      titulo={
        compra.estado === "error"
          ? "No pudimos consultar tu pago."
          : "No encontramos esa compra."
      }
      texto={
        compra.estado === "error"
          ? "Es un problema nuestro, no de tu pago. Actualizá la página en unos minutos o escribinos."
          : "Puede que la dirección esté incompleta. Si ya pagaste, escribinos y te pasamos el acceso."
      }
      ayuda={ayuda}
    >
      <Button href="/tienda" variant="ghost">
        Volver a la tienda
      </Button>
    </Aviso>
  );
}

function Aviso({
  titulo,
  texto,
  nota,
  ayuda,
  children,
}: {
  titulo: string;
  texto: string;
  nota?: string;
  ayuda: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <Container size="tight">
        <h1 className="text-display-xl text-brand-ink">{titulo}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-slate sm:text-lg">
          {texto}
        </p>
        <div className="mt-8 flex flex-col items-start gap-4">{children}</div>
        {nota && (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-brand-slate">
            {nota}
          </p>
        )}
        <a
          href={ayuda}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand-ink underline underline-offset-4"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          ¿Algún problema? Escribinos por WhatsApp
        </a>
      </Container>
    </section>
  );
}
