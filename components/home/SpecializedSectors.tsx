import SectorShowcase from "@/components/companies/SectorShowcase";
import { getPrimarySectorCounts } from "@/lib/public-companies";
import { SHOWCASE_SECTORS } from "@/lib/sector-visual";

export default async function SpecializedSectors() {
  const { total, byShowcase } = await getPrimarySectorCounts();
  const items = SHOWCASE_SECTORS.map((sector) => ({
    slug: sector.slug,
    title: sector.title,
    count: byShowcase[sector.slug] ?? 0,
  }));

  return (
    <section className="relative py-14 md:py-20" aria-labelledby="sectores-especializados-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="sectores-especializados-heading" className="sr-only">
          Por sector
        </h2>
        <SectorShowcase items={items} total={total} />
      </div>
    </section>
  );
}
