"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { site } from "@/config/site";

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const intents = ["a project", "a collaboration", "an opportunity"] as const;
type Intent = (typeof intents)[number];

const intentMessages: Record<Intent, string> = {
  "a project": "Hi Vaibhav! I have a project in mind and would love to discuss it with you.",
  "a collaboration": "Hi Vaibhav! I'm interested in collaborating with you. I'd love to discuss the details.",
  "an opportunity": "Hi Vaibhav! I have an opportunity I'd like to discuss with you.",
};

const invitation =
  "Hello! Have a project, collaboration or opportunity in mind? I’d love to hear about it.";

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<Intent | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  // Close the panel when the visitor navigates to another page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const prefilled = encodeURIComponent(
    intent
      ? intentMessages[intent]
      : "Hi Vaibhav! I have a project, collaboration or opportunity in mind.",
  );
  const whatsappHref = `${site.whatsapp}?text=${prefilled}`;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="whatsapp-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Chat on WhatsApp"
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="max-h-[calc(100dvh-2rem)] w-[min(23rem,calc(100vw-2rem))] origin-bottom-right overflow-y-auto rounded-2xl border border-line bg-panel shadow-2xl shadow-black/50"
          >
            <div className="relative overflow-hidden bg-[#0f766e] px-4 py-4 text-white">
              <span aria-hidden className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 font-serif text-lg ring-1 ring-white/20">
                  VM
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0f766e] bg-[#8ef0b5]" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{site.name}</p>
                  <p className="truncate text-xs text-white/75">WhatsApp · Open to conversations</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => close()}
                  aria-label="Close WhatsApp chat"
                  className="rounded-full p-2 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              className="max-h-[45vh] overflow-y-auto overscroll-contain px-4 pb-5 pt-4"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(37,211,102,0.06), transparent 45%), radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
                backgroundSize: "auto, 18px 18px",
              }}
            >
              <p className="mb-4 text-center text-[10px] uppercase tracking-[0.16em] text-neutral-600">Today</p>
              <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-line bg-ink px-3.5 py-3 text-sm leading-relaxed text-neutral-300 shadow-sm">
                {invitation}
                <span className="mt-2 flex items-center justify-end gap-1 text-[10px] text-neutral-500">
                  Just now
                  <span aria-hidden className="text-[#8ef0b5]">✓✓</span>
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-600">What is it about?</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {intents.map((option) => {
                    const selected = intent === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setIntent(selected ? null : option)}
                        className={`rounded-full border px-2.5 py-1.5 text-[11px] transition-colors ${
                          selected
                            ? "border-[#25D366]/50 bg-[#25D366]/10 text-[#8ef0b5]"
                            : "border-line text-neutral-400 hover:border-neutral-500 hover:text-white"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-line p-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => close(false)}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#062b16] transition-colors hover:bg-[#1faa59]"
              >
                <WhatsAppIcon size={18} />
                {"let's yap"}
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-2 text-center text-[10px] text-neutral-600">Opens WhatsApp in a new tab</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        aria-expanded={open}
        aria-controls={open ? "whatsapp-panel" : undefined}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#062b16] shadow-lg shadow-black/30 transition-all duration-200 hover:scale-[1.03]"
      >
        {open ? (
          <X size={24} />
        ) : (
          <>
            <WhatsAppIcon size={28} />
            <span className="absolute right-0 top-0 flex h-3.5 w-3.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-ink bg-accent" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
