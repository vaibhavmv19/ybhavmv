import { ArrowUpRight, MessageCircle } from "lucide-react";
import SectionPage from "@/components/SectionPage";
import { profileLinks } from "@/config/profile";
import { site } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/contact");

const whatsappHref = `${site.whatsapp}?text=${encodeURIComponent(
  "Hello! Have a project, collaboration or opportunity in mind? I'd love to hear about it.",
)}`;

export default function ContactPage() {
  return (
    <SectionPage href="/contact">
      <div className="grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <div>
          <p className="max-w-2xl font-serif text-4xl leading-[1.05] text-white md:text-6xl">
            Have something in mind? Let&apos;s talk about it.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
            Whether it is a project, a collaboration or an opportunity, email is the fastest way to start. I read
            everything and reply when there is something useful to say.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block break-all bg-[linear-gradient(#b3262e,#b3262e)] bg-[length:0%_2px] bg-bottom bg-no-repeat pb-2 font-serif text-3xl text-white transition-[background-size] duration-500 hover:bg-[length:100%_2px] sm:text-5xl"
          >
            {site.email}
          </a>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/80"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded border border-line px-5 py-3 text-sm text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
            >
              Send an email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <aside className="h-fit border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">A useful first message</p>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-400">
            <li><span className="mr-2 font-serif italic text-accent">01</span>What you are building or thinking about.</li>
            <li><span className="mr-2 font-serif italic text-accent">02</span>Where you think I can help.</li>
            <li><span className="mr-2 font-serif italic text-accent">03</span>Any timeline or constraint that matters.</li>
          </ul>
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {profileLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-neutral-400 transition-colors hover:text-white"
                  >
                    <Icon size={15} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </SectionPage>
  );
}
