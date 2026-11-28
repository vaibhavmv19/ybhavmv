import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SectionPage from "@/components/SectionPage";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/projects");

export default function ProjectsPage() {
  return (
    <SectionPage href="/projects">
      <ProjectsShowcase />

      <div className="mt-16 grid gap-8 border-t border-line pt-10 md:grid-cols-[13rem_1fr] md:gap-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Approach</p>
        <div>
          <p className="max-w-2xl font-serif text-3xl leading-snug text-neutral-100 md:text-4xl">
            Start with the smallest version that can be real, put it in front of people, then earn the next feature.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <Link href="/principles" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
              The principles behind it <ArrowUpRight size={14} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
              Build something together <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </SectionPage>
  );
}
