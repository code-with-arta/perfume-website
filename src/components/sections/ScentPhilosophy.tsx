import { philosophy } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function ScentPhilosophy() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
      <Reveal>
        <h2 className="mx-auto max-w-3xl text-center font-display text-4xl font-light leading-[1.1] text-balance md:text-6xl">
          {philosophy.heading}
        </h2>
      </Reveal>

      <Stagger className="mt-20 grid grid-cols-1 gap-px md:grid-cols-3">
        {philosophy.pillars.map((pillar) => (
          <StaggerItem
            key={pillar.title}
            className="border-t border-hairline px-2 py-8 md:border-l md:border-t-0 md:px-10 md:py-2 md:first:border-l-0"
          >
            <h3 className="font-display text-3xl font-light tracking-tight text-gold-soft">
              {pillar.title}
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {pillar.body}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
