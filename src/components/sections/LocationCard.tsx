"use client";

import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/data";

export default function LocationCard() {
  return (
    <section
      id="location"
      className="scroll-mt-[88px] bg-ink px-6 py-28 md:px-[130px] md:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Your journey to <span className="text-gold">elegance.</span>
          </h2>
          <p className="mt-8 max-w-xl leading-8 text-muted">
            Every memorable experience begins with a destination. We look
            forward to welcoming you to {siteConfig.brandName}.
          </p>
        </Reveal>

        <Reveal
          delay={0.15}
          className="mt-20 grid border border-white/10 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex flex-col justify-center p-10 md:p-[60px]">
            <div className="flex h-[68px] w-[68px] items-center justify-center border border-gold/60 text-gold">
              <MapPin strokeWidth={1.2} aria-hidden="true" />
            </div>
            <p className="label mt-14">Our Location</p>
            <h3 className="display mt-4 !text-3xl md:!text-4xl">
              {siteConfig.brandName}
            </h3>
            <p className="mt-5 text-muted">{siteConfig.address}</p>
            <div className="my-10 h-px bg-white/10" />
            <p className="flex items-center gap-3 text-sm text-gold-soft">
              <MapPin size={16} aria-hidden="true" />
              Find us in Bareilly and plan your arrival with ease.
            </p>
            <a
              href={siteConfig.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-4 bg-gold px-8 py-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink transition hover:bg-gold-soft"
            >
              <Navigation size={16} aria-hidden="true" />
              Get Directions
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="relative min-h-[420px] bg-ink-2">
            <iframe
              src={siteConfig.mapEmbed}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Hotel The Jass Grand in Bareilly"
            />
            <div className="pointer-events-none absolute bottom-6 left-6 flex items-center gap-3 border border-gold/30 bg-ink/95 px-5 py-4 text-[10px] uppercase tracking-[0.25em] text-gold">
              <MapPin size={14} aria-hidden="true" />
              {siteConfig.brandName} · Bareilly
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
