import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroGrid from "@/components/HeroGrid";
import NewsList from "@/components/NewsList";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import Reveal from "@/components/Reveal";
import { profileLinks } from "@/config/profile";
import { sections } from "@/config/navigation";
import { site } from "@/config/site";
import { getPosts } from "@/lib/news";

const fade = "linear-gradient(to bottom, #000 55%, transparent)";

export default function Home() {
  const posts = getPosts();

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": `${site.url}/#profile`,
            url: site.url,
            name: `${site.name} — Founder & CEO of ZAWDX`,
            isPartOf: { "@id": `${site.url}/#website` },
            mainEntity: { "@id": `${site.url}/#person` },
            about: { "@id": `${site.url}/#person` },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ maskImage: fade, WebkitMaskImage: fade }}>
          <HeroGrid />
        </div>
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-6 pb-14 pt-28">
          <div className="mb-auto">
            <div className="meta-enter flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:gap-6 sm:text-[11px]">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 [animation-duration:2.8s]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="meta-shimmer">Building ZAWDX</span>
              </span>
              <span className="whitespace-nowrap">
                Portfolio <span className="meta-slash text-accent">/</span>{" "}
                <span className="meta-shimmer meta-shimmer-slow">{new Date().getFullYear()}</span>
              </span>
            </div>
            <div className="relative mt-3 h-px overflow-hidden bg-line" aria-hidden>
              <span className="meta-glint absolute inset-y-0 left-0 w-[28%] bg-gradient-to-r from-transparent via-accent/80 to-transparent" />
            </div>
          </div>
          <Reveal>
            <h1 className="font-serif text-[clamp(4.5rem,18vw,14rem)] leading-[0.82] tracking-tight text-white">
              <span className="block">Vaibhav</span>
              <span className="block pl-[0.4em] text-neutral-500">M.V.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.25} className="mt-12 grid gap-8 border-t border-line pt-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xl text-neutral-200">{site.title}</p>
              <p className="mt-3 max-w-md leading-relaxed text-neutral-400">
                Building ZAWDX, and exploring AI, software engineering and automation.
              </p>
              <p className="mt-5 flex items-center gap-3 text-sm text-neutral-400">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                Reachable by email
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/80"
              >
                View projects
              </Link>
              {profileLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-line px-5 py-3 text-sm text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <section className="border-t border-line py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">01 / About</p>
            <div>
              <p className="max-w-3xl font-serif text-4xl leading-[1.05] text-white md:text-6xl">
                I&apos;m the founder and CEO of ZAWDX, building with AI.
              </p>
              <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
                  My interests are AI, software engineering, automation and entrepreneurship. I learn by shipping
                  projects — most of my time right now goes into ZAWDX.
                </p>
                <Link
                  href="/about"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  More about me <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">05 / Selected work</p>
              <h2 className="mt-3 font-serif text-5xl text-white md:text-6xl">What I am building.</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white">
              All projects <ArrowUpRight size={14} />
            </Link>
          </div>
          <ProjectsShowcase />
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Index</p>
              <p className="mt-3 max-w-[12rem] text-sm leading-relaxed text-neutral-500">
                Every section has its own page. Pick a thread.
              </p>
            </div>
            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <li key={section.href} className={`bg-ink ${section.href === "/contact" ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <Link
                    href={section.href}
                    className="group flex h-full items-start justify-between gap-4 p-5 transition-colors hover:bg-panel md:p-6"
                  >
                    <span className="flex min-w-0 gap-4 md:gap-5">
                      <span className="font-serif text-sm italic leading-6 text-neutral-700 transition-colors group-hover:text-accent">
                        {section.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-2xl text-white md:text-3xl">{section.label}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-neutral-500">{section.blurb}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="mt-1 shrink-0 text-neutral-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">06 / News</p>
              <h2 className="mt-3 font-serif text-5xl text-white md:text-6xl">From the build log.</h2>
            </div>
            <Link href="/news" className="inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-white">
              All updates <ArrowUpRight size={14} />
            </Link>
          </div>
          {posts.length ? (
            <NewsList posts={posts.slice(0, 3)} />
          ) : (
            <p className="border-y border-line py-10 text-neutral-400">No updates yet — the first one is being written.</p>
          )}
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">09 / Contact</p>
            <div>
              <h2 className="max-w-2xl font-serif text-5xl leading-[0.95] text-white md:text-7xl">
                Have something in mind? Let&apos;s talk.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-neutral-400">
                The quickest way to reach me is email. Projects, collaborations and opportunities are all welcome.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-8 inline-block break-all bg-[linear-gradient(#b3262e,#b3262e)] bg-[length:0%_2px] bg-bottom bg-no-repeat pb-2 font-serif text-3xl text-white transition-[background-size] duration-500 hover:bg-[length:100%_2px] sm:text-5xl"
              >
                {site.email}
              </a>
              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <Link href="/contact" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
                  Contact page <ArrowUpRight size={14} />
                </Link>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white"
                >
                  WhatsApp <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
