import type { MetadataRoute } from "next";
import { sections } from "@/config/navigation";
import { site } from "@/config/site";
import { getPosts } from "@/lib/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts[0] ? new Date(posts[0].date) : new Date();
  const pages = sections
    .filter((section) => section.href !== "/news")
    .map((section) => ({
      url: `${site.url}${section.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...pages,
    { url: `${site.url}/news`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((post) => ({
      url: `${site.url}/news/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
