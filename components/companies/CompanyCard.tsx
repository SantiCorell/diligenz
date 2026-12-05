"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { CompanyMock } from "@/lib/mock-companies";
import { formatEuroAmount, formatEuroAmountFromString, formatEuroRange } from "@/lib/format-financial";
import { ccaaLabel } from "@/lib/spain-ccaa";
import { getSectorVisual } from "@/lib/sector-visual";
import CompanyFavoriteButton from "@/components/companies/CompanyFavoriteButton";

type Props = {
  company: CompanyMock;
  isLoggedIn?: boolean;
  isFavorite?: boolean;
  /** Versión más compacta para carruseles */
  compact?: boolean;
  ctaLabel?: string;
  /** Bloque extra dentro de la misma ficha, bajo las acciones. */
  footer?: ReactNode;
};

function MetricCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <span className="block text-[11px] font-medium leading-tight text-slate-600 sm:text-xs">
        {label}
      </span>
      <b className="mt-0.5 block truncate text-sm font-extrabold tracking-tight text-[var(--brand-dark)] sm:text-[15px]">
        {value}
      </b>
    </div>
  );
}

function filledMoney(...candidates: Array<string | number | null | undefined>): string | null {
  for (const raw of candidates) {
    if (raw == null) continue;
    const text = String(raw).trim();
    if (!text || text === "—" || text === "-") continue;
    const formatted = formatEuroAmountFromString(text);
    if (formatted && formatted !== "—") return formatted;
  }
  return null;
}

export default function CompanyCard({
  company,
  isLoggedIn = false,
  isFavorite = false,
  compact = false,
  ctaLabel = "Más información",
  footer,
}: Props) {
  const sectorVisual = getSectorVisual(company.sector);
  const descMax = compact ? 100 : 160;
  const descriptionPreview =
    company.description.length > descMax
      ? company.description.slice(0, descMax).trimEnd() + "…"
      : company.description;

  const metrics: { label: string; value: string }[] = [];
  const annualRevenue = filledMoney(company.revenue, company.gmv);
  if (annualRevenue) metrics.push({ label: "Facturación anual", value: annualRevenue });
  if (company.arr != null && Number.isFinite(company.arr)) {
    metrics.push({ label: "ARR", value: formatEuroAmount(company.arr) });
  }
  const ebitda = filledMoney(company.ebitda);
  if (ebitda) metrics.push({ label: "EBITDA", value: ebitda });
  const exercise = filledMoney(company.exerciseResult);
  if (exercise) metrics.push({ label: "Resultado ejercicio", value: exercise });
  if (company.employees != null) {
    metrics.push({ label: "Nº empleados", value: String(company.employees) });
  }

  const metricCols =
    metrics.length <= 1
      ? "grid-cols-1"
      : metrics.length === 2
        ? "grid-cols-2"
        : metrics.length === 3
          ? "grid-cols-2 sm:grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  const salePrice =
    company.valuationSaleMin != null || company.valuationSaleMax != null
      ? formatEuroRange(company.valuationSaleMin, company.valuationSaleMax)
      : null;

  const refLabel = company.reference?.replace(/^#\s*/, "") || null;
  const SectorMark = sectorVisual.icon;

  return (
    <div className="company-card-hover-wrap h-full">
      <article
        className={`company-card-shell group relative flex h-full flex-col rounded-[1.5rem] border border-[var(--brand-dark)]/[0.09] bg-white ${
          compact ? "gap-3 p-4 sm:p-5" : "gap-3.5 p-5 sm:gap-4 sm:p-6"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`flex shrink-0 items-center justify-center rounded-2xl ${sectorVisual.iconBgClass} ${
              compact ? "h-11 w-11" : "h-14 w-14"
            }`}
            aria-hidden
          >
            <SectorMark className={compact ? "h-6 w-6" : "h-8 w-8"} strokeWidth={1.35} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-2">
              <h3
                className={`min-w-0 flex-1 font-extrabold leading-snug tracking-tight text-[var(--brand-dark)] ${
                  compact ? "text-lg sm:text-xl" : "text-xl sm:text-[1.35rem]"
                }`}
              >
                {company.name}
              </h3>
              {isLoggedIn ? (
                <span className="relative z-10 shrink-0">
                  <CompanyFavoriteButton
                    companyId={company.id}
                    initialFavorite={isFavorite}
                    variant="icon"
                    size="sm"
                  />
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide sm:text-[11px] ${sectorVisual.tagClass}`}
              >
                {sectorVisual.shortLabel}
              </span>
              <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-[var(--brand-surface)] px-2.5 py-1 text-[10px] font-semibold text-slate-700 sm:text-[11px]">
                <MapPin className="h-3 w-3 shrink-0 text-red-500/80" aria-hidden />
                <span className="truncate">{ccaaLabel(company.location)}</span>
              </span>
              {refLabel ? (
                <span className="ml-auto font-mono text-[11px] font-bold tracking-wide text-slate-500">
                  {refLabel}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <p
          className={`leading-relaxed text-slate-600 ${
            compact ? "line-clamp-2 text-sm" : "line-clamp-2 text-sm sm:text-[15px]"
          }`}
        >
          {descriptionPreview}
        </p>

        {metrics.length > 0 ? (
          <div
            className={`grid gap-x-3 gap-y-3 rounded-2xl bg-[var(--brand-surface)] ${metricCols} ${
              compact ? "p-3 sm:p-3.5" : "p-3.5 sm:gap-x-4 sm:p-4"
            }`}
          >
            {metrics.map((metric) => (
              <MetricCell key={metric.label} label={metric.label} value={metric.value} />
            ))}
          </div>
        ) : null}

        {/* Footer */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-0.5">
          {salePrice ? (
            <span className="inline-flex flex-col rounded-full bg-[var(--brand-accent)] px-4 py-2 leading-tight">
              <small className="text-[10px] font-semibold text-slate-700">
                Precio de venta
              </small>
              <span className="text-sm font-extrabold text-[var(--brand-dark)] sm:text-[15px]">
                {salePrice}
              </span>
            </span>
          ) : (
            <span className="inline-flex flex-col rounded-full bg-[var(--brand-accent)] px-4 py-2 leading-tight">
              <small className="text-[10px] font-semibold text-slate-700">
                Consultar
              </small>
              <span className="text-sm font-extrabold text-[var(--brand-dark)] sm:text-[15px]">
                precio
              </span>
            </span>
          )}

          <span
            aria-hidden
            className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--brand-primary)] font-semibold text-white transition group-hover:opacity-95 ${
              compact ? "px-4 py-2.5 text-sm" : "px-5 py-2.5 text-sm sm:px-6 sm:py-3"
            }`}
          >
            {ctaLabel}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
          <Link
            href={`/companies/${company.id}`}
            className="absolute inset-0 z-[1] rounded-[1.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
          >
            <span className="sr-only">
              {ctaLabel}: {company.name}
            </span>
          </Link>
        </div>
        {footer ? <div className="relative z-10">{footer}</div> : null}
      </article>
    </div>
  );
}
