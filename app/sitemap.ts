import type { MetadataRoute } from "next";
import { SITE, GIC_ENABLED } from "@/lib/constants";
import { ZONAS } from "@/lib/zonas";
import { PLANES } from "@/lib/blog";
import { CAMPANA } from "@/lib/campana";

const isDetailPage = (path: string) =>
  path.startsWith("/zonas/") ||
  path.startsWith("/peluqueria/") ||
  path.startsWith("/blog/");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const routes = [
    "",
    "/servicios",
    "/peluqueria",
    ...(GIC_ENABLED ? ["/gic"] : []),
    "/tienda",
    CAMPANA.path,
    "/sobre-nosotros",
    "/resultados",
    "/contacto",
    "/zonas",
    "/blog",
    ...PLANES.map((p) => `/blog/${p.slug}`),
    ...ZONAS.map((z) => `/zonas/${z.slug}`),
    ...ZONAS.map((z) => `/peluqueria/${z.slug}`),
  ];
  const now = new Date();
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: isDetailPage(path) ? "monthly" : "weekly",
    priority: path === "" ? 1 : isDetailPage(path) ? 0.7 : 0.8,
  }));
}
