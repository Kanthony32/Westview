import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

interface Pillar {
  title: string;
  description: string;
  href: string;
  icon: string;
}

interface PillarGridProps {
  pillars: Pillar[];
}

const iconMap: Record<string, React.ReactNode> = {
  events: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  development: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  nil: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  media: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
};

export default function PillarGrid({ pillars }: PillarGridProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              Four Pillars of Impact
            </h2>
          </div>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => (
            <AnimateOnScroll key={pillar.title} animation="fade-up" delay={i * 100}>
              <Link
                href={pillar.href}
                className="group block bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-navy/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-cream rounded-lg flex items-center justify-center text-navy mb-5 group-hover:bg-navy group-hover:text-cream transition-colors duration-300">
                  {iconMap[pillar.icon] || iconMap.events}
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-smoke leading-relaxed">
                  {pillar.description}
                </p>
                <span className="inline-flex items-center mt-4 text-xs font-semibold text-navy/50 group-hover:text-gold transition-colors">
                  Learn more
                  <svg className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
