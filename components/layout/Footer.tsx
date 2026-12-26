import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Mail, Phone, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  CONTACT,
  DEVELOPER,
  SITE,
  SOCIAL,
  buildWhatsAppLink,
  WHATSAPP_MESSAGES,
  SERVICES,
  GROOMING_CONTACT,
  buildGroomingWhatsAppLink,
  GIC_ENABLED,
} from "@/lib/constants";
import { ZONAS } from "@/lib/zonas";
import { CAMPANA } from "@/lib/campana";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-brand-line bg-white">
      {/* Abajo de lg, el margen inferior deja lugar para la barra fija (StickyMobileCTA)
          y, en celular, para el globito de WhatsAppFloat: si no, tapan el crédito */}
      <Container
        size="wide"
        className="pb-[calc(9rem+env(safe-area-inset-bottom))] pt-14 sm:pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:pt-16 lg:pb-16"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-brand-line">
                <Image
                  src="/logo.png"
                  alt="Entre Canes"
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                />
              </span>
              <span className="text-base font-semibold tracking-tight text-brand-ink">
                {SITE.name}
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-slate">
              Adiestramiento canino basado en técnicas de modificación de
              conducta y obediencia en positivo. Trabajamos ayudando a las
              familias a recuperar la convivencia con su perro de una manera
              clara, respetuosa y sostenible.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-slate">
              Nuestra postura se basa en la evidencia científica actual, que
              demuestra de forma consistente que los métodos aversivos pueden
              generar estrés, miedo y afectar el vínculo entre las personas y
              sus perros, mientras que los métodos basados en recompensas y
              aprendizaje cooperativo son más seguros, eficaces y generan
              cambios más estables en el tiempo.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-slate">
              Estas técnicas son estudiadas y recomendadas por organizaciones
              dedicadas al comportamiento animal como la{" "}
              <span className="font-medium text-brand-ink">
                American Veterinary Society of Animal Behavior (AVSAB)
              </span>
              , fundada en 1976 en Estados Unidos, que publica investigaciones
              y guías sobre educación canina y bienestar animal.
            </p>
            <div className="mt-3 flex flex-col gap-1 text-xs text-brand-slate">
              <span className="font-semibold text-brand-ink">
                Publicaciones oficiales:
              </span>
              <a
                href="https://avsab.org/resources/position-statements/"
                target="_blank"
                rel="noopener noreferrer"
                className="break-all underline decoration-brand-line underline-offset-2 transition-colors hover:text-brand-ink hover:decoration-brand-ink"
              >
                avsab.org/resources/position-statements
              </a>
              <a
                href="https://avsab.org/wp-content/uploads/2021/08/AVSAB-Humane-Dog-Training-Position-Statement-2021.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="break-words underline decoration-brand-line underline-offset-2 transition-colors hover:text-brand-ink hover:decoration-brand-ink"
              >
                AVSAB Humane Dog Training Position Statement (PDF)
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={buildWhatsAppLink(WHATSAPP_MESSAGES.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-line px-3 py-1.5 text-xs font-medium text-brand-ink transition-colors hover:border-brand-ink"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-line px-3 py-1.5 text-xs font-medium text-brand-ink transition-colors hover:border-brand-ink"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-line px-3 py-1.5 text-xs font-medium text-brand-ink transition-colors hover:border-brand-ink"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-mist">
              Servicios
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/servicios#${s.slug}`}
                    className="text-brand-slate transition-colors hover:text-brand-ink"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              {GIC_ENABLED && (
                <li>
                  <Link
                    href="/gic"
                    className="text-brand-slate transition-colors hover:text-brand-ink"
                  >
                    Grupos GIC — Interacción canina
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/peluqueria"
                  className="text-brand-slate transition-colors hover:text-brand-ink"
                >
                  Peluquería canina
                </Link>
              </li>
              <li>
                <Link
                  href="/tienda"
                  className="text-brand-slate transition-colors hover:text-brand-ink"
                >
                  Tienda
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-mist">
              Empresa
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/sobre-nosotros" className="text-brand-slate transition-colors hover:text-brand-ink">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href={CAMPANA.path} className="text-brand-slate transition-colors hover:text-brand-ink">
                  {CAMPANA.name}
                </Link>
              </li>
              <li>
                <Link href="/resultados" className="text-brand-slate transition-colors hover:text-brand-ink">
                  Resultados
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-brand-slate transition-colors hover:text-brand-ink">
                  Blog: planes gratis
                </Link>
              </li>
              <li>
                <Link href="/zonas" className="text-brand-slate transition-colors hover:text-brand-ink">
                  Zonas de cobertura
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-brand-slate transition-colors hover:text-brand-ink">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto directo */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-mist">
              Contacto
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-slate transition-colors hover:text-brand-ink"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={buildGroomingWhatsAppLink(WHATSAPP_MESSAGES.peluqueria)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-slate transition-colors hover:text-brand-ink"
                  aria-label={`WhatsApp de peluquería canina: ${GROOMING_CONTACT.phone}`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp peluquería
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2 text-brand-slate transition-colors hover:text-brand-ink"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-2 text-brand-slate transition-colors hover:text-brand-ink"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-brand-mist">{SITE.city}</p>
          </div>
        </div>

        {/* Zonas de cobertura (SEO local + interlinking) */}
        <div className="mt-12 border-t border-brand-line pt-8">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-mist">
            Adiestramiento canino a domicilio en
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-brand-slate">
            {ZONAS.map((z, idx) => (
              <span key={z.slug}>
                <Link
                  href={`/zonas/${z.slug}`}
                  className="transition-colors hover:text-brand-ink hover:underline"
                >
                  {z.name}
                </Link>
                {idx < ZONAS.length - 1 && <span aria-hidden> · </span>}
              </span>
            ))}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-brand-line pt-6 text-xs text-brand-mist sm:flex-row sm:items-center sm:justify-between">
          {/* El crédito va a la izquierda: el botón flotante de WhatsApp tapa la derecha */}
          <div className="flex flex-col items-start gap-4 sm:gap-2 lg:flex-row lg:items-center lg:gap-6">
            <p>© {year} {SITE.name}. Todos los derechos reservados.</p>
            <a
              href={DEVELOPER.url}
              target="_blank"
              rel="noopener"
              className="-my-2 inline-flex items-center gap-2 py-2 text-brand-slate transition-colors hover:text-brand-ink"
            >
              Desarrollado por
              <Image
                src={DEVELOPER.logo}
                alt={DEVELOPER.name}
                width={114}
                height={16}
                className="h-4 w-auto"
              />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>
          <p>
            Hecho con foco en perros felices y dueños tranquilos.
          </p>
        </div>
      </Container>
    </footer>
  );
}
