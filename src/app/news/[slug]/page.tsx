import { getContentItems, getContentItem, renderMarkdown } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTABand from "@/components/CTABand";
import type { Metadata } from "next";

interface NewsPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const news = getContentItems("news");
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: NewsPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getContentItem("news", slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function NewsPostPage({ params }: NewsPostPageProps) {
  const { slug } = await params;
  const post = getContentItem("news", slug);
  if (!post) notFound();

  const htmlContent = await renderMarkdown(post.content);
  const allPosts = getContentItems("news");
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative bg-gradient-to-br from-navy via-navy-dark to-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="flex items-center gap-3 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs font-semibold text-gold uppercase tracking-wider">{tag}</span>
            ))}
            {typeof post.publishedDate === "string" && (
              <span className="text-xs text-cream/40">
                {new Date(post.publishedDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream tracking-tight max-w-3xl">{post.title}</h1>
          <p className="mt-4 text-lg text-cream/60 max-w-2xl">{post.summary}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-8">Related News</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/news/${related.slug}`}
                  className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {related.tags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold text-gold uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <h3 className="font-bold text-navy group-hover:text-navy-light transition-colors leading-snug">{related.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand
        headline="Stay connected."
        primaryCta={{ label: "Explore Our Brands", href: "/brands" }}
        secondaryCta={{ label: "Partner With Us", href: "/partner" }}
      />
    </>
  );
}
