import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { profileLinks } from "@/config/profile";
import { mobileNavLinks, navLinks, sections } from "@/config/navigation";
import { site } from "@/config/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title: `${site.name} | ${site.title}`, description: site.description },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0c0c0c", colorScheme: "dark" };

const paletteSections = [
  { label: "Home", href: "/" },
  ...sections.map(({ label, href }) => ({ label, href })),
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-ink font-sans text-neutral-300 antialiased">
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
