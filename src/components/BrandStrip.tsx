import Link from "next/link";

interface Brand {
  slug: string;
  title: string;
}

interface BrandStripProps {
  brands: Brand[];
}

export default function BrandStrip({ brands }: BrandStripProps) {
  return (
    <section className="py-12 border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold text-smoke uppercase tracking-widest text-center mb-8">
          Our Brands
        </p>
        <div className="flex items-center justify-center gap-8 lg:gap-16 overflow-x-auto pb-2 scrollbar-hide">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="shrink-0 group"
            >
              <div className="px-6 py-3 bg-gray-50 rounded-lg border border-gray-100 group-hover:border-navy/20 group-hover:bg-navy/5 transition-all duration-200">
                <span className="text-sm font-semibold text-navy/70 group-hover:text-navy transition-colors whitespace-nowrap">
                  {brand.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
