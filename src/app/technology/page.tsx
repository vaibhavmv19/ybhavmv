import SectionPage from "@/components/SectionPage";
import { tech } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/technology");

export default function TechnologyPage() {
  return (
    <SectionPage href="/technology">
      <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
        The languages, frameworks and tools I reach for. The list is a starting point, not a constraint — the right
        tool depends on the problem.
      </p>

      <ol className="mt-10 border-t border-line">
        {tech.map((item, index) => (
          <li key={item} className="group flex items-center justify-between gap-6 border-b border-line py-5 md:py-6">
            <div className="flex min-w-0 items-baseline gap-4 md:gap-8">
              <span className="shrink-0 text-[11px] tabular-nums text-neutral-600">{String(index + 1).padStart(2, "0")}</span>
              <span className="truncate font-serif text-4xl text-neutral-400 transition-colors duration-300 group-hover:text-white md:text-6xl">
                {item}
              </span>
            </div>
            <span
              aria-hidden
              className="h-px w-8 shrink-0 bg-line transition-all duration-500 group-hover:w-16 group-hover:bg-accent md:w-12"
            />
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
