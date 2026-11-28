"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";

export default function Nav({ name, links }: { name: string; links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [mod, setMod] = useState("Ctrl");

  useEffect(() => {
    if (/Mac|iPhone|iPad|iPod/.test(navigator.platform)) setMod("⌘");
  }, []);

  // Scroll spy + reading progress. One rAF-throttled handler for both.
  useEffect(() => {
    const ids = links.filter((l) => l.href.startsWith("#")).map((l) => l.href.slice(1));
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY + 96;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links]);

  const openPalette = () => window.dispatchEvent(new Event("open-command-palette"));
  const resolve = (href: string) => (href.startsWith("#") && !onHome ? `/${href}` : href);
  const isActive = (href: string) =>
    href.startsWith("#") ? active === href.slice(1) : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href={onHome ? "#top" : "/"} className="shrink-0 font-serif text-xl text-white">{name}</Link>
        <ul className="hidden gap-4 text-sm md:flex">
          {links.map((l) => {
            const current = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={resolve(l.href)}
                  aria-current={current ? "location" : undefined}
                  className={`relative py-4 transition-colors ${current ? "text-white" : "text-neutral-400 hover:text-white"}`}
                >
                  {l.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-300 ${current ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu"
            className="hidden items-center gap-2 rounded border border-line px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-neutral-500 hover:text-white sm:inline-flex"
          >
            <Search size={14} />
            <span>Search</span>
            <kbd className="ml-1 rounded border border-line bg-panel px-1.5 py-0.5 font-sans text-[10px] text-neutral-500">{mod} K</kbd>
          </button>
          <button type="button" onClick={openPalette} aria-label="Open command menu" className="p-2 text-neutral-300 transition-colors hover:text-white sm:hidden">
            <Search size={20} />
          </button>
          <button
            type="button"
            className="p-2 text-neutral-300 transition-colors hover:text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-ink px-6 py-2 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={resolve(l.href)} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3 text-lg text-neutral-200 last:border-0">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
