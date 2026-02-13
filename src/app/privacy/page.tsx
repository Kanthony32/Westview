import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "The Westview Group privacy policy.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose">
            <p className="text-sm text-smoke mb-6">Last updated: January 2024</p>

            <h2>Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out a form, send us an email, or otherwise communicate with us. This may include your name, email address, phone number, organization, and any other information you choose to provide.</p>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to respond to your inquiries, provide our services, send you marketing communications (with your consent), and improve our website and services.</p>

            <h2>Information Sharing</h2>
            <p>We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this policy. We may share information with trusted third parties who assist us in operating our website and conducting our business.</p>

            <h2>Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.</p>

            <h2>Cookies</h2>
            <p>Our website may use cookies to enhance your experience. You can choose to disable cookies through your browser settings, though this may affect some features of the site.</p>

            <h2>Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us using the information below.</p>

            <h2>Contact</h2>
            <p>If you have questions about this privacy policy, please contact us at privacy@thewestviewgroup.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
