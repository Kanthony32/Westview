"use client";

import { useState } from "react";
import Link from "next/link";

const routingOptions = [
  {
    value: "partnership",
    label: "Partnership",
    description: "Explore sponsorship and partnership opportunities.",
    cta: { label: "Go to Partner Page", href: "/partner" },
    email: "partnerships@thewestviewgroup.com",
  },
  {
    value: "sponsorship",
    label: "Sponsorship",
    description: "Event sponsorship and brand activation inquiries.",
    cta: { label: "Go to Partner Page", href: "/partner" },
    email: "sponsorships@thewestviewgroup.com",
  },
  {
    value: "recruiting",
    label: "Recruiting / Athletes",
    description: "Athlete evaluations, showcases, and recruiting inquiries.",
    cta: { label: "Explore Events", href: "/brands/westview-events" },
    email: "recruiting@thewestviewgroup.com",
  },
  {
    value: "careers",
    label: "Careers",
    description: "Join the team. We hire operators.",
    cta: { label: "View Careers", href: "/careers" },
    email: "careers@thewestviewgroup.com",
  },
  {
    value: "media",
    label: "Media",
    description: "Press inquiries, content partnerships, and media requests.",
    cta: { label: "Explore Media", href: "/brands/westview-media" },
    email: "media@thewestviewgroup.com",
  },
  {
    value: "other",
    label: "Other",
    description: "General inquiries and other questions.",
    cta: null,
    email: "info@thewestviewgroup.com",
  },
];

export default function RoutingForm() {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const selectedOption = routingOptions.find((o) => o.value === selected);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.set("form-name", "contact");
    try {
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-cream/50 rounded-xl p-8 text-center">
        <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-navy mb-2">Message sent!</h3>
        <p className="text-smoke">We&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Routing Selector */}
      <div>
        <label htmlFor="inquiry-type" className="block text-sm font-semibold text-navy mb-2">
          What can we help you with?
        </label>
        <select
          id="inquiry-type"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors bg-white"
        >
          <option value="">Select inquiry type</option>
          {routingOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Routing Result */}
      {selectedOption && (
        <div className="bg-cream/30 border border-cream-dark rounded-xl p-6 animate-fade-in">
          <p className="text-sm text-smoke mb-3">{selectedOption.description}</p>
          <div className="flex flex-wrap gap-3">
            {selectedOption.cta && (
              <Link
                href={selectedOption.cta.href}
                className="inline-flex items-center px-5 py-2.5 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-colors"
              >
                {selectedOption.cta.label}
              </Link>
            )}
            <a
              href={`mailto:${selectedOption.email}`}
              className="inline-flex items-center px-5 py-2.5 border border-navy/20 text-navy text-sm font-semibold rounded-md hover:bg-navy/5 transition-colors"
            >
              Email: {selectedOption.email}
            </a>
            <Link
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 border border-navy/20 text-navy text-sm font-semibold rounded-md hover:bg-navy/5 transition-colors"
            >
              Book a Call
            </Link>
          </div>
        </div>
      )}

      {/* General Contact Form */}
      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-bold text-navy mb-4">Send a Message</h3>
        <form
          name="contact"
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input type="hidden" name="form-name" value="contact" />
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-navy mb-1.5">
                Name *
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-navy mb-1.5">
                Email *
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors"
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy mb-1.5">
              Subject
            </label>
            <input
              type="text"
              id="contact-subject"
              name="subject"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-navy mb-1.5">
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-colors shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
