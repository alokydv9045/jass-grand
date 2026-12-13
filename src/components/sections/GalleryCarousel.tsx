"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredGallery } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import { padZero } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";

export default function GalleryCarousel() {
  const [index, setIndex] = useState(0);
  const total = featuredGallery.length;

  const at = (offset: number) => featuredGallery[(index + offset + total) % total];
  const go = useCallback(
    (delta: number) => setIndex((prev) => (prev + delta + total) % total),
    [total],
  );

  const slots = [
    { offset: -1, width: "hidden md:block w-[24%]", height: "h-[300px] md:h-[420px]", dim: true },
    { offset: 0, width: "w-full md:w-[42%]", height: "h-[420px] md:h-[560px]", dim: false },
    { offset: 1, width: "hidden md:block w-[24%]", height: "h-[300px] md:h-[420px]", dim: true },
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
      className="scroll-mt-[88px] overflow-hidden bg-[#0e0e0e] py-28 focus-visible:outline-none"
    >
      <div className="mb-16 px-6 text-center">
        <SectionLabel>Gallery</SectionLabel>
        <h2 className="display mt-6 text-[clamp(2rem,4vw,3.5rem)]">
          Every moment, <em className="text-gold">grand &amp; memorable.</em>
        </h2>
      </div>

      <div className="flex items-center justify-center gap-6 px-4">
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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="label !text-[10px]">{item.category}</p>
                      <p className="mt-1 font-serif text-2xl text-cream">
                        {item.title}
                      </p>
                      <Link
                        href="/gallery"
                        className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-soft"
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

      <div className="mt-14 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous gallery image"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex items-center gap-4 text-[11px] tracking-[0.3em] text-gold">
          <span>{padZero(index + 1)}</span>
          <span className="relative h-px w-24 bg-white/20">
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
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
