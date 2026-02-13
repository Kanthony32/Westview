import Link from "next/link";

interface HeroSplitProps {
  headline: string;
  subhead: string;
  badges?: string[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function HeroSplit({
  headline,
  subhead,
  badges,
  primaryCta,
  secondaryCta,
}: HeroSplitProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-cream/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-[1.1] tracking-tight">
              {headline}
            </h1>
            <p className="mt-6 text-lg text-smoke leading-relaxed max-w-xl">
              {subhead}
            </p>

            {badges && badges.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-navy bg-cream border border-cream-dark rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="mt-10 flex flex-wrap gap-4">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center px-7 py-3.5 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-all duration-200 shadow-sm hover:shadow-md"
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
                    className="inline-flex items-center px-7 py-3.5 text-navy text-sm font-semibold rounded-md border border-navy/20 hover:border-navy/40 hover:bg-navy/5 transition-all duration-200"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right Visual */}
          <div className="hidden lg:block animate-fade-in">
            <div className="relative">
              {/* Abstract ecosystem graphic */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-navy/5 rounded-2xl p-6 h-40 flex items-end">
                    <div>
                      <div className="w-8 h-1 bg-gold rounded mb-3" />
                      <p className="text-sm font-semibold text-navy">Events</p>
                      <p className="text-xs text-smoke mt-1">
                        Tournaments & Showcases
                      </p>
                    </div>
                  </div>
                  <div className="bg-cream rounded-2xl p-6 h-32 flex items-end">
                    <div>
                      <div className="w-8 h-1 bg-navy rounded mb-3" />
                      <p className="text-sm font-semibold text-navy">NIL</p>
                      <p className="text-xs text-smoke mt-1">
                        Strategy & Partnerships
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-cream rounded-2xl p-6 h-32 flex items-end">
                    <div>
                      <div className="w-8 h-1 bg-navy rounded mb-3" />
                      <p className="text-sm font-semibold text-navy">
                        Scouting
                      </p>
                      <p className="text-xs text-smoke mt-1">
                        Data & Intelligence
                      </p>
                    </div>
                  </div>
                  <div className="bg-navy rounded-2xl p-6 h-40 flex items-end">
                    <div>
                      <div className="w-8 h-1 bg-gold rounded mb-3" />
                      <p className="text-sm font-semibold text-cream">Media</p>
                      <p className="text-xs text-cream/60 mt-1">
                        Content & Distribution
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-navy/5 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient edge */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent" />
    </section>
  );
}
