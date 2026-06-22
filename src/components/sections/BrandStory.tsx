"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { story } from "@/lib/content";
import { img } from "@/lib/media";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function BrandStory() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-10 md:py-32">
        {/* Image — group enables hover scale on the img */}
        <div ref={ref} className="group relative aspect-[4/5] overflow-hidden">
          <motion.div
            style={{ y: reduce ? 0 : y }}
            className="absolute inset-[-8%]"
          >
            <Image
              src={img("brand-atelier", 1100, 1500)}
              alt="The ÉLUNOR atelier after dark"
              width={1100}
              height={1500}
              sizes="(max-width: 768px) 100vw, 48vw"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
        </div>

        <Stagger amount={0.35}>
          <StaggerItem>
            <p className="text-[0.7rem] uppercase tracking-luxe text-gold">
              {story.eyebrow}
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.08] md:text-5xl">
              {story.heading}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground">
              {story.body}
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-10 max-w-md border-l border-gold/40 pl-6 font-display text-2xl font-light italic leading-snug text-foreground/90">
              {story.quote}
            </p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
