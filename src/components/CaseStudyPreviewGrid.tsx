import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  brandTag?: string;
  heroImage?: string;
}

interface CaseStudyPreviewGridProps {
  studies: CaseStudy[];
  title?: string;
  subtitle?: string;
}

export default function CaseStudyPreviewGrid({
  studies,
  title,
  subtitle,
}: CaseStudyPreviewGridProps) {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <AnimateOnScroll animation="fade-up">
            <div className="text-center mb-14">
              {subtitle && (
                <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
                  {subtitle}
                </p>
              )}
              {title && (
                <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                  {title}
                </h2>
              )}
            </div>
          </AnimateOnScroll>
        )}
        <div className="grid sm:grid-cols-2 gap-6">
          {studies.map((study, i) => (
            <AnimateOnScroll key={study.slug} animation="fade-up" delay={i * 120}>
              <Link
                href={`/work/${study.slug}`}
                className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-navy/5 to-cream/50 flex items-center justify-center overflow-hidden">
                  <div className="text-center px-8 group-hover:scale-105 transition-transform duration-500">
                    <div className="w-12 h-12 bg-navy/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-6 h-6 text-navy/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-xs text-smoke">Case Study</p>
                  </div>
                </div>
                <div className="p-6">
                  {study.brandTag && (
                    <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                      {study.brandTag}
                    </span>
                  )}
                  <h3 className="font-bold text-navy text-lg mt-1 mb-2 group-hover:text-navy-light transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm text-smoke leading-relaxed mb-4">
                    {study.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-navy/60 bg-navy/5 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
