import SectionPage from "@/components/SectionPage";
import Lab from "@/components/Lab";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/lab");

export default function LabPage() {
  return (
    <SectionPage href="/lab">
      <div className="grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-16">
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">
            A live Dijkstra pathfinder. Move the start and end points, draw walls, then run it to watch the search
            spread and the shortest path appear.
          </p>
          <div className="mt-10">
            <Lab />
          </div>
        </div>
        <aside className="h-fit border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">How to use it</p>
          <ol className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-400">
            <li><span className="mr-2 font-serif italic text-accent">01</span>Drag the start and end points.</li>
            <li><span className="mr-2 font-serif italic text-accent">02</span>Draw walls by clicking or dragging across cells.</li>
            <li><span className="mr-2 font-serif italic text-accent">03</span>Run the search and watch the frontier move.</li>
          </ol>
          <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-neutral-500">
            Built as a small experiment in algorithms and interface feedback. More lab notes will land in the build log.
          </p>
        </aside>
      </div>
    </SectionPage>
  );
}
