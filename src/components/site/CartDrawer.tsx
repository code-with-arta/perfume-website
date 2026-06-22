"use client";

import Link from "next/link";
import { Minus, Plus, Trash, Handbag } from "@phosphor-icons/react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/perfumes";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="w-full gap-0 border-l border-hairline bg-background sm:max-w-md"
      >
        <SheetHeader className="border-b border-hairline px-6 py-5">
          <SheetTitle className="font-display text-2xl font-light tracking-tight">
            Your selection
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <Handbag size={32} weight="thin" className="text-muted-foreground" />
            <p className="max-w-[24ch] text-sm leading-relaxed text-muted-foreground">
              Nothing chosen yet. Every ÉLUNOR is composed in small batches.
            </p>
            <Link
              href="/collection"
              onClick={() => setOpen(false)}
              className="text-[0.72rem] uppercase tracking-luxe text-gold underline-offset-4 hover:underline"
            >
              Browse the collection
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-2">
            <ul className="divide-y divide-hairline">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 py-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-light leading-tight">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.volume} · {formatPrice(item.price)}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-3 border border-hairline px-2 py-1">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => setQty(item.slug, item.qty - 1)}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-5 text-center text-sm tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => setQty(item.slug, item.qty + 1)}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm tabular-nums">
                      {formatPrice(item.price * item.qty)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => remove(item.slug)}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {items.length > 0 && (
          <SheetFooter className="gap-4 border-t border-hairline px-6 py-6">
            <div className="flex items-center justify-between">
              <span className="text-[0.72rem] uppercase tracking-luxe text-muted-foreground">
                Subtotal
              </span>
              <span className="font-display text-2xl font-light tabular-nums">
                {formatPrice(subtotal())}
              </span>
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-primary px-8 py-3.5 text-[0.72rem] uppercase tracking-luxe text-primary-foreground transition-colors hover:bg-gold-soft active:scale-[0.99]"
            >
              Proceed to checkout
            </button>
            <p className="text-center text-[0.68rem] leading-relaxed text-muted-foreground">
              Demo boutique. Checkout is not connected. Shipping and taxes
              calculated at the final step.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
