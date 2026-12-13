"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const step = (delta: number) =>
    setIndex((prev) => (prev + delta + testimonials.length) % testimonials.length);

  return (
    <section className="border-y border-white/10 bg-ink-2 px-5 py-20 sm:px-10 sm:py-28 md:px-16 lg:px-24 xl:px-[150px] xl:py-36">
      <div className="mx-auto max-w-[1100px] text-center">
        <SectionLabel>Guest Impressions</SectionLabel>

        <div className="mt-8 flex justify-center text-gold/60 sm:mt-10">
          <Quote size={28} strokeWidth={1.2} aria-hidden="true" />
        </div>

        <div className="relative mt-6 min-h-[210px] sm:mt-8 sm:min-h-[170px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
            >
              <blockquote className="font-serif text-[clamp(1.35rem,3vw,2.6rem)] font-light leading-relaxed text-cream">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-gold">
                {current.author}
              </p>
              <p className="mt-2 text-xs text-muted">
                {current.origin} · {current.stayType}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-ink"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-ink"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
