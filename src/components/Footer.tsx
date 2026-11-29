import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profileLinks } from "@/config/profile";
import { sections } from "@/config/navigation";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-serif text-4xl text-white">{site.name}</p>
            <p className="mt-2 text-sm text-neutral-500">{site.title}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {profileLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-400 transition-colors hover:text-white"
                >
                  <Icon size={15} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="mt-10 border-t border-line pt-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-600">Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:grid-cols-3 lg:grid-cols-5">
            {sections.map((section) => (
              <li key={section.href}>
                <Link href={section.href} className="inline-flex items-baseline gap-2 text-neutral-400 transition-colors hover:text-white">
                  <span className="font-serif text-[11px] italic text-neutral-700">{section.number}</span>
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Based in India</span>
            <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
            <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              Back to top <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
