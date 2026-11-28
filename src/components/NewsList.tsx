import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type NewsPost } from "@/lib/news";

export default function NewsList({ posts }: { posts: NewsPost[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/news/${post.slug}`}
            className="group grid gap-4 py-7 md:grid-cols-[7rem_1fr_1.5rem] md:gap-8"
          >
            <div className="flex items-center gap-3 md:block">
              <time dateTime={post.date} className="text-sm text-neutral-500">{formatDate(post.date)}</time>
              <span className="text-xs text-neutral-600 md:mt-1 md:block">{post.readingTime} min read</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-2xl leading-tight text-white transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                  {post.title}
                </h3>
                {post.project && (
                  <span className="rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px] text-accent">{post.project}</span>
                )}
              </div>
              <p className="mt-2 max-w-xl leading-relaxed text-neutral-400">{post.summary}</p>
              {post.tags.length > 0 && (
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-neutral-600">{post.tags.join(" · ")}</p>
              )}
            </div>
            <ArrowUpRight size={18} className="hidden text-neutral-600 transition-colors group-hover:text-accent md:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
