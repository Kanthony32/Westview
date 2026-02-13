import { getContentItems, getContentItem, renderMarkdown } from "@/lib/content";
import { notFound } from "next/navigation";
import CTABand from "@/components/CTABand";
import type { Metadata } from "next";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const work = getContentItems("work");
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getContentItem("work", slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getContentItem("work", slug);
  if (!study) notFound();

  const htmlContent = await renderMarkdown(study.content);
  const situation = (study.situation as string[]) || [];
  const approach = (study.approach as string[]) || [];
  const results = (study.results as Array<{ label: string; value: string }>) || [];
  const gallery = (study.gallery as string[]) || [];

  return (
    <>
      <section className="relative bg-gradient-to-br from-navy via-navy-dark to-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="flex items-center gap-3 mb-4">
            {typeof study.brandTag === "string" && (
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">{study.brandTag}</span>
            )}
            {typeof study.publishedDate === "string" && (
              <span className="text-xs text-cream/40">
                {new Date(study.publishedDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream tracking-tight max-w-3xl">{study.title}</h1>
          <p className="mt-4 text-lg text-cream/60 max-w-2xl">{study.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span key={tag} className="text-xs font-medium text-cream/60 bg-cream/10 px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {situation.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-navy mb-6">The Situation</h2>
            <ul className="space-y-3">
              {situation.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <div className="shrink-0 w-6 h-6 bg-cream rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-xs font-bold text-navy">{i + 1}</span>
                  </div>
                  <p className="text-smoke leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {approach.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-navy mb-6">Our Approach</h2>
            <ul className="space-y-3">
              {approach.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <div className="shrink-0 w-1.5 h-1.5 bg-gold rounded-full mt-2.5" />
                  <p className="text-smoke leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {results.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-navy mb-6">Results</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {results.map((result) => (
                <div key={result.label} className="bg-cream/30 rounded-xl p-5 text-center border border-cream-dark">
                  <p className="text-2xl font-bold text-navy">{result.value}</p>
                  <p className="text-xs text-smoke mt-1 font-medium">{result.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {gallery.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-navy mb-6">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((_, i) => (
                <div key={i} className="aspect-[4/3] bg-gradient-to-br from-navy/5 to-cream/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-8 h-8 text-navy/20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs text-smoke/50 mt-2">Image {i + 1}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {htmlContent && (
          <section>
            <div className="prose" dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </section>
        )}
      </div>

      <CTABand
        headline="Want results like these?"
        primaryCta={{ label: "Partner With Us", href: "/partner" }}
        secondaryCta={{ label: "Book a Call", href: "https://calendly.com" }}
      />
    </>
  );
}
