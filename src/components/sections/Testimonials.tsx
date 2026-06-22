"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-[1.05] md:text-5xl">
            In their words
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.12} className="mx-auto mt-14 max-w-[1400px] px-6 md:px-10">
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name} className="md:basis-1/2 lg:basis-1/3">
                <figure className="flex h-full flex-col border-t border-hairline pt-8">
                  <blockquote className="font-display text-2xl font-light leading-snug text-foreground/90">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-auto pt-10">
                    <p className="text-sm text-foreground">{t.name}</p>
                    <p className="mt-1 text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {t.role}
                    </p>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:inline-flex" />
          <CarouselNext className="hidden md:inline-flex" />
        </Carousel>
      </Reveal>
    </section>
  );
}
