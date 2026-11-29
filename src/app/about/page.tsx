import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionPage from "@/components/SectionPage";
import { profileLinks } from "@/config/profile";
import { site } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/about");

export default function AboutPage() {
  return (
    <SectionPage href="/about">
      <div className="grid gap-14 lg:grid-cols-[1fr_19rem] lg:gap-20">
        <div>
          <p className="max-w-3xl font-serif text-4xl leading-[1.05] text-neutral-100 md:text-6xl">
            I&apos;m Vaibhav M.V., founder and CEO of ZAWDX — an engineer who builds with AI.
          </p>
          <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-neutral-400">
            <p>
              My interests are AI, software engineering, automation and entrepreneurship. I learn by shipping
              projects, not by waiting until something is perfect.
            </p>
            <p>
              As founder and CEO, most of my time goes into ZAWDX — building, shipping, and learning in public. The
              rest goes into experiments with agents, interfaces and tools that remove busywork.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <Link
              href="/projects"
              className="rounded bg-accent px-5 py-3 font-medium text-white transition-colors hover:bg-accent/80"
            >
              See projects
            </Link>
            <Link
              href="/principles"
              className="inline-flex items-center gap-1.5 rounded border border-line px-5 py-3 text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
            >
              Read principles <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <aside className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Quick facts</p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {[
              { label: "Role", value: "Founder & CEO, ZAWDX" },
              { label: "Based in", value: "India" },
              { label: "Currently", value: "Building ZAWDX" },
              { label: "Focus", value: "AI, product, automation" },
              { label: "Learning", value: "In public" },
            ].map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-neutral-600">{fact.label}</dt>
                <dd className="mt-1.5 text-neutral-200">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-neutral-500">
            The fastest way to reach me is{" "}
            <a href={`mailto:${site.email}`} className="text-neutral-300 underline-offset-4 hover:text-white hover:underline">
              email
            </a>
            .
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {profileLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-500 transition-colors hover:text-white"
                >
                  <Icon size={14} /> {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.zawdx}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            ZAWDX on LinkedIn <ArrowUpRight size={14} />
          </a>
        </aside>
      </div>
    </SectionPage>
  );
}
