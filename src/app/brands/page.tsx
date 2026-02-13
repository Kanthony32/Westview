"use client";

import { useState, useEffect } from "react";
import PageHero from "@/components/PageHero";
import BrandCardGrid from "@/components/BrandCardGrid";
import FilterChips from "@/components/FilterChips";
import EcosystemDiagram from "@/components/EcosystemDiagram";
import CTABand from "@/components/CTABand";

interface Brand {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
}

const allFilters = ["All", "Sports", "NIL/Data", "Events", "Development", "Media"];

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetch("/api/brands")
      .then((r) => r.json())
      .then(setBrands)
      .catch(() => {});
  }, []);

  const filtered =
    activeFilter === "All"
      ? brands
      : brands.filter((b) => b.tags.some((t) => t === activeFilter));

  return (
    <>
      <PageHero title="Our Brands" subtitle="A portfolio of grassroots sports and entertainment brands, unified under one platform." />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FilterChips
            filters={allFilters}
            active={activeFilter}
            onSelect={setActiveFilter}
          />
          <BrandCardGrid brands={filtered} />
        </div>
      </section>

      <EcosystemDiagram />

      <CTABand
        headline="Not sure where you fit?"
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Book a Call", href: "https://calendly.com" }}
      />
    </>
  );
}
