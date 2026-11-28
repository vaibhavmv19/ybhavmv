"use client";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Link = { label: string; href: string };
type Group = "Sections" | "Connect" | "Actions";
type Entry = {
  id: string;
  label: string;
  hint?: string;
  group: Group;
  href?: string;
  external?: boolean;
  action?: "copy-email" | "top";
  keywords?: string;
};

function host(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "Link";
  }
}

export default function CommandPalette({ sections, socials, email }: { sections: Link[]; socials: Link[]; email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const entries = useMemo<Entry[]>(
    () => [
      ...sections.map((s) => ({ id: s.href, label: s.label, hint: "Section", group: "Sections" as const, href: s.href })),
      ...socials.map((s) => ({ id: s.href, label: s.label, hint: host(s.href), group: "Connect" as const, href: s.href, external: true })),
      { id: "copy-email", label: "Copy email address", hint: email, group: "Actions" as const, action: "copy-email" as const, keywords: email },
      { id: "top", label: "Back to top", hint: "Scroll", group: "Actions" as const, action: "top" as const },
    ],
    [sections, socials, email],
  );

  const q = query.trim().toLowerCase();
  const filtered = q ? entries.filter((e) => `${e.label} ${e.hint ?? ""} ${e.keywords ?? ""}`.toLowerCase().includes(q)) : entries;

  // Global shortcut (Ctrl/Cmd+K) and the nav trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  // Focus, scroll lock and focus restoration while open.
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActive(0);
    setCopied(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(t);
      restoreRef.current?.focus();
    };
  }, [open]);

  useEffect(() => { setActive(0); }, [query]);

  // Keep the highlighted row visible when arrowing through a long list.
  useEffect(() => {
    if (open) document.getElementById(`cmd-item-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const run = async (entry: Entry) => {
    if (entry.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(email);
        setCopied(true);
      } catch {
        window.location.href = `mailto:${email}`;
      }
      return;
    }
    setOpen(false);
    if (entry.action === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!entry.href) return;
    const href = pathname === "/" && entry.href.startsWith("/#") ? entry.href.slice(1) : entry.href;
    if (href.startsWith("#")) {
      window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 0);
    } else if (href.startsWith("/")) {
      router.push(href);
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return open ? (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm sm:pt-[14vh]"
      onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="w-full max-w-lg overflow-hidden rounded-lg border border-line bg-panel shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="shrink-0 text-neutral-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
              } else if (e.key === "Enter" && filtered[active]) {
                e.preventDefault();
                void run(filtered[active]);
              }
            }}
            placeholder="Search sections, links, actions…"
            aria-label="Search sections, links and actions"
            aria-controls="command-list"
            aria-activedescendant={filtered[active] ? `cmd-item-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-neutral-500 sm:block">esc</kbd>
        </div>

        <div id="command-list" role="listbox" aria-label="Results" className="max-h-[min(60vh,22rem)] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-10 text-center text-sm text-neutral-500">No results for “{query}”.</p>
          ) : (
            filtered.map((entry, i) => {
              const firstOfGroup = i === 0 || filtered[i - 1].group !== entry.group;
              return (
                <div key={entry.id} role="presentation">
                  {firstOfGroup && (
                    <p className="px-3 pb-1 pt-3 text-[10px] uppercase tracking-[0.16em] text-neutral-600">{entry.group}</p>
                  )}
                  <button
                    id={`cmd-item-${i}`}
                    type="button"
                    role="option"
                    aria-selected={active === i}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => void run(entry)}
                    className={`flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm transition-colors ${active === i ? "bg-white/5 text-white" : "text-neutral-300"}`}
                  >
                    <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                    {entry.action === "copy-email" && copied ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-neutral-400"><Check size={13} />Copied</span>
                    ) : entry.action === "copy-email" ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-neutral-500"><Copy size={12} />{entry.hint}</span>
                    ) : entry.external ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-neutral-500">{entry.hint}<ArrowUpRight size={12} /></span>
                    ) : (
                      <span className="shrink-0 text-xs text-neutral-500">{entry.hint}</span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2 text-[11px] text-neutral-500">
          <span className="flex gap-3"><span>↑↓ navigate</span><span>↵ select</span></span>
          <span>{filtered.length} {filtered.length === 1 ? "result" : "results"}</span>
        </div>
      </div>
    </div>
  ) : null;
}
