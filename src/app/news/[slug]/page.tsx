import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { formatDate, getPost, getPosts } from "@/lib/news";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/news/${post.slug}`,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="top" className="mx-auto max-w-3xl px-6 pb-24 pt-20 md:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            dateModified: post.date,
            author: {
              "@type": "Person",
              name: site.name,
              url: site.url,
              jobTitle: "Founder & CEO",
              worksFor: { "@type": "Organization", name: "ZAWDX", url: site.zawdx },
            },
            publisher: { "@type": "Person", name: site.name, url: site.url },
            isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
            inLanguage: "en",
            mainEntityOfPage: `${site.url}/news/${post.slug}`,
          }),
        }}
      />

      <Link href="/news" className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-white">
        <ArrowLeft size={14} /> All news
      </Link>

      <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-neutral-500">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span>{post.readingTime} min read</span>
        {post.project && (
          <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-neutral-400">{post.project}</span>
        )}
      </div>

      <h1 className="mt-5 font-serif text-5xl leading-[1.02] text-white md:text-7xl">{post.title}</h1>
      <p className="mt-6 text-xl leading-relaxed text-neutral-400">{post.summary}</p>

      <div className="mt-12 border-t border-line pt-10">
        <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
      </div>

      {post.tags.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-neutral-500">{tag}</li>
          ))}
        </ul>
      )}

      {post.link && (
        <a href={post.link} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-1 text-sm text-white underline-offset-4 hover:underline">
          Related link <ArrowUpRight size={14} />
        </a>
      )}

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm">
        <Link href="/news" className="inline-flex items-center gap-2 text-neutral-500 transition-colors hover:text-white">
          <ArrowLeft size={14} /> All news
        </Link>
        <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-white">
          Reply by email <ArrowUpRight size={14} />
        </a>
      </div>
    </main>
  );
}
