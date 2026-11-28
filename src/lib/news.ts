import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const newsDir = path.join(process.cwd(), "content", "news");

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  project?: string;
  link?: string;
  html: string;
  readingTime: number;
};

function countReadingTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Reads content/news/*.md. Files starting with "_" are treated as templates and ignored.
export function getPosts(): NewsPost[] {
  if (!fs.existsSync(newsDir)) return [];
  return fs
    .readdirSync(newsDir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(newsDir, file), "utf8");
      const { data, content } = matter(raw);
      const html = marked.parse(content, { async: false }) as string;
      const rawDate = data.date;
      const date = rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : String(rawDate ?? "");
      const tags = Array.isArray(data.tags)
        ? data.tags.map(String)
        : typeof data.tags === "string"
          ? data.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
          : [];
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? "Untitled"),
        date,
        summary: String(data.summary ?? ""),
        tags,
        project: data.project ? String(data.project) : undefined,
        link: data.link ? String(data.link) : undefined,
        html,
        readingTime: countReadingTime(html),
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
