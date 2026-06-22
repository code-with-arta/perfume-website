"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ingredients } from "@/lib/content";
import { img } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Ingredients() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = ingredients[active];

  return (
    <section className="bg-card">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-light leading-[1.05] md:text-5xl">
            Signature ingredients
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Seven materials the house returns to, each chosen for the shadow it
            casts as much as the light.
          </p>
        </Reveal>

        {/* Desktop: interactive split */}
        <div className="mt-14 hidden grid-cols-2 gap-16 md:grid">
          <ul className="flex flex-col">
            {ingredients.map((ing, i) => (
              <li key={ing.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "block w-full border-b border-hairline py-6 text-left font-display text-4xl font-light tracking-tight transition-colors duration-300",
                    i === active
                      ? "text-gold-soft"
                      : "text-foreground/35 hover:text-foreground/70",
                  )}
                >
                  {ing.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="relative">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-background">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.seed}
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={img(current.seed, 900, 1125)}
                      alt={current.name}
                      fill
                      sizes="48vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
                {current.note}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile: horizontal scroll-snap */}
        <div className="-mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:hidden">
          {ingredients.map((ing) => (
            <div key={ing.name} className="w-[72%] shrink-0 snap-start">
              <div className="relative aspect-[4/5] overflow-hidden bg-background">
                <Image
                  src={img(ing.seed, 700, 875)}
                  alt={ing.name}
                  fill
                  sizes="72vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 font-display text-2xl font-light text-gold-soft">
                {ing.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {ing.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
