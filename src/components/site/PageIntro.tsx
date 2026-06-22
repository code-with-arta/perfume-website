import { Reveal } from "@/components/ui/Reveal";

export function PageIntro({
  kicker,
  title,
  lead,
}: {
  kicker?: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-20 md:px-10 md:pb-16 md:pt-28">
      <Reveal>
        {kicker && (
          <p className="text-[0.7rem] uppercase tracking-luxe text-gold">
            {kicker}
          </p>
        )}
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-light leading-[1.04] md:text-7xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {lead}
          </p>
        )}
      </Reveal>
    </section>
  );
}
