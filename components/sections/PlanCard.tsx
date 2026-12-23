import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

export type PlanCardData = {
  slug: string;
  title: string;
  resumen: string;
  duracion: string;
  src: string;
};

export function PlanCard({ plan }: { plan: PlanCardData }) {
  return (
    <Link
      href={`/blog/${plan.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-brand-line">
        <Image
          src={plan.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug text-brand-ink">
          {plan.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-slate">
          {plan.resumen}
        </p>
        <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-brand-slate">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          {plan.duracion}
        </p>
      </div>
    </Link>
  );
}
