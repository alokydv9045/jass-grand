import Image from "next/image";
import Link from "next/link";
import { nav, siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-14 sm:px-10 sm:py-16 md:px-16 lg:px-24 xl:px-[150px]">
      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-10 md:flex-row md:items-center md:gap-12">
        <div>
          <Link
            href="/"
            aria-label={`${siteConfig.brandName} Home`}
            className="inline-block transition-opacity duration-300 hover:opacity-85"
          >
            <Image
              src={siteConfig.logo}
              alt={siteConfig.brandName}
              width={200}
              height={132}
              className="h-20 w-auto object-contain sm:h-24"
            />
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.26em] text-muted sm:tracking-[0.3em]">
            {siteConfig.brandName} · Bareilly
          </p>
          <p className="mt-2 text-xs leading-6 text-muted/70">
            {siteConfig.phone} / {siteConfig.secondaryPhone} · {siteConfig.email}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.3em] text-cream/85 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-[11px] uppercase tracking-[0.3em] text-gold transition-colors hover:text-gold-soft"
          >
            Contact
          </Link>
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1500px] flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[11px] tracking-widest text-muted/60 sm:flex-row">
        <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
        <p className="uppercase tracking-[0.25em]">Hospitality · Elegance · Experience</p>
      </div>
    </footer>
  );
}
