import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { getNextSection, getSection } from "@/config/navigation";

export default function SectionPage({ href, children }: { href: string; children: React.ReactNode }) {
  const section = getSection(href);
  const next = getNextSection(href);
  if (!section) return null;

  return (
    <main id="top" className="mx-auto max-w-6xl px-6 pb-24 pt-14 md:pt-20">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
        <Link href="/" className="transition-colors hover:text-white">Index</Link>
        <span aria-hidden>/</span>
        <span className="text-accent">{section.label}</span>
      </nav>

      <header className="mt-10 grid gap-6 border-b border-line pb-12 md:grid-cols-[13rem_1fr] md:gap-12 md:pb-16">
        <p aria-hidden className="font-serif text-6xl italic leading-none text-neutral-800 md:pt-2">{section.number}</p>
        <div>
          <h1 className="break-words font-serif text-[clamp(3rem,10vw,6rem)] leading-[0.9] tracking-tight text-white">{section.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">{section.description}</p>
        </div>
      </header>

      <div className="py-14 md:py-20">
        <FadeIn>{children}</FadeIn>
      </div>

      <nav aria-label="Section navigation" className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-neutral-500 transition-colors hover:text-white">
          <ArrowLeft size={14} /> All sections
        </Link>
        <Link href={next.href} className="group inline-flex items-center gap-2 text-neutral-300 transition-colors hover:text-white">
          <span className="text-neutral-600">{next.number}</span>
          Next — {next.label}
          <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </nav>
    </main>
  );
}
