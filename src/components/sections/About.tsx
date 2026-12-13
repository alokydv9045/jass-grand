"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { LUXURY_EASE } from "@/lib/motion";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-[88px] bg-ink px-6 py-28 md:px-[150px] md:py-40"
    >
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 md:grid-cols-2 md:gap-24">
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: LUXURY_EASE }}
          className="relative aspect-[3/3.4] overflow-hidden border border-white/10"
        >
          <motion.div
            initial={{ scale: 1.25 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src="/reception/IMG_6440.JPG"
              alt="Hotel The Jass Grand illuminated JG crest and reception"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 border-l border-gold pl-5">
            <p className="label !text-[10px]">Jass Grand</p>
            <p className="mt-1 font-serif text-3xl text-cream">Experience Elegance</p>
          </div>
        </motion.div>

        <div>
          <SectionLabel withLine>Discover Jass Grand</SectionLabel>

          <Reveal delay={0.1}>
            <h2 className="display mt-8 text-[clamp(2.5rem,5vw,4.5rem)]">
              A place where elegance meets{" "}
              <em className="text-gold">experience.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-xl text-[15px] leading-[2.2] text-muted">
              Welcome to Jass Grand, where thoughtful hospitality meets timeless
              elegance. Every moment is an opportunity to experience comfort,
              warmth, and an inviting atmosphere crafted for discerning guests.
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-[2.2] text-muted">
              Whether you are visiting Bareilly for a milestone celebration or
              a quiet executive retreat, Jass Grand welcomes you with a
              commitment to making every stay deeply memorable.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 flex items-center justify-between border-t border-gold/40 pt-6 text-[11px] uppercase tracking-[0.3em]">
              <span className="text-gold">Jass Grand</span>
              <span className="hidden tracking-[0.25em] text-muted/70 md:block">
                Hospitality · Elegance · Experience
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
