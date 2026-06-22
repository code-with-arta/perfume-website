import Link from "next/link";
import { InstagramLogo, PinterestLogo, TiktokLogo } from "@phosphor-icons/react/dist/ssr";
import { nav, boutique } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-light tracking-[0.12em]">
              ÉLUNOR
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A perfume house composing deep, cinematic fragrances inspired by
              night, memory, and hidden emotion.
            </p>
          </div>

          {/* Explore */}
          <nav className="md:col-span-3">
            <p className="text-[0.68rem] uppercase tracking-luxe text-muted-foreground">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/90 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Boutique */}
          <div className="md:col-span-2">
            <p className="text-[0.68rem] uppercase tracking-luxe text-muted-foreground">
              Boutique
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-foreground/90">
              <p>{boutique.address}</p>
              <p className="text-muted-foreground">{boutique.hours}</p>
            </address>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <p className="text-[0.68rem] uppercase tracking-luxe text-muted-foreground">
              Connect
            </p>
            <a
              href={`mailto:${boutique.email}`}
              className="mt-5 block text-sm text-foreground/90 transition-colors hover:text-gold"
            >
              {boutique.email}
            </a>
            <div className="mt-5 flex items-center gap-4 text-muted-foreground">
              <a href="#" aria-label="Instagram" className="transition-colors hover:text-foreground">
                <InstagramLogo size={20} weight="light" />
              </a>
              <a href="#" aria-label="Pinterest" className="transition-colors hover:text-foreground">
                <PinterestLogo size={20} weight="light" />
              </a>
              <a href="#" aria-label="TikTok" className="transition-colors hover:text-foreground">
                <TiktokLogo size={20} weight="light" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} ÉLUNOR. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="transition-colors hover:text-foreground">
              About
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
