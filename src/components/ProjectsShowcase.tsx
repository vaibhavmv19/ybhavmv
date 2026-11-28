import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/config/site";

export default function ProjectsShowcase() {
  return (
    <div className="space-y-6">
      {projects.map((project, index) => (
        <article
          key={project.name}
          className="group relative isolate overflow-hidden border border-line bg-panel/30 transition-colors duration-500 hover:border-neutral-600"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{ background: "radial-gradient(70% 90% at 82% 12%, rgba(179,38,46,0.18), transparent 68%)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, #1b1b1b 1px, transparent 1px), linear-gradient(to bottom, #1b1b1b 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "linear-gradient(to bottom, black, transparent 78%)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent 78%)",
            }}
          />

          <div className="grid md:grid-cols-[1fr_17rem]">
            <div className="p-7 md:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  {String(index + 1).padStart(2, "0")} / {project.tag}
                </p>
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {project.status ?? "Building"}
                </p>
              </div>

              <h2 className="mt-14 font-serif text-[clamp(4rem,13vw,9rem)] leading-[0.78] tracking-tight text-white">
                {project.name}
              </h2>

              <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-400">{project.description}</p>

              {project.stack?.length ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-neutral-400">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
                {project.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-white underline-offset-4 hover:underline"
                  >
                    {link.label}
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                ))}
                <Link href="/contact" className="text-neutral-400 transition-colors hover:text-white">
                  Work with me
                </Link>
              </div>
            </div>

            <div className="relative hidden border-l border-line md:block">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[17rem] leading-none text-white/[0.035]"
              >
                {project.name.charAt(0)}
              </span>
              <div className="relative flex h-full flex-col justify-between p-7">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Venture</p>
                <div>
                  <p className="font-serif text-3xl leading-tight text-white">{project.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    Built in public, one small release at a time.
                  </p>
                  <Link
                    href="/news"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    Follow the build <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px w-0 bg-accent transition-[width] duration-700 group-hover:w-full"
          />
        </article>
      ))}

      <div className="grid gap-4 border border-dashed border-line p-8 text-sm text-neutral-500 md:grid-cols-[1fr_auto] md:items-center">
        <p>More projects are in the workshop. Notes land in the build log first.</p>
        <Link href="/news" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
          Read the build log <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
