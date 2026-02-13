import HeroSplit from "@/components/HeroSplit";
import BrandStrip from "@/components/BrandStrip";
import PillarGrid from "@/components/PillarGrid";
import StatBand from "@/components/StatBand";
import CaseStudyPreviewGrid from "@/components/CaseStudyPreviewGrid";
import CTABand from "@/components/CTABand";
import Link from "next/link";
import { getContentItems } from "@/lib/content";

export default function HomePage() {
  const brands = getContentItems("brands");
  const work = getContentItems("work").filter(
    (w) => w.featured === true
  );

  const pillars = [
    {
      title: "Events + Experiences",
      description:
        "Premier grassroots basketball tournaments and showcases connecting athletes with opportunity year-round.",
      href: "/brands/westview-events",
      icon: "events",
    },
    {
      title: "Athlete Development",
      description:
        "Holistic programs that build skills, character, and pathways from grassroots to collegiate competition.",
      href: "/brands/westview-development",
      icon: "development",
    },
    {
      title: "NIL + Partnerships",
      description:
        "Compliant NIL strategy, brand matchmaking, and partnership infrastructure for grassroots athletes.",
      href: "/brands/westview-nil",
      icon: "nil",
    },
    {
      title: "Media + Scouting Intelligence",
      description:
        "Data-driven scouting and professional content production amplifying grassroots sports stories.",
      href: "/brands/westview-media",
      icon: "media",
    },
  ];

  return (
    <>
      {/* Section 1: Hero */}
      <HeroSplit
        headline="Reinventing Grassroots Sports Through Innovation + Collaboration"
        subhead="We bridge grassroots sports and entertainment, unlocking year-round revenue streams and creating lasting memories for athletes, fans, and partners."
        badges={[
          "25+ Years in Grassroots Basketball",
          "Events • NIL • Scouting • Content",
          "Community + Athlete Development",
        ]}
        primaryCta={{ label: "Partner With Us", href: "/partner" }}
        secondaryCta={{ label: "Explore Our Brands", href: "/brands" }}
      />

      {/* Section 2: Brand Strip */}
      <BrandStrip brands={brands} />

      {/* Section 3: Pillar Grid */}
      <PillarGrid pillars={pillars} />

      {/* Section 4: Stat Band */}
      <StatBand
        stats={[
          { label: "Years in Grassroots Sports", value: "25+" },
          { label: "Brands in Portfolio", value: "5" },
          { label: "Athletes Impacted", value: "TBD" },
          { label: "Events Annually", value: "TBD" },
          { label: "States Active", value: "TBD" },
          { label: "Partner Organizations", value: "TBD" },
        ]}
      />

      {/* Section 5: Featured Work */}
      <CaseStudyPreviewGrid
        studies={work}
        title="Featured Work"
        subtitle="Case Studies"
      />

      {/* Section 6: Impact Split */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
                Our Commitment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-8">
                Impact is built into the model.
              </h2>
              <ul className="space-y-5">
                {[
                  {
                    title: "Access + Opportunity",
                    desc: "Removing barriers so every athlete can compete, develop, and be seen.",
                  },
                  {
                    title: "Development Standards",
                    desc: "Raising the bar for how grassroots programs train, evaluate, and prepare athletes.",
                  },
                  {
                    title: "Community Investment",
                    desc: "Reinvesting in the communities and neighborhoods where grassroots sports live.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 bg-cream rounded-lg flex items-center justify-center mt-0.5">
                      <svg
                        className="w-4 h-4 text-navy"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy">{item.title}</h3>
                      <p className="text-sm text-smoke mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/impact"
                className="inline-flex items-center mt-8 px-6 py-3 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-colors"
              >
                See Impact
                <svg
                  className="ml-2 w-4 h-4"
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
            <div className="hidden lg:block">
              <div className="bg-gradient-to-br from-cream/50 to-cream rounded-2xl p-10">
                <div className="space-y-4">
                  {["Access", "Standards", "Investment"].map((label, i) => (
                    <div
                      key={label}
                      className="bg-white rounded-xl p-5 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                          style={{
                            backgroundColor: ["#003366", "#D4AF37", "#6B7280"][
                              i
                            ],
                          }}
                        >
                          {i + 1}
                        </div>
                        <span className="font-semibold text-navy">
                          {label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: CTA Band */}
      <CTABand
        headline="Let's build something that lasts."
        primaryCta={{ label: "Partner With Us", href: "/partner" }}
        secondaryCta={{ label: "Book a Call", href: "https://calendly.com" }}
      />
    </>
  );
}
