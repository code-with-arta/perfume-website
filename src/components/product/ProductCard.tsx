import Link from "next/link";
import Image from "next/image";
import { formatPrice, type Perfume } from "@/lib/perfumes";
import { productPhoto } from "@/lib/media";
import { AddToCartButton } from "@/components/product/AddToCartButton";

export function ProductCard({
  perfume,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  perfume: Perfume;
  sizes?: string;
}) {
  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-card">
        <Link
          href={`/product/${perfume.slug}`}
          aria-label={`View ${perfume.name}`}
          className="absolute inset-0 z-10"
        />
        <Image
          src={productPhoto(perfume.slug)}
          alt={`${perfume.name} bottle`}
          fill
          sizes={sizes}
          className="object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Quick view */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-3 p-5 opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
            {perfume.notes.top.join(", ")} · {perfume.notes.base.join(", ")}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              href={`/product/${perfume.slug}`}
              className="rounded-full border border-foreground/30 px-5 py-2 text-[0.66rem] uppercase tracking-luxe text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              View
            </Link>
            <AddToCartButton
              perfume={perfume}
              label="Add"
              className="px-5 py-2 text-[0.66rem]"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-light leading-tight">
            {perfume.name}
          </h3>
          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            {perfume.family}
          </p>
        </div>
        <span className="pt-1 text-sm tabular-nums text-foreground/90">
          {formatPrice(perfume.price)}
        </span>
      </div>
    </article>
  );
}
