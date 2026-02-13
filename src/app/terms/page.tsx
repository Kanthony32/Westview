import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The Westview Group terms of service.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose">
            <p className="text-sm text-smoke mb-6">Last updated: January 2024</p>

            <h2>Acceptance of Terms</h2>
            <p>By accessing and using The Westview Group website, you accept and agree to be bound by the terms and conditions of this agreement.</p>

            <h2>Use of Website</h2>
            <p>You may use this website for lawful purposes only. You agree not to use the site in any way that could damage, disable, or impair the site or interfere with any other party&apos;s use of the site.</p>

            <h2>Intellectual Property</h2>
            <p>All content on this website, including text, graphics, logos, images, and software, is the property of The Westview Group and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

            <h2>Disclaimer of Warranties</h2>
            <p>This website is provided on an &quot;as is&quot; and &quot;as available&quot; basis. The Westview Group makes no representations or warranties of any kind, express or implied, regarding the operation of the site or the information, content, or materials included on the site.</p>

            <h2>Limitation of Liability</h2>
            <p>The Westview Group shall not be liable for any damages arising from the use of this website, including direct, indirect, incidental, punitive, and consequential damages.</p>

            <h2>Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the site constitutes acceptance of the modified terms.</p>

            <h2>Contact</h2>
            <p>If you have questions about these terms, please contact us at legal@thewestviewgroup.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
