"use client";

import { useCart } from "@/lib/cart";
import type { Perfume } from "@/lib/perfumes";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  perfume,
  className,
  label = "Add to cart",
}: {
  perfume: Pick<Perfume, "slug" | "name" | "price" | "volume">;
  className?: string;
  label?: string;
}) {
  const add = useCart((s) => s.add);
  return (
    <button
      type="button"
      onClick={() =>
        add({
          slug: perfume.slug,
          name: perfume.name,
          price: perfume.price,
          volume: perfume.volume,
        })
      }
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-[0.72rem] uppercase tracking-luxe text-primary-foreground transition-colors duration-300 hover:bg-gold-soft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {label}
    </button>
  );
}
