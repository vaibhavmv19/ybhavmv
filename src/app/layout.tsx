import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { profileLinks } from "@/config/profile";
import { mobileNavLinks, navLinks, sections } from "@/config/navigation";
import { githubUrl, site } from "@/config/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

const pageTitle = `${site.name} — Founder & CEO of ZAWDX`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pageTitle, template: `%s | ${site.name}, ZAWDX` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Technology",
  alternates: { canonical: "/", types: { "application/rss+xml": "/news/rss.xml" } },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    title: pageTitle,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};
export const viewport: Viewport = { themeColor: "#0c0c0c", colorScheme: "dark" };

// Entity data so search engines can connect the name, the role and ZAWDX.
const zawdxId = `${site.zawdx}#organization`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: ["Vaibhav MV", "Vaibhav M V", "ybhavmv"],
      url: site.url,
      email: site.email,
      jobTitle: "Founder & CEO",
      description: site.description,
      worksFor: { "@id": zawdxId },
      sameAs: [site.linkedin, site.instagram, ...(githubUrl ? [githubUrl] : [])],
      knowsAbout: [
        "Artificial intelligence",
        "Software engineering",
        "Automation",
        "Product engineering",
        "Entrepreneurship",
      ],
    },
    {
      "@type": "Organization",
      "@id": zawdxId,
      name: "ZAWDX",
      url: site.zawdx,
      sameAs: [site.zawdx],
      founder: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

const paletteSections = [
  { label: "Home", href: "/" },
  ...sections.map(({ label, href }) => ({ label, href })),
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-ink font-sans text-neutral-300 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <Nav name={site.name} links={navLinks} mobileLinks={mobileNavLinks} />
        {children}
        <Footer />
        <WhatsAppWidget />
        <CommandPalette
          sections={paletteSections}
          socials={profileLinks.map(({ label, href }) => ({ label, href }))}
          email={site.email}
        />
      </body>
    </html>
  );
}
