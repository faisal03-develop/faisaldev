import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const display = localFont({ src: "../fonts/funnel-display.woff2", weight: "300 800", variable: "--display" });
const sans = localFont({ src: "../fonts/funnel-sans.woff2", weight: "300 800", variable: "--sans" });
const nastaliq = localFont({ src: "../fonts/nastaliq.woff2", weight: "400 700", variable: "--nastaliq", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s, by ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#05060a" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.nameUrdu,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "AI and full-stack developer",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: "COMSATS University",
  sameAs: [site.github, site.linkedin, site.upwork],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${nastaliq.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
