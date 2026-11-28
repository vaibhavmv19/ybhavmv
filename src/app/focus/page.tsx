import SectionPage from "@/components/SectionPage";
import { focusAreas } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/focus");

export default function FocusPage() {
  return (
    <SectionPage href="/focus">
      <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
        Three threads run through most of what I build. They overlap on purpose: the interesting work usually lives
        where they meet.
      </p>

      <ol className="mt-10 border-t border-line">
        {focusAreas.map((area, index) => (
          <li
            key={area.title}
            className="group grid gap-5 border-b border-line py-10 md:grid-cols-[4rem_1fr_15rem] md:gap-10 md:py-12"
          >
            <span className="font-serif text-2xl italic leading-none text-neutral-700 transition-colors group-hover:text-accent">
              0{index + 1}
            </span>
            <div>
              <h2 className="font-serif text-4xl leading-tight text-white transition-transform duration-500 group-hover:translate-x-1 md:text-5xl">
                {area.title}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-neutral-400">{area.description}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 md:justify-end">
              {area.tags.map((tag) => (
                <li key={tag} className="h-fit rounded-full border border-line px-2.5 py-1 text-[11px] text-neutral-400">
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
