import Link from "next/link";

const footerLinks = {
  about: [
    { href: "/brands", label: "Our Brands" },
    { href: "/work", label: "Our Work" },
    { href: "/impact", label: "Impact" },
    { href: "/careers", label: "Careers" },
  ],
  explore: [
    { href: "/news", label: "News" },
    { href: "/partner", label: "Partner" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-cream/10 rounded-sm flex items-center justify-center">
                <span className="text-cream font-bold text-xs">W</span>
              </div>
              <span className="font-bold text-cream text-sm tracking-tight">
                THE WESTVIEW GROUP
              </span>
            </div>
            <p className="text-sm leading-relaxed text-cream/60 max-w-xs">
              Bridging grassroots sports and entertainment, unlocking year-round
              revenue streams and creating lasting memories for athletes, fans,
              and partners.
            </p>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="font-semibold text-cream text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-semibold text-cream text-sm uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} The Westview Group. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-cream/40 hover:text-cream/60 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-cream/40 hover:text-cream/60 transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
