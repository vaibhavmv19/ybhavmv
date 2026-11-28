"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Nav({ name, links }: { name: string; links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-serif text-xl text-white">{name}</a>
        <ul className="hidden gap-8 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-neutral-400 transition-colors hover:text-white">{l.label}</a></li>
          ))}
        </ul>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-6 py-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-neutral-200">{l.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
