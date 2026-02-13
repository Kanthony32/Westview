import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-white via-cream/20 to-white">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="w-20 h-20 bg-navy/5 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <span className="text-4xl font-bold text-navy/20">404</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
          Page not found
        </h1>
        <p className="text-smoke leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 border border-navy/20 text-navy text-sm font-semibold rounded-md hover:bg-navy/5 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
