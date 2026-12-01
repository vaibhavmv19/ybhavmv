import { sections } from "@/config/navigation";
import { site } from "@/config/site";
import { getPosts } from "@/lib/news";

export const dynamic = "force-static";

// A plain-text profile for AI crawlers and answer engines.
export function GET() {
  const posts = getPosts();
  const pages = sections
    .map((section) => `- [${section.label}](${site.url}${section.href}): ${section.description}`)
    .join("\n");
  const news = posts.length
    ? posts.map((post) => `- [${post.title}](${site.url}/news/${post.slug}): ${post.summary} (${post.date})`).join("\n")
    : "- No posts yet.";

  const body = `# ${site.name}

> ${site.description}

## Key facts
- Name: ${site.name} (also written Vaibhav MV or Vaibhav M V)
- Role: Founder & CEO of ZAWDX
- Focus: AI systems, product engineering, automation and entrepreneurship
- Based in: India
- Website: ${site.url}
- Email: ${site.email}
- LinkedIn: ${site.linkedin}
- ZAWDX: ${site.zawdx}
- Instagram: ${site.instagram}

## Pages
${pages}

## News
${news}

## Machine-readable
- Sitemap: ${site.url}/sitemap.xml
- RSS: ${site.url}/news/rss.xml
- Robots: ${site.url}/robots.txt
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
