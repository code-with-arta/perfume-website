"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_VIDEO, HERO_POSTER } from "@/lib/media";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hero film that scrubs on scroll.
 *
 * Architecture: the <section> is `position: fixed` at z-1 so it permanently
 * sits behind the rest of the page. A sibling spacer div provides the scroll
 * distance for the video scrub. After the spacer is scrolled past, the
 * `relative z-10 bg-background` content wrapper in page.tsx slides over the
 * fixed hero — no seam, no GSAP pin spacer.
 *
 * Swap the film: drop public/media/hero/elunor-hero.mp4 and nothing else changes.
 */
export function HeroScrollVideo() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = videoRef.current;
    const spacer = spacerRef.current;
    if (!video || !spacer) return;

    if (!reduce) {
      // Unlock seeking on iOS without leaving the video playing.
      video.muted = true;
      const prime = () => {
        video.play().then(() => video.pause()).catch(() => {});
      };
      if (video.readyState >= 1) prime();
      else video.addEventListener("loadedmetadata", prime, { once: true });
    }

    const ctx = gsap.context(() => {
      if (reduce) return;

      const proxy = { t: 0 };

      // Scrub video through entire spacer height (no pin — section is CSS fixed).
      gsap.to(proxy, {
        t: 1,
        ease: "none",
        scrollTrigger: {
          trigger: spacer,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const d = video.duration;
          if (d && Number.isFinite(d) && video.readyState >= 1) {
            const next = proxy.t * d;
            if (Math.abs(next - video.currentTime) > 0.01) {
              video.currentTime = next;
            }
          }
        },
      });

      // Copy fades out in the first 30% of the scroll.
      gsap.to(copyRef.current, {
        opacity: 0,
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: spacer,
          start: "top top",
          end: "30% top",
          scrub: true,
        },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    video.addEventListener("loadeddata", refresh, { once: true });

    return () => {
      video.removeEventListener("loadeddata", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Fixed hero — lives at z-1 permanently behind the content overlay */}
      <section
        className="fixed inset-0 z-[1] h-[100dvh] w-full overflow-hidden bg-background"
        aria-label="ÉLUNOR · fragrances for the night"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* Bottom vignette fades video to bg-background — seamless content overlap */}
        <div className="pointer-events-none absolute inset-0 vignette-b" />
        {/* Top gradient: header legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/60 to-transparent" />

        <div className="absolute inset-0 z-10 flex items-end">
          <div className="mx-auto w-full max-w-[1400px] px-6 pb-20 md:px-10 md:pb-28">
            <div ref={copyRef} className="max-w-2xl">
              <p className="text-[0.7rem] uppercase tracking-luxe text-gold">
                ÉLUNOR · Maison de Parfum
              </p>
              <h1 className="mt-6 font-display text-5xl font-light leading-[1.05] text-foreground md:text-7xl">
                Worn by the{" "}
                <em className="italic text-gold-soft">night</em>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/75">
                Deep, cinematic fragrances for scent that feels personal,
                mysterious, and unforgettable.
              </p>
              <Link
                href="/collection"
                className="mt-9 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-[0.72rem] uppercase tracking-luxe text-primary-foreground transition-colors duration-300 hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]"
              >
                Explore the Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/*
        Spacer — provides scroll distance for the video scrub.
        pointer-events-none so clicks reach the fixed hero beneath.
        z-[2] keeps it above the fixed hero but below content (z-10).
      */}
      <div
        ref={spacerRef}
        className="pointer-events-none relative z-[2] h-[200vh] md:h-[260vh]"
      />
    </>
  );
}
