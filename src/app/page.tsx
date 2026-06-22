import { HeroScrollVideo } from "@/components/hero/HeroScrollVideo";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Footer } from "@/components/site/Footer";
import { Featured } from "@/components/sections/Featured";
import { BrandStory } from "@/components/sections/BrandStory";
import { ScentPhilosophy } from "@/components/sections/ScentPhilosophy";
import { Collection } from "@/components/sections/Collection";
import { Editorial } from "@/components/sections/Editorial";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      {/* Header is fixed (z-50) — overlays the hero video from load */}
      <SiteHeader />

      {/*
        Hero: fixed section at z-1 + pointer-events-none spacer at z-2.
        The spacer provides scroll distance for the video scrub.
      */}
      <HeroScrollVideo />

      {/*
        Content overlay — z-10 with opaque bg-background slides over the fixed
        hero as the user scrolls past the spacer. No seam: the hero's vignette-b
        fades its bottom to bg-background, which this div matches exactly.
      */}
      <div className="relative z-10 bg-background">
        <main>
          <Featured />
          <BrandStory />
          <ScentPhilosophy />
          <Collection />
          <Editorial />
          <Testimonials />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </>
  );
}
