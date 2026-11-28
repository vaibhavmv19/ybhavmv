import NewsList from "@/components/NewsList";
import SectionPage from "@/components/SectionPage";
import { getPosts } from "@/lib/news";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/news");

export default function NewsPage() {
  const posts = getPosts();

  return (
    <SectionPage href="/news">
      {posts.length ? (
        <NewsList posts={posts} />
      ) : (
        <p className="border-y border-line py-10 text-neutral-400">No updates yet. The first one is being written.</p>
      )}
    </SectionPage>
  );
}
