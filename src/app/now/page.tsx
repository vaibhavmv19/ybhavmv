import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionPage from "@/components/SectionPage";
import { now } from "@/config/site";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = sectionMetadata("/now");

export default function NowPage() {
  return (
    <SectionPage href="/now">
      <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
        A snapshot of what currently has my attention. This page changes when the work does — it is a ledger, not a
        promise.
      </p>

      <dl className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
        {now.map((item) => (
          <div key={item.label} className="group bg-ink p-8 transition-colors duration-300 hover:bg-panel">
            <dt className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">{item.label}</dt>
            <dd className="mt-4">
              <span className="block font-serif text-3xl text-white md:text-4xl">{item.value}</span>
              <span className="mt-3 block max-w-xs text-sm leading-relaxed text-neutral-500">{item.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm">
        <p className="text-neutral-500">Updated whenever the focus shifts.</p>
        <Link href="/news" className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-white">
          Read what changed <ArrowUpRight size={14} />
        </Link>
      </div>
    </SectionPage>
  );
}
