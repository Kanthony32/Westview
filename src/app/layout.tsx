import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: {
    default: "The Westview Group | Grassroots Sports & Entertainment Platform",
    template: "%s | The Westview Group",
  },
  description:
    "We bridge grassroots sports and entertainment, unlocking year-round revenue streams and creating lasting memories for athletes, fans, and partners.",
  keywords: [
    "grassroots sports",
    "basketball",
    "athlete development",
    "NIL",
    "sports entertainment",
    "events",
    "scouting",
  ],
  metadataBase: new URL("https://thewestviewgroup.com"),
  openGraph: {
    title: "The Westview Group",
    description:
      "Reinventing Grassroots Sports Through Innovation + Collaboration",
    type: "website",
    locale: "en_US",
    siteName: "The Westview Group",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "The Westview Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Westview Group",
    description:
      "Reinventing Grassroots Sports Through Innovation + Collaboration",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-montserrat antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
        <ScrollToTop />
      </body>
    </html>
  );
}
