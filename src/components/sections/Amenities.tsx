"use client";

import { motion } from "framer-motion";
import {
  BedDouble,
  Car,
  Coffee,
  ConciergeBell,
  ShieldCheck,
  Snowflake,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { amenities, type AmenityIconKey } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const ICON_MAP: Record<AmenityIconKey, LucideIcon> = {
  Wifi,
  BedDouble,
  UtensilsCrossed,
  Car,
  ConciergeBell,
  Snowflake,
  Sparkles,
  ShieldCheck,
  Coffee,
};

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="scroll-mt-[88px] bg-ink-2 px-5 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-24 lg:py-32 xl:px-[150px] xl:py-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionLabel>Amenities</SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.25rem,5vw,4.5rem)]">
            Comfort in <em className="text-gold">every detail.</em>
          </h2>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {amenities.map((amenity) => {
            const Icon = ICON_MAP[amenity.icon];
            return (
              <motion.article
                key={amenity.id}
                variants={fadeUp}
                whileHover={{ backgroundColor: "#16140f" }}
                className="group bg-ink-2 p-7 transition-colors sm:p-10 md:p-12 xl:p-14"
              >
                <div className="flex h-14 w-14 items-center justify-center border border-gold/50 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                  <Icon size={22} strokeWidth={1.3} aria-hidden="true" />
                </div>
                <h3 className="mt-8 font-serif text-2xl uppercase tracking-wide text-cream">
                  {amenity.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {amenity.text}
                </p>
                <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-6 text-muted/75">
                  {amenity.detail}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
