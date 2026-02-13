import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner",
  description: "Partner with The Westview Group. Explore sponsorship, NIL, event, and media partnership opportunities.",
};

const partnershipLanes = [
  {
    title: "Sponsorship + Activation",
    desc: "Brand visibility, on-site activation, and audience engagement across Westview events and platforms.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "NIL Partnerships",
    desc: "Connect your brand with grassroots and collegiate athletes through compliant, authentic NIL partnerships.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Event Title Partnerships",
    desc: "Title sponsorship and naming rights for premier grassroots basketball events and showcase series.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Media + Content Partnerships",
    desc: "Branded content, distribution partnerships, and media collaborations reaching grassroots sports audiences.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const processSteps = [
  { step: "Inquiry", desc: "Submit your partnership inquiry through our form." },
  { step: "Fit Call", desc: "We schedule a call to discuss alignment and goals." },
  { step: "Proposal", desc: "We develop a tailored partnership proposal." },
  { step: "Activation Plan", desc: "We co-create the activation and execution plan." },
  { step: "Reporting", desc: "We deliver transparent results and reporting." },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero title="Partner With The Westview Group" subtitle="Explore partnership opportunities across events, NIL, media, and athlete development." />

      {/* Partnership Lanes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Partnership Opportunities</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">How We Partner</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {partnershipLanes.map((lane) => (
              <div key={lane.title} className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-navy/5 rounded-lg flex items-center justify-center text-navy mb-5">
                  {lane.icon}
                </div>
                <h3 className="font-bold text-navy text-xl mb-2">{lane.title}</h3>
                <p className="text-sm text-smoke leading-relaxed">{lane.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers Placeholder */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Sponsorship</p>
            <h2 className="text-3xl font-bold text-navy">Sponsorship Tiers</h2>
            <p className="mt-3 text-smoke">Custom sponsorship packages available. Contact us for details.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {["Bronze", "Silver", "Gold"].map((tier, i) => (
              <div key={tier} className={`bg-white rounded-xl p-8 border text-center ${i === 2 ? "border-gold" : "border-cream-dark"}`}>
                <h3 className="font-bold text-navy text-xl mb-2">{tier}</h3>
                <p className="text-3xl font-bold text-navy mb-4">TBD</p>
                <ul className="text-sm text-smoke space-y-2 text-left">
                  <li className="flex gap-2"><span className="text-gold">&#10003;</span> Event presence</li>
                  <li className="flex gap-2"><span className="text-gold">&#10003;</span> Brand visibility</li>
                  {i >= 1 && <li className="flex gap-2"><span className="text-gold">&#10003;</span> Content integration</li>}
                  {i >= 2 && <li className="flex gap-2"><span className="text-gold">&#10003;</span> Title naming rights</li>}
                  {i >= 2 && <li className="flex gap-2"><span className="text-gold">&#10003;</span> Exclusive activations</li>}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">The Process</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">How It Works</h2>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {processSteps.map((s, i) => (
              <div key={s.step} className="flex md:flex-col items-center md:items-center gap-4 md:gap-2 flex-1">
                <div className="flex items-center gap-3 md:flex-col md:gap-2">
                  <div className="w-10 h-10 bg-navy rounded-full flex items-center justify-center shrink-0">
                    <span className="text-cream font-bold text-sm">{i + 1}</span>
                  </div>
                  <div className="md:text-center">
                    <h4 className="font-bold text-navy text-sm">{s.step}</h4>
                    <p className="text-xs text-smoke mt-0.5 max-w-[160px]">{s.desc}</p>
                  </div>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block w-full h-px bg-navy/10 mt-5" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 bg-cream/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">Get Started</p>
            <h2 className="text-3xl font-bold text-navy">Partner Inquiry</h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
