import AnimateOnScroll from "./AnimateOnScroll";

export default function EcosystemDiagram() {
  const steps = [
    { label: "Athletes", sublabel: "Talent enters the ecosystem" },
    { label: "Development", sublabel: "Skills, leadership, readiness" },
    { label: "Exposure", sublabel: "Events, showcases, scouting" },
    { label: "NIL", sublabel: "Brand partnerships, revenue" },
    { label: "Events", sublabel: "Tournaments, experiences" },
    { label: "Content", sublabel: "Media, storytelling, reach" },
    { label: "Partners", sublabel: "Sponsors, brands, orgs" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              The Ecosystem
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              How It All Connects
            </h2>
          </div>
        </AnimateOnScroll>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {steps.map((step, i) => (
            <AnimateOnScroll key={step.label} animation="fade-up" delay={i * 80}>
              <div className="flex items-center gap-3">
                <div className="bg-navy/5 hover:bg-navy rounded-xl p-4 text-center min-w-[120px] transition-all duration-300 group cursor-default hover:shadow-md hover:-translate-y-0.5">
                  <p className="font-bold text-sm text-navy group-hover:text-cream transition-colors">
                    {step.label}
                  </p>
                  <p className="text-xs text-smoke group-hover:text-cream/60 mt-1 transition-colors">
                    {step.sublabel}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <svg
                    className="w-4 h-4 text-navy/20 shrink-0 hidden sm:block"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
