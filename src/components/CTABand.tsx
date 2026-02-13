import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

interface CTABandProps {
  headline: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "light" | "dark";
}

export default function CTABand({
  headline,
  primaryCta,
  secondaryCta,
  variant = "dark",
}: CTABandProps) {
  const isDark = variant === "dark";
  return (
    <section
      className={`py-20 ${
        isDark
          ? "bg-gradient-to-r from-navy via-navy-dark to-navy"
          : "bg-cream/50"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimateOnScroll animation="fade-up">
          <h2
            className={`text-3xl sm:text-4xl font-bold ${
              isDark ? "text-cream" : "text-navy"
            }`}
          >
            {headline}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className={`inline-flex items-center px-7 py-3.5 text-sm font-semibold rounded-md transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
                  isDark
                    ? "bg-cream text-navy hover:bg-white"
                    : "bg-navy text-cream hover:bg-navy-light"
                }`}
              >
                {primaryCta.label}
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
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className={`inline-flex items-center px-7 py-3.5 text-sm font-semibold rounded-md border transition-all duration-200 hover:-translate-y-0.5 ${
                  isDark
                    ? "border-cream/30 text-cream hover:bg-cream/10"
                    : "border-navy/20 text-navy hover:bg-navy/5"
                }`}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
