"use client";

import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/data";

export default function LocationCard() {
  return (
    <section
      id="location"
      className="scroll-mt-[88px] bg-ink px-5 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-24 lg:py-32 xl:px-[130px] xl:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <h2 className="display text-[clamp(2.25rem,6vw,5.5rem)]">
            Your journey to <span className="text-gold">elegance.</span>
          </h2>
          <p className="mt-6 max-w-xl leading-8 text-muted sm:mt-8">
            Every memorable experience begins with a destination. We look
            forward to welcoming you to {siteConfig.brandName}.
          </p>
        </Reveal>

        <Reveal
          delay={0.15}
          className="mt-12 grid border border-white/10 sm:mt-16 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex flex-col justify-center p-6 sm:p-10 md:p-12 xl:p-[60px]">
            <div className="flex h-14 w-14 items-center justify-center border border-gold/60 text-gold sm:h-[68px] sm:w-[68px]">
              <MapPin strokeWidth={1.2} aria-hidden="true" />
            </div>
            <p className="label mt-8 sm:mt-14">Our Location</p>
            <h3 className="display mt-4 !text-2xl sm:!text-3xl md:!text-4xl">
              {siteConfig.brandName}
            </h3>
            <p className="mt-4 text-sm text-muted sm:mt-5 sm:text-base">{siteConfig.address}</p>
            <div className="my-8 h-px bg-white/10 sm:my-10" />
            <p className="flex items-center gap-3 text-sm text-gold-soft">
              <MapPin size={16} className="shrink-0" aria-hidden="true" />
              <span>Find us in Bareilly and plan your arrival with ease.</span>
            </p>
            <a
              href={siteConfig.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-4 bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink transition hover:bg-gold-soft sm:mt-10 sm:w-fit sm:px-8 sm:py-5 sm:tracking-[0.3em]"
            >
              <Navigation size={16} aria-hidden="true" />
              Get Directions
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="relative min-h-[300px] bg-ink-2 sm:min-h-[380px] lg:min-h-[440px]">
            <iframe
              src={siteConfig.mapEmbed}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Hotel The Jass Grand in Bareilly"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center gap-2.5 border border-gold/30 bg-ink/95 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-gold sm:bottom-6 sm:left-6 sm:right-auto sm:gap-3 sm:px-5 sm:py-4 sm:tracking-[0.25em]">
              <MapPin size={14} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{siteConfig.brandName} · Bareilly</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
