"use client";

import { formatCategoryLabel } from "@/lib/formatCategoryLabel";

export type ServiceTableRow = {
  id: number;
  title: string;
  description?: string | null;
  price_estimate?: string | null;
  category: string;
};

type Props = {
  rows: ServiceTableRow[];
  /** Booking preview shows fewer rows; Services page shows all */
  limit?: number;
};

export function ServicesTable({ rows, limit }: Props) {
  const data = limit !== undefined ? rows.slice(0, limit) : rows;

  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-deep/10 bg-white/95 shadow-card ring-1 ring-white/60">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-brand-deep/20 bg-brand-deep text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-mint">
            <th scope="col" className="whitespace-nowrap px-4 py-3">
              Service
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-3">
              Category
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-3">
              Price (est.)
            </th>
            <th scope="col" className="hidden min-w-[12rem] px-4 py-3 md:table-cell">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((s) => {
            const cat = formatCategoryLabel(s.category) || s.category || "—";
            const price = s.price_estimate?.trim() || "—";
            const desc = s.description?.trim() || "—";
            return (
              <tr
                key={s.id}
                className="border-b border-brand-mint/40 last:border-b-0 odd:bg-white even:bg-brand-mint/15 hover:bg-brand-mint/35"
              >
                <td className="max-w-[14rem] px-4 py-3 font-medium text-brand-ink">{s.title}</td>
                <td className="whitespace-nowrap px-4 py-3 text-brand-deep">{cat}</td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-brand-deep">{price}</td>
                <td className="hidden max-w-md px-4 py-3 text-xs leading-relaxed text-brand-deep/90 md:table-cell">
                  <span className="line-clamp-3">{desc}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
