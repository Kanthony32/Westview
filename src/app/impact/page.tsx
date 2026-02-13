import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impact",
  description: "Impact is built into the model. Learn about The Westview Group's commitment to community, access, and athlete development.",
};

const values = [
  { name: "Innovation", desc: "Pushing boundaries in how grassroots sports operate, engage, and grow." },
  { name: "Impact", desc: "Measuring success by the lives changed and communities strengthened." },
  { name: "Collaboration", desc: "Building together with athletes, partners, and communities." },
  { name: "Integrity", desc: "Operating with transparency, compliance, and athlete-first principles." },
  { name: "Community", desc: "Rooted in the neighborhoods and people that make grassroots sports matter." },
];

const programs = [
  { title: "Scholarship Access Program", desc: "Providing scholarship entries to events and showcases for qualifying athletes from underserved communities." },
  { title: "Coach Development Initiative", desc: "Training and certification programs for grassroots coaches focused on player development and safety." },
  { title: "Community Courts Project", desc: "Renovating and revitalizing community basketball courts in partnership with corporate sponsors." },
  { title: "NIL Education Workshops", desc: "Free NIL literacy workshops for athletes and families navigating brand partnerships and compliance." },
  { title: "Youth Leadership Program", desc: "Leadership and life skills curriculum integrated into development programming." },
  { title: "Family Support Network", desc: "Resources and guidance for families navigating the grassroots sports landscape." },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero title="Impact" subtitle="Impact is built into the model — not bolted on." />

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Mission</p>
              <p className="text-lg text-smoke leading-relaxed">
                Empower brands and ignite passion through transformative experiences. We bridge the gap between grassroots sports and entertainment, unlocking year-round revenue streams and creating lasting memories for athletes, fans, and partners.
              </p>

              <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3 mt-12">Vision</p>
              <p className="text-lg text-smoke leading-relaxed">
                A world where grassroots sports are a thriving hub for innovation, diversity, and passion, fueled by Westview Group&apos;s visionary leadership and collaborative spirit.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-6">Values</p>
              <div className="space-y-4">
                {values.map((value, i) => (
                  <div key={value.name} className="flex gap-4 items-start">
                    <div className="shrink-0 w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
                      <span className="text-cream font-bold text-xs">{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-navy">{value.name}</h3>
                      <p className="text-sm text-smoke mt-0.5">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Programs */}
      <section className="py-20 bg-cream/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Community Programs</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">How We Show Up</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div key={program.title} className="bg-white rounded-xl p-6 border border-cream-dark hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-navy/5 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{program.title}</h3>
                <p className="text-sm text-smoke leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        headline="Partner with impact."
        primaryCta={{ label: "Partner With Us", href: "/partner" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
