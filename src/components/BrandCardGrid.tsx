import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

interface BrandCard {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
}

interface BrandCardGridProps {
  brands: BrandCard[];
}

export default function BrandCardGrid({ brands }: BrandCardGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {brands.map((brand, i) => (
        <AnimateOnScroll key={brand.slug} animation="fade-up" delay={i * 100}>
          <div className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-navy/10 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-navy/5 rounded-lg flex items-center justify-center group-hover:bg-navy group-hover:text-cream transition-colors duration-300">
                <span className="text-navy font-bold text-sm group-hover:text-cream transition-colors duration-300">
                  {brand.title.charAt(brand.title.lastIndexOf(" ") + 1)}
                </span>
              </div>
              <h3 className="font-bold text-navy text-lg">{brand.title}</h3>
            </div>
            <p className="text-sm text-smoke leading-relaxed mb-4">
              {brand.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {brand.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-navy/60 bg-navy/5 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/brands/${brand.slug}`}
              className="inline-flex items-center text-sm font-semibold text-navy group-hover:text-gold transition-colors"
            >
              Explore Brand
              <svg
                className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
