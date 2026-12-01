"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

type NavLink = { href: string; label: string };

export default function Nav({ name, links, mobileLinks }: { name: string; links: NavLink[]; mobileLinks: NavLink[] }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [mod, setMod] = useState("Ctrl");

  useEffect(() => {
    if (/Mac|iPhone|iPad|iPod/.test(navigator.platform)) setMod("⌘");
  }, []);

  // Reading progress for the current page.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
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
  }, [pathname]);

  const openPalette = () => window.dispatchEvent(new Event("open-command-palette"));
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <span aria-hidden className="nav-beam pointer-events-none absolute inset-x-0 top-0 h-0.5" />
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-serif text-xl text-white">
          <span className="nav-logo">{name}</span>
          <span aria-hidden className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70 [animation-duration:2.4s]" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        </Link>
        <ul className="hidden gap-3 text-sm md:flex lg:gap-4">
          {links.map((link) => {
            const current = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`relative py-4 transition-colors ${current ? "text-white" : "text-neutral-400 hover:text-white"}`}
                >
                  {link.label}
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
            aria-label={`Search — open command menu (${mod} K)`}
            className="hidden items-center gap-2 rounded border border-line px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-neutral-500 hover:text-white lg:inline-flex"
          >
            <Search size={14} />
            <span>Search</span>
            <kbd className="ml-1 rounded border border-line bg-panel px-1.5 py-0.5 font-sans text-[10px] text-neutral-500">{mod} K</kbd>
          </button>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu"
            className="p-2 text-neutral-300 transition-colors hover:text-white lg:hidden"
          >
            <Search size={20} />
          </button>
        </div>
      </nav>

      <nav aria-label="Sections" className="border-t border-line md:hidden">
        <ul className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-3 px-6 text-[11px] uppercase tracking-[0.14em]">
          {mobileLinks.map((link) => {
            const current = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`relative flex h-10 items-center transition-colors ${current ? "text-white" : "text-neutral-400 hover:text-white"}`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-300 ${current ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
