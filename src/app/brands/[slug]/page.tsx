import { getContentItems, getContentItem } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTABand from "@/components/CTABand";
import StatBand from "@/components/StatBand";
import CaseStudyPreviewGrid from "@/components/CaseStudyPreviewGrid";
import type { Metadata } from "next";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const brands = getContentItems("brands");
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getContentItem("brands", slug);
  if (!brand) return {};
  return {
    title: brand.title,
    description: brand.summary,
  };
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getContentItem("brands", slug);
  if (!brand) notFound();

  const offerings = (brand.offerings as Array<{ title: string; description: string }>) || [];
  const audiences = (brand.audiences as Array<{ segment: string; description: string }>) || [];
  const metrics = (brand.metrics as Array<{ label: string; value: string }>) || [];

  const allWork = getContentItems("work");
  const relatedWork = allWork.filter((w) =>
    w.tags.some((t) => brand.tags.includes(t))
  );

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy via-navy-dark to-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-cream/10 rounded-lg flex items-center justify-center">
              <span className="text-cream font-bold text-lg">
                {brand.title.charAt(brand.title.lastIndexOf(" ") + 1)}
              </span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream tracking-tight">
            {brand.title}
          </h1>
          <p className="mt-4 text-lg text-cream/60 max-w-2xl">
            {brand.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/partner"
              className="inline-flex items-center px-6 py-3 bg-cream text-navy text-sm font-semibold rounded-md hover:bg-white transition-colors"
            >
              Inquire
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center px-6 py-3 border border-cream/30 text-cream text-sm font-semibold rounded-md hover:bg-cream/10 transition-colors"
            >
              View Work
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do */}
      {offerings.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="text-3xl font-bold text-navy mb-10">Our Offerings</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {offerings.map((offering) => (
                <div key={offering.title} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-navy text-lg mb-2">{offering.title}</h3>
                  <p className="text-sm text-smoke leading-relaxed">{offering.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Who It's For */}
      {audiences.length > 0 && (
        <section className="py-20 bg-cream/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              Who It&apos;s For
            </p>
            <h2 className="text-3xl font-bold text-navy mb-10">Built For Every Stakeholder</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {audiences.map((audience) => (
                <div key={audience.segment} className="bg-white rounded-xl p-6 border border-cream-dark">
                  <h3 className="font-bold text-navy text-lg mb-2">{audience.segment}</h3>
                  <p className="text-sm text-smoke leading-relaxed">{audience.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Proof */}
      {metrics.length > 0 && <StatBand stats={metrics} />}

      {/* Testimonial Placeholder */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-cream/30 rounded-2xl p-10 border border-cream-dark">
            <svg className="w-8 h-8 text-gold mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-lg text-navy italic leading-relaxed">
              &ldquo;Testimonial placeholder — partner or athlete quote to be added.&rdquo;
            </p>
            <p className="mt-4 text-sm text-smoke font-semibold">— Name, Organization</p>
          </div>
        </div>
      </section>

      {/* Related Work */}
      {relatedWork.length > 0 && (
        <CaseStudyPreviewGrid studies={relatedWork.slice(0, 4)} title="Featured Work" subtitle={brand.title} />
      )}

      <CTABand
        headline={`Partner with ${brand.title}`}
        primaryCta={{ label: "Book a Call", href: "https://calendly.com" }}
        secondaryCta={{ label: "Inquire", href: "/partner" }}
      />
    </>
  );
}
