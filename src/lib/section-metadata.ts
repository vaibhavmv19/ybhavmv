import type { Metadata } from "next";
import { getSection } from "@/config/navigation";
import { site } from "@/config/site";

// Shared metadata for the standalone section pages.
export function sectionMetadata(href: string): Metadata {
  const section = getSection(href);
  if (!section) return {};
  const title = section.label === "News" ? "News" : section.title;
  return {
    title,
    description: section.description,
    alternates: { canonical: href, types: { "application/rss+xml": "/news/rss.xml" } },
    openGraph: {
      type: "website",
      url: `${site.url}${href}`,
      title: `${title} | ${site.name}`,
      description: section.description,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description: section.description },
  };
}
