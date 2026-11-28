import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import GitHubActivity from "@/components/GitHubActivity";
import HeroGrid from "@/components/HeroGrid";
import Lab from "@/components/Lab";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { githubUrl, projects, site, tech } from "@/config/site";

const profileLinks = [
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "Instagram", href: site.instagram, Icon: Instagram },
  { label: "WhatsApp", href: site.whatsapp, Icon: MessageCircle },
  ...(githubUrl ? [{ label: "GitHub", href: githubUrl, Icon: Github }] : []),
];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#lab", label: "Lab" },
  { href: "#projects", label: "Projects" },
  { href: "#technology", label: "Technology" },
  ...(githubUrl ? [{ href: "#github", label: "GitHub" }] : []),
  { href: "#contact", label: "Contact" },
];

const fade = "linear-gradient(to bottom, #000 55%, transparent)";

export default function Home() {
  return (
    <>
      <Nav name={site.name} links={navLinks} />
      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0" style={{ maskImage: fade, WebkitMaskImage: fade }}>
            <HeroGrid />
          </div>
          <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-6 pb-14 pt-28">
            <Reveal>
              <h1 className="font-serif text-[clamp(4.5rem,18vw,14rem)] leading-[0.82] tracking-tight text-white">
                <span className="block">Vaibhav</span>
                <span className="block pl-[0.4em] text-neutral-500">M.V.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.25} className="mt-12 grid gap-8 border-t border-line pt-6 md:grid-cols-[1fr_auto] md:items-end">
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
                <a href="#projects" className="rounded bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/80">View projects</a>
                {profileLinks.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-line px-5 py-3 text-sm text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white">
                    <Icon size={16} />{label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6">
          <Section id="about" title="About">
            <p className="max-w-2xl font-serif text-3xl leading-snug text-neutral-100 md:text-4xl">
              I am a founder and engineer who builds with AI.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
              My interests are AI, software engineering, automation and entrepreneurship, and I learn by shipping projects.
            </p>
          </Section>

          <Section id="lab" title="Engineering lab">
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-neutral-400">
              A live Dijkstra pathfinder. Move the start and end points, draw walls, then run it to watch the search spread and the shortest path appear.
            </p>
            <Lab />
          </Section>

          <Section id="projects" title="Projects">
            <ul className="divide-y divide-line border-y border-line">
              {projects.map((p) => (
                <li key={p.name} className="group relative py-10">
                  <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-sm text-neutral-500">{p.tag}</p>
                      <h3 className="mt-2 font-serif text-6xl text-white transition-transform duration-500 group-hover:translate-x-3 md:text-8xl">{p.name}</h3>
                    </div>
                    <div className="max-w-xs">
                      <p className="leading-relaxed text-neutral-400">{p.description}</p>
                      {p.status && <p className="mt-3 text-sm text-neutral-300">Status: {p.status}</p>}
                      {p.stack?.length ? <p className="mt-2 text-sm text-neutral-500">{p.stack.join(", ")}</p> : null}
                      {p.links?.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-white underline-offset-4 hover:underline">
                          {l.label}<ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                  <span aria-hidden className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-[width] duration-700 group-hover:w-full" />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="technology" title="Technology">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-serif text-4xl text-neutral-600 md:text-6xl">
              {tech.map((t, i) => (
                <li key={t} className="transition-colors duration-300 hover:text-white">
                  {t}
                  {i < tech.length - 1 && <span className="ml-5 text-accent" aria-hidden>/</span>}
                </li>
              ))}
            </ul>
          </Section>

          <GitHubActivity />

          <Section id="contact" title="Contact">
            <p className="max-w-md text-lg text-neutral-400">The quickest way to reach me is email.</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block break-all bg-[linear-gradient(#b3262e,#b3262e)] bg-[length:0%_2px] bg-bottom bg-no-repeat pb-2 font-serif text-3xl text-white transition-[background-size] duration-500 hover:bg-[length:100%_2px] sm:text-5xl"
            >
              {site.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-6 text-neutral-400">
              {profileLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-white"><Icon size={16} />{label}</a>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-neutral-500">© {new Date().getFullYear()} {site.name}</footer>
    </>
  );
}
