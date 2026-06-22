"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { perfumes } from "@/lib/perfumes";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Collection() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-card">
      <div className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-44">

        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-12">
          <div>
            <Reveal>
              <p className="text-[0.65rem] uppercase tracking-luxe text-gold">
                01 · The Collection
              </p>
            </Reveal>
            <Reveal y={36} delay={0.06}>
              <h2 className="mt-5 font-display text-4xl font-light leading-[1.02] sm:text-5xl md:text-6xl lg:text-7xl">
                Six fragrances.{" "}
                <em className="italic text-foreground/40">One house.</em>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Link
              href="/collection"
              className="group mb-1 inline-flex items-center gap-3 text-[0.72rem] uppercase tracking-luxe text-muted-foreground transition-all duration-300 hover:text-gold"
            >
              View all
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </Reveal>
        </div>

        {/* Product grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {perfumes.map((perfume, i) => (
            <motion.div
              key={perfume.slug}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
            >
              <ProductCard perfume={perfume} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
