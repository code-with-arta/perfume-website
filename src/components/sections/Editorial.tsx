"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { editorial } from "@/lib/content";
import { img } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";

export function Editorial() {
  const rightRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: rightRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="overflow-hidden">
      <div className="grid min-h-[90vh] grid-cols-1 md:grid-cols-2">

        {/* Left — text on dark card bg, padding matches site container */}
        <div className="relative flex items-center bg-card px-6 py-24 md:px-14 md:py-32">
          {/* Gold top-left accent line */}
          <div className="pointer-events-none absolute left-0 top-0 h-24 w-px bg-gradient-to-b from-gold/50 to-transparent" />

          <Reveal className="max-w-xl">
            <p className="text-[0.65rem] uppercase tracking-luxe text-gold">
              {editorial.eyebrow}
            </p>
            <h2 className="mt-6 font-display text-5xl font-light leading-[1.02] md:text-7xl">
              {editorial.heading}
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground">
              {editorial.body}
            </p>
            <Link
              href="/collection"
              className="group mt-10 inline-flex items-center gap-3 text-[0.72rem] uppercase tracking-luxe text-foreground transition-all duration-300 hover:text-gold"
            >
              Shop the collection
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </Reveal>
        </div>

        {/* Right — parallax portrait with hover zoom */}
        <div
          ref={rightRef}
          className="group relative min-h-[55vh] overflow-hidden md:min-h-full"
        >
          <motion.div
            style={{ y: reduce ? 0 : parallaxY }}
            className="absolute inset-[-10%]"
          >
            <Image
              src={img("campaign-night-portrait", 900, 1200)}
              alt="ÉLUNOR campaign worn after dark"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
          {/* Blend edge with card bg on desktop */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-card to-transparent md:block" />
        </div>

      </div>
    </section>
  );
}
