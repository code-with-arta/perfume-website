"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { List, Handbag } from "@phosphor-icons/react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CartDrawer } from "@/components/site/CartDrawer";
import { useCart } from "@/lib/cart";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Site header — always `position: fixed` at z-50 so it overlays the hero video
 * on the home page without a seam. On the home page (`solid=false`), the header
 * is transparent until the user has scrolled past one viewport height, then it
 * frosts. On inner pages (`solid=true`) it is always frosted from load.
 */
export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const [stuck, setStuck] = useState(solid);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const openCart = useCart((s) => s.setOpen);

  useEffect(() => {
    if (solid) return;
    const onScroll = () => {
      setStuck(window.scrollY > window.innerHeight * 0.9);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // sync initial state on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-[background-color,backdrop-filter,border-color] duration-500 ease-out",
          stuck
            ? "border-b border-hairline bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:h-[68px] md:px-10">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-xl font-medium tracking-[0.18em] text-foreground"
          >
            ÉLUNOR
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-[0.7rem] uppercase tracking-luxe text-muted-foreground transition-colors duration-300 hover:text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openCart(true)}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative inline-flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-gold"
            >
              <Handbag size={20} weight="light" />
              {count > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[0.6rem] font-medium tabular-nums text-primary-foreground">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
              >
                <List size={22} weight="light" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full border-l border-hairline bg-background sm:max-w-xs"
              >
                <SheetHeader className="border-b border-hairline px-6 py-5">
                  <SheetTitle className="font-display text-xl font-light tracking-[0.18em]">
                    ÉLUNOR
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col px-6 py-2">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="border-b border-hairline py-5 font-display text-2xl font-light text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CartDrawer />
    </>
  );
}
