"use client";

import { useState, useEffect } from "react";
import PageHero from "@/components/PageHero";
import FilterChips from "@/components/FilterChips";
import CTABand from "@/components/CTABand";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { SkeletonCaseStudy } from "@/components/SkeletonCard";
import Link from "next/link";

interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  brandTag?: string;
}

const workFilters = ["All", "Events", "NIL", "Partnerships", "Content", "Development"];

export default function WorkPage() {
  const [studies, setStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetch("/api/work")
      .then((r) => r.json())
      .then((data) => {
        setStudies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered =
    activeFilter === "All"
      ? studies
      : studies.filter((s) => s.tags.some((t) => t === activeFilter));

  return (
    <>
      <PageHero title="Work" subtitle="Case studies showcasing the impact of integrated grassroots sports strategy." />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FilterChips filters={workFilters} active={activeFilter} onSelect={setActiveFilter} />
          {loading ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <SkeletonCaseStudy key={i} />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {filtered.map((study, i) => (
                <AnimateOnScroll key={study.slug} animation="fade-up" delay={i * 100}>
                  <Link
                    href={`/work/${study.slug}`}
                    className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="aspect-[16/9] bg-gradient-to-br from-navy/5 to-cream/50 flex items-center justify-center overflow-hidden">
                      <div className="text-center group-hover:scale-105 transition-transform duration-500">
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
                        <span className="text-xs font-semibold text-gold uppercase tracking-wider">{study.brandTag}</span>
                      )}
                      <h3 className="font-bold text-navy text-lg mt-1 mb-2 group-hover:text-navy-light transition-colors">{study.title}</h3>
                      <p className="text-sm text-smoke leading-relaxed mb-4">{study.summary}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {study.tags.map((tag) => (
                          <span key={tag} className="text-xs font-medium text-navy/60 bg-navy/5 px-2 py-0.5 rounded">{tag}</span>
                        ))}
                      </div>
                      <span className="inline-flex items-center text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                        View Case Study
                        <svg className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </AnimateOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABand
        headline="Want this for your organization?"
        primaryCta={{ label: "Partner With Us", href: "/partner" }}
        secondaryCta={{ label: "Book a Call", href: "https://calendly.com" }}
      />
    </>
  );
}
