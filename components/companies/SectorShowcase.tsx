"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getSectorVisual, SHOWCASE_POSTERS } from "@/lib/sector-visual";

export type SectorShowcaseItem = {
  slug: string;
  title: string;
  count: number;
};

type Props = {
  items: SectorShowcaseItem[];
  total: number;
  /** En empresas, pulsar una tarjeta filtra. En inicio, cada tarjeta enlaza al catálogo. */
  selectedSlug?: string;
  onSelect?: (slug: string) => void;
};

export default function SectorShowcase({ items, total, selectedSlug = "", onSelect }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const withListings = items.filter((item) => item.count > 0).length;

  const measure = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = Math.max(1, el.clientWidth * 0.9);
    const nextPages = max <= 8 ? 1 : Math.round(max / step) + 1;
    setPages(nextPages);
    setPage(max <= 8 ? 0 : Math.min(nextPages - 1, Math.round(el.scrollLeft / step)));
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => measure();
    update();
    const frame = requestAnimationFrame(update);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [items.length]);

  const scrollToPage = (next: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.9;
    el.scrollTo({ left: step * next, behavior: "smooth" });
  };

  const subtitle =
    total > 0
      ? `${total} ${total === 1 ? "operación activa repartida" : "operaciones activas repartidas"} en ${withListings} ${withListings === 1 ? "sector" : "sectores"}.`
      : "Los sectores en los que acompañamos operaciones de compraventa.";

  return (
    <section className="mb-10" aria-label="Por sector">
      <div className="grid items-center gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--brand-dark)] sm:text-5xl">
            Por sector.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 sm:text-base">{subtitle}</p>
        </div>

        <div className="min-w-0">
          <div
            ref={scrollerRef}
            className="flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <ShowcaseCard
                key={item.slug}
                item={item}
                selected={selectedSlug === item.slug}
                href={onSelect ? undefined : `/companies?sector=${item.slug}`}
                onSelect={onSelect}
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToPage(Math.max(0, page - 1))}
              disabled={page <= 0}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[var(--brand-dark)] shadow-sm transition hover:bg-slate-50 disabled:opacity-35"
              aria-label="Sectores anteriores"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: pages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => scrollToPage(index)}
                  className={
                    index === page
                      ? "h-1.5 w-6 rounded-full bg-[var(--brand-primary)]"
                      : "h-1.5 w-1.5 rounded-full bg-slate-300"
                  }
                  aria-label={`Ir al grupo ${index + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToPage(Math.min(pages - 1, page + 1))}
              disabled={page >= pages - 1}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-dark)] text-white shadow-sm transition hover:opacity-90 disabled:opacity-35"
              aria-label="Sectores siguientes"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({
  item,
  selected,
  href,
  onSelect,
}: {
  item: SectorShowcaseItem;
  selected: boolean;
  href?: string;
  onSelect?: (slug: string) => void;
}) {
  const visual = getSectorVisual(item.slug);
  const poster = SHOWCASE_POSTERS[item.slug] ?? {
    bg: "#F4F0FA",
    blob: "#E4DCF2",
    ink: visual.accent,
  };
  const Icon = visual.icon;
  const className = `relative flex h-[22rem] w-[min(82vw,18.5rem)] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] text-left outline-none transition duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] ${
    selected ? "ring-2 ring-[var(--brand-dark)] ring-offset-2" : ""
  }`;

  const body = (
    <>
      <span
        className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full"
        style={{ background: poster.blob }}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-10 top-16 h-24 w-24 rounded-full opacity-80"
        style={{ background: poster.blob }}
        aria-hidden
      />
      <Icon
        className="pointer-events-none absolute bottom-[5.6rem] right-8 h-20 w-20 sm:h-24 sm:w-24"
        strokeWidth={1.15}
        style={{ color: poster.ink }}
        aria-hidden
      />
      <span className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.45)]">
        <span className="min-w-0">
          <span className="block truncate text-base font-extrabold tracking-tight text-[var(--brand-dark)]">
            {item.title}
          </span>
          <span className="mt-0.5 block text-xs text-slate-500">
            {item.count} {item.count === 1 ? "operación" : "operaciones"}
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-dark)] text-sm text-white">
          →
        </span>
      </span>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(selected ? "" : item.slug)}
        className={className}
        style={{ background: poster.bg }}
        aria-pressed={selected}
      >
        {body}
      </button>
    );
  }

  return (
    <Link href={href ?? `/companies?sector=${item.slug}`} className={className} style={{ background: poster.bg }}>
      {body}
    </Link>
  );
}
