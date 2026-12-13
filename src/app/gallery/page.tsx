"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { gallery, type GalleryCategory } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Front",
  "Reception",
  "Rooms",
];

export default function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? gallery
        : gallery.filter((item) => item.category === category),
    [category],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <>
      <PageHeader
        label="Visual Journey"
        title="Gallery"
        subtitle="Architectural silhouettes, warm lighting, and curated interiors."
      />

      <section className="bg-ink px-5 pt-10 sm:px-10 sm:pt-14 md:px-16 lg:px-[100px]">
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mx-auto flex max-w-[1500px] flex-wrap gap-2.5 border-b border-white/10 pb-6 sm:gap-3 sm:pb-8"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={cn(
                "border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors sm:px-6 sm:py-3 sm:tracking-[0.28em]",
                category === cat
                  ? "border-gold bg-gold text-ink"
                  : "border-white/15 text-muted hover:border-gold/60 hover:text-cream",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] columns-1 gap-4 bg-ink px-5 py-12 sm:columns-2 sm:gap-5 sm:px-10 sm:py-16 md:px-16 lg:columns-3 lg:px-[100px]">
        {filtered.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (idx % 3) * 0.08, ease: LUXURY_EASE }}
            aria-label={`Open ${item.title} in lightbox`}
            className="group relative mb-5 block w-full overflow-hidden border border-white/10 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={800}
              height={item.aspect === "portrait" ? 1000 : 650}
              className="w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold/70" />
            <div className="absolute bottom-5 left-5 right-5 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="label !text-[10px]">{item.category}</p>
              <p className="mt-1 font-serif text-xl text-cream">{item.title}</p>
            </div>
          </motion.button>
        ))}
      </section>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-6"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 z-10 p-2 text-gold transition hover:text-gold-soft"
            >
              <X size={28} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + filtered.length) % filtered.length,
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-ink md:left-8"
            >
              <ChevronLeft size={20} />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[65vh] w-full max-w-5xl border border-gold/30 bg-ink sm:h-[78vh]"
            >
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                <p className="label !text-[10px]">{activeItem.category}</p>
                <p className="mt-1 font-serif text-2xl text-cream">
                  {activeItem.title}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % filtered.length);
              }}
              aria-label="Next image"
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-ink md:right-8"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
