import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { boutique } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the ÉLUNOR atelier in Paris, or write to the house directly.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Write to the house"
        lead="For private appointments, press, or a question about a fragrance, the atelier reads every message."
      />

      <section className="mx-auto max-w-[1400px] px-6 pb-28 md:px-10 md:pb-36">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="md:pl-10">
            <dl className="space-y-10">
              <div>
                <dt className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
                  Boutique
                </dt>
                <dd className="mt-3 font-display text-2xl font-light leading-snug">
                  {boutique.address}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
                  Hours
                </dt>
                <dd className="mt-3 text-base text-foreground/90">
                  {boutique.hours}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] uppercase tracking-luxe text-muted-foreground">
                  Direct
                </dt>
                <dd className="mt-3 space-y-1 text-base text-foreground/90">
                  <a
                    href={`mailto:${boutique.email}`}
                    className="block transition-colors hover:text-gold"
                  >
                    {boutique.email}
                  </a>
                  <a
                    href={`tel:${boutique.phone.replace(/\s/g, "")}`}
                    className="block transition-colors hover:text-gold"
                  >
                    {boutique.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}
