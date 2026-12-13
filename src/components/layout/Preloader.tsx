"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label={`Loading ${siteConfig.brandName}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="flex flex-col items-center text-center"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.5em] text-gold/80">
              Hotel &amp; Banquet
            </p>

            <h2 className="mt-4 font-serif text-[clamp(2rem,5vw,3.5rem)] font-light uppercase tracking-[0.18em] text-cream">
              The <span className="text-gold">Jass Grand</span>
            </h2>

            <div className="mt-8 h-px w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.65, ease: LUXURY_EASE }}
                className="h-full w-full bg-gold"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="mt-4 text-[10px] font-medium uppercase tracking-[0.45em] text-muted"
            >
              Bareilly · Timeless Luxury
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
