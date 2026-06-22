import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { journalPosts } from "@/lib/content";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on fragrance, scent layering, and the rituals of wearing ÉLUNOR.",
};

export default function JournalPage() {
  const [lead, ...rest] = journalPosts;
  return (
    <>
      <PageIntro
        kicker="Journal"
        title="Notes on scent"
        lead="On fragrance pyramids, layering, and the small rituals that make a scent your own."
      />

      <section className="mx-auto max-w-[1400px] px-6 pb-28 md:px-10 md:pb-36">
        {/* Lead article, full width */}
        <Reveal>
          <article className="group grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[16/10] overflow-hidden bg-card">
              <Image
                src={img(lead.seed, 1200, 750)}
                alt={lead.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
              />
            </div>
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.18em] text-gold">
                {lead.category}
              </p>
              <h2 className="mt-4 font-display text-4xl font-light leading-[1.06] md:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                {lead.excerpt}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Rest */}
        <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-card">
                  <Image
                    src={img(post.seed, 900, 675)}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="object-cover opacity-90 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
                <p className="mt-5 text-[0.7rem] uppercase tracking-[0.18em] text-gold">
                  {post.category}
                </p>
                <h3 className="mt-3 font-display text-2xl font-light leading-tight">
                  {post.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
