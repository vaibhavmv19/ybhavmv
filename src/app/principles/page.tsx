import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionPage from "@/components/SectionPage";
import { principles } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/principles");

export default function PrinciplesPage() {
  return (
    <SectionPage href="/principles">
      <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
        Three rules I keep coming back to. They are not slogans — they are the checks I run before deciding what to
        build and how to build it.
      </p>

      <ol className="mt-10 border-t border-line">
        {principles.map((principle, index) => (
          <li
            key={principle.title}
            className="group grid gap-4 border-b border-line py-10 md:grid-cols-[4rem_1fr] md:gap-10 md:py-12"
          >
            <span className="font-serif text-2xl italic leading-none text-neutral-700 transition-colors group-hover:text-accent">
              0{index + 1}
            </span>
            <div>
              <h2 className="font-serif text-4xl leading-tight text-white transition-transform duration-500 group-hover:translate-x-1 md:text-5xl">
                {principle.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">{principle.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm">
        <p className="max-w-md leading-relaxed text-neutral-500">
          The best test of a principle is whether it survives contact with a real project.
        </p>
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
          See them applied <ArrowUpRight size={14} />
        </Link>
      </div>
    </SectionPage>
  );
}
