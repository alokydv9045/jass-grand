"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredGallery } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import { padZero } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";

export default function GalleryCarousel() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = featuredGallery.length;

  const at = (offset: number) =>
    featuredGallery[(index + offset + total) % total];
  const go = useCallback(
    (delta: number) => setIndex((prev) => (prev + delta + total) % total),
    [total],
  );

  const slots = [
    {
      offset: -1,
      width: "hidden md:block md:w-[22%] lg:w-[24%]",
      height: "h-[300px] md:h-[360px] lg:h-[420px]",
      dim: true,
    },
    {
      offset: 0,
      width: "w-full sm:w-[88%] md:w-[48%] lg:w-[42%]",
      height: "h-[360px] sm:h-[440px] md:h-[500px] lg:h-[560px]",
      dim: false,
    },
    {
      offset: 1,
      width: "hidden md:block md:w-[22%] lg:w-[24%]",
      height: "h-[300px] md:h-[360px] lg:h-[420px]",
      dim: true,
    },
  ];

  return (
    <section
      id="gallery"
      aria-roledescription="carousel"
      aria-label="Hotel photography gallery"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = touchStartX.current - endX;
        if (Math.abs(diff) > 40) {
          go(diff > 0 ? 1 : -1);
        }
        touchStartX.current = null;
      }}
      className="scroll-mt-[88px] overflow-hidden bg-[#0e0e0e] py-20 focus-visible:outline-none sm:py-24 lg:py-28"
    >
      <div className="mb-12 px-5 text-center sm:mb-16">
        <SectionLabel>Gallery</SectionLabel>
        <h2 className="display mt-6 text-[clamp(2rem,4vw,3.5rem)]">
          Every moment, <em className="text-gold">grand &amp; memorable.</em>
        </h2>
      </div>

      <div className="flex items-center justify-center gap-4 px-4 sm:gap-6">
        {slots.map(({ offset, width, height, dim }) => {
          const item = at(offset);
          return (
            <div
              key={offset}
              onClick={() => offset !== 0 && go(offset)}
              role={dim ? "button" : undefined}
              tabIndex={dim ? 0 : undefined}
              aria-label={dim ? `View ${item.title}` : undefined}
              onKeyDown={(e) => {
                if (dim && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  go(offset);
                }
              }}
              className={`relative overflow-hidden ${width} ${height} ${
                dim
                  ? "cursor-pointer opacity-45 transition-opacity duration-500 hover:opacity-80"
                  : "border border-gold/60 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={dim ? "24vw" : "(max-width: 768px) 100vw, 42vw"}
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {!dim && (
                <>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between sm:bottom-6 sm:left-6 sm:right-6">
                    <div>
                      <p className="label !text-[10px]">Jass Grand</p>
                      <p className="mt-1 font-serif text-xl text-cream sm:text-2xl">
                        {item.title}
                      </p>
                      <Link
                        href="/gallery"
                        className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-soft sm:tracking-[0.25em]"
                      >
                        Explore the details ↗
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-4 px-4 sm:mt-14 sm:gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous gallery image"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:h-14 sm:w-14"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex items-center gap-3 text-[11px] tracking-[0.25em] text-gold sm:gap-4 sm:tracking-[0.3em]">
          <span>{padZero(index + 1)}</span>
          <span className="relative h-px w-16 bg-white/20 sm:w-24">
            <motion.span
              className="absolute inset-y-0 left-0 bg-gold"
              animate={{ width: `${((index + 1) / total) * 100}%` }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
            />
          </span>
          <span>{padZero(total)}</span>
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next gallery image"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:h-14 sm:w-14"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
