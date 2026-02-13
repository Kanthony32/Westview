import PageHero from "@/components/PageHero";
import RoutingForm from "@/components/RoutingForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The Westview Group. Partnership, sponsorship, recruiting, media, and general inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" subtitle="We'd love to hear from you. Select your inquiry type below to get started." />

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm">
            <RoutingForm />
          </div>
        </div>
      </section>
    </>
  );
}
