import type { Metadata } from "next";
import { perfumes } from "@/lib/perfumes";
import { ProductCard } from "@/components/product/ProductCard";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Six fragrances from the house of ÉLUNOR, each composed in small batches.",
};

export default function CollectionPage() {
  return (
    <>
      <PageIntro
        kicker="Six fragrances"
        title="The collection"
        lead="Each scent is built around a single idea, then aged until it feels like a memory you can wear."
      />
      <section className="mx-auto max-w-[1400px] px-6 pb-28 md:px-10 md:pb-36">
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {perfumes.map((perfume, i) => (
            <Reveal key={perfume.slug} delay={(i % 3) * 0.08} y={28}>
              <ProductCard perfume={perfume} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
