import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { getPerfume, perfumes, formatPrice } from "@/lib/perfumes";
import { productPhoto } from "@/lib/media";
import { AddToCartButton } from "@/components/product/AddToCartButton";

export function generateStaticParams() {
  return perfumes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/product/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const perfume = getPerfume(slug);
  if (!perfume) return { title: "Not found" };
  return { title: perfume.name, description: perfume.description };
}

const tiers: { label: string; key: "top" | "heart" | "base" }[] = [
  { label: "Top", key: "top" },
  { label: "Heart", key: "heart" },
  { label: "Base", key: "base" },
];

export default async function ProductPage(props: PageProps<"/product/[slug]">) {
  const { slug } = await props.params;
  const perfume = getPerfume(slug);
  if (!perfume) notFound();

  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-28 pt-16 md:px-10 md:pb-36 md:pt-20">
      <Link
        href="/collection"
        className="group inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-luxe text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          size={15}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        Collection
      </Link>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        {/* Visual */}
        <div className="relative aspect-[4/5] overflow-hidden bg-card md:sticky md:top-28 md:self-start">
          <Image
            src={productPhoto(perfume.slug)}
            alt={`${perfume.name} bottle`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-[0.72rem] uppercase tracking-luxe text-gold">
            {perfume.family}
          </p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.02] md:text-6xl">
            {perfume.name}
          </h1>
          <p className="mt-4 font-display text-xl font-light italic text-foreground/80">
            {perfume.tagline}
          </p>

          <div className="mt-8 flex items-center gap-5">
            <span className="font-display text-3xl font-light tabular-nums">
              {formatPrice(perfume.price)}
            </span>
            <span className="text-sm text-muted-foreground">
              {perfume.volume} eau de parfum
            </span>
          </div>

          <div className="mt-8">
            <AddToCartButton perfume={perfume} />
          </div>

          <p className="mt-10 max-w-md text-base leading-relaxed text-muted-foreground">
            {perfume.description}
          </p>

          {/* Notes pyramid */}
          <div className="mt-12">
            <p className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
              Notes
            </p>
            <dl className="mt-4">
              {tiers.map((tier) => (
                <div
                  key={tier.key}
                  className="flex items-baseline justify-between gap-6 border-t border-hairline py-4"
                >
                  <dt className="font-display text-lg font-light text-gold-soft">
                    {tier.label}
                  </dt>
                  <dd className="text-right text-sm text-foreground/90">
                    {perfume.notes[tier.key].join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mood / story */}
          <div className="mt-12 border-l border-gold/40 pl-6">
            <p className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
              The mood
            </p>
            <p className="mt-3 max-w-md font-display text-xl font-light leading-snug text-foreground/90">
              {perfume.story}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
