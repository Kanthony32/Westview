import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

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
  openGraph: {
    title: "The Westview Group",
    description:
      "Reinventing Grassroots Sports Through Innovation + Collaboration",
    type: "website",
    locale: "en_US",
    siteName: "The Westview Group",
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
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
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
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
