import PageHero from "@/components/PageHero";
import Link from "next/link";
import { getContentItems } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news and updates from The Westview Group.",
};

export default function NewsPage() {
  const posts = getContentItems("news");

  return (
    <>
      <PageHero title="News" subtitle="Updates, announcements, and stories from across The Westview Group." />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/news/${post.slug}`}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-navy/5 to-cream/50 flex items-center justify-center">
                  <div className="w-10 h-10 bg-navy/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-navy/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold text-gold uppercase tracking-wider">{tag}</span>
                    ))}
                    {typeof post.publishedDate === "string" && (
                      <span className="text-xs text-smoke">
                        {new Date(post.publishedDate).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2 group-hover:text-navy-light transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-smoke leading-relaxed line-clamp-3">{post.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
