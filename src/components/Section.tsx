import FadeIn from "@/components/FadeIn";

export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-14 border-t border-line py-20 md:py-28">
      <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
        <h2 className="font-serif text-3xl text-white md:sticky md:top-24 md:self-start md:text-4xl">{title}</h2>
        <FadeIn>{children}</FadeIn>
      </div>
    </section>
  );
}
