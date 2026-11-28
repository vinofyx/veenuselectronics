import { MapPin } from "lucide-react";
import type { ServiceArea } from "@/config/service-areas";

/** Responsive grid of the confirmed service localities. Plain text: there are no per-locality pages. */
export function ServiceAreaList({ areas, className = "grid-cols-2 max-[339px]:grid-cols-1 sm:grid-cols-3 lg:grid-cols-5" }: { areas: ServiceArea[]; className?: string }) {
  return (
    <ul id="service-areas" className={`grid gap-2.5 sm:gap-3 ${className}`} aria-label="Service areas">
      {areas.map((a) => (
        <li key={a.id} className="flex min-h-[48px] items-center gap-2.5 rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-[14.5px] font-semibold text-brand-800">
          <MapPin className="h-4 w-4 shrink-0 text-accent-600 max-[399px]:hidden" aria-hidden />
          <span className="min-w-0">{a.area_name}</span>
        </li>
      ))}
    </ul>
  );
}
