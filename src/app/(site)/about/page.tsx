import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { story, philosophy } from "@/lib/content";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "The house of ÉLUNOR: its story, philosophy, and the craft behind each fragrance.",
};

const craft = [
  {
    title: "Small batches",
    body: "Every fragrance is blended in limited runs and rested before it is bottled, never rushed to volume.",
  },
  {
    title: "Materials first",
    body: "We source a short list of materials and return to them often, choosing depth over novelty.",
  },
  {
    title: "Composed to last",
    body: "Each scent is built as a timeline, designed to change slowly across an entire evening.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="The house"
        title="A memory you can wear"
        lead="ÉLUNOR began with one idea: that scent is the closest thing we have to memory, and that luxury is the restraint to leave space for it."
      />

      {/* Story split */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-card">
              <Image
                src={img("about-atelier", 1100, 1375)}
                alt="The ÉLUNOR atelier"
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl font-light leading-[1.08] md:text-5xl">
              {story.heading}
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground">
              {story.body}
            </p>
            <p className="mt-9 max-w-md border-l border-gold/40 pl-6 font-display text-2xl font-light italic leading-snug text-foreground/90">
              {story.quote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl font-light leading-[1.1] md:text-5xl">
              {philosophy.heading}
            </h2>
          </Reveal>
          <Stagger className="mt-16 grid grid-cols-1 gap-px md:grid-cols-3">
            {philosophy.pillars.map((p) => (
              <StaggerItem
                key={p.title}
                className="border-t border-hairline px-2 py-8 md:border-l md:border-t-0 md:px-10 md:py-2 md:first:border-l-0"
              >
                <h3 className="font-display text-3xl font-light text-gold-soft">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Craft */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] md:text-5xl">
            How it is made
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
          {craft.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <h3 className="font-display text-2xl font-light text-foreground">
                {c.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
