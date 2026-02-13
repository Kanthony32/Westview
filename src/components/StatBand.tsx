import AnimateOnScroll from "./AnimateOnScroll";

interface Stat {
  label: string;
  value: string;
}

interface StatBandProps {
  stats: Stat[];
  variant?: "light" | "dark";
}

export default function StatBand({ stats, variant = "light" }: StatBandProps) {
  const isDark = variant === "dark";
  return (
    <section className={`py-16 ${isDark ? "bg-navy" : "bg-cream/50"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-8 justify-center"
          style={{
            gridTemplateColumns: `repeat(${Math.min(stats.length, 6)}, minmax(0, 1fr))`,
          }}
        >
          {stats.map((stat, i) => (
            <AnimateOnScroll key={stat.label} animation="scale" delay={i * 80}>
              <div className="text-center">
                <p
                  className={`text-3xl sm:text-4xl font-bold ${
                    isDark ? "text-gold" : "text-navy"
                  }`}
                >
                  {stat.value}
                </p>
                <p
                  className={`mt-2 text-sm font-medium ${
                    isDark ? "text-cream/60" : "text-smoke"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
