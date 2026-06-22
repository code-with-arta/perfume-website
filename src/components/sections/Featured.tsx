import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { featuredPerfumes, formatPrice, type Perfume } from "@/lib/perfumes";
import { productPhoto } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";

function Tile({
  perfume,
  ratio,
  sizes,
  priority,
}: {
  perfume: Perfume;
  ratio: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Link href={`/product/${perfume.slug}`} className="group block">
      <div className={`relative ${ratio} overflow-hidden bg-card`}>
        <Image
          src={productPhoto(perfume.slug)}
          alt={`${perfume.name} bottle`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-light leading-tight">
            {perfume.name}
          </h3>
          <p className="mt-1 text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
            {perfume.family}
          </p>
        </div>
        <div className="flex items-center gap-2 pt-1 text-sm text-foreground/90">
          <span className="tabular-nums">{formatPrice(perfume.price)}</span>
          <ArrowUpRight
            size={16}
            className="text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </Link>
  );
}

export function Featured() {
  const [lead, ...rest] = featuredPerfumes;
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <Reveal>
        <h2 className="max-w-2xl font-display text-4xl font-light leading-[1.05] md:text-5xl">
          The most worn this season
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Three signatures that leave first and linger longest.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-7" y={32}>
          <Tile
            perfume={lead}
            ratio="aspect-[4/5]"
            sizes="(max-width: 768px) 100vw, 58vw"
            priority
          />
        </Reveal>
        <div className="flex flex-col gap-10 md:col-span-5">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * (i + 1)} y={32}>
              <Tile
                perfume={p}
                ratio="aspect-[16/11]"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
