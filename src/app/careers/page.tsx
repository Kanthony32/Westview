"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

const roles = [
  { title: "Event Operations Manager", type: "Full-Time", location: "Remote / Travel", desc: "Lead event logistics and operations for grassroots basketball tournaments and showcases nationwide." },
  { title: "NIL Strategy Associate", type: "Full-Time", location: "Remote", desc: "Support NIL partnership development, compliance frameworks, and athlete brand-readiness programs." },
  { title: "Content Producer", type: "Contract", location: "Remote / On-Site", desc: "Produce professional video and editorial content for events, athlete profiles, and brand campaigns." },
  { title: "Scouting Analyst", type: "Contract", location: "Regional", desc: "Evaluate grassroots basketball talent and contribute to scouting reports and rankings databases." },
  { title: "Partnership Development", type: "Full-Time", location: "Remote", desc: "Identify, develop, and manage corporate partnership and sponsorship opportunities across the portfolio." },
];

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.set("form-name", "careers");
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

  return (
    <>
      <PageHero title="We hire operators." subtitle="Join The Westview Group. We're building the future of grassroots sports." />

      {/* Roles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Open Roles</p>
            <h2 className="text-3xl font-bold text-navy">Current Opportunities</h2>
          </div>
          <div className="space-y-4 max-w-3xl mx-auto">
            {roles.map((role) => (
              <div key={role.title} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-navy text-lg">{role.title}</h3>
                    <p className="text-sm text-smoke mt-1">{role.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-medium text-navy bg-navy/5 px-2.5 py-1 rounded">{role.type}</span>
                    <span className="text-xs font-medium text-smoke bg-gray-100 px-2.5 py-1 rounded">{role.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contractor Intake Form */}
      <section className="py-20 bg-cream/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Apply</p>
            <h2 className="text-3xl font-bold text-navy">Contractor Intake</h2>
            <p className="text-smoke mt-2">Interested in working with us? Submit your information below.</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">Application received!</h3>
                <p className="text-smoke">We&apos;ll review your submission and reach out if there&apos;s a fit.</p>
              </div>
            ) : (
              <form
                name="careers"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="careers" />
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="careers-name" className="block text-sm font-semibold text-navy mb-1.5">Name *</label>
                    <input type="text" id="careers-name" name="name" required className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="careers-email" className="block text-sm font-semibold text-navy mb-1.5">Email *</label>
                    <input type="email" id="careers-email" name="email" required className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors" />
                  </div>
                </div>
                <div>
                  <label htmlFor="careers-role" className="block text-sm font-semibold text-navy mb-1.5">Role of Interest</label>
                  <select id="careers-role" name="role" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors bg-white">
                    <option value="">Select a role</option>
                    {roles.map((r) => <option key={r.title} value={r.title}>{r.title}</option>)}
                    <option value="other">Other / General Interest</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="careers-link" className="block text-sm font-semibold text-navy mb-1.5">Portfolio / LinkedIn URL</label>
                  <input type="url" id="careers-link" name="portfolio" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors" />
                </div>
                <div>
                  <label htmlFor="careers-message" className="block text-sm font-semibold text-navy mb-1.5">Tell us about yourself</label>
                  <textarea id="careers-message" name="message" rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-colors resize-none" />
                </div>
                <button type="submit" disabled={submitting} className="px-8 py-3.5 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-light transition-colors shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
