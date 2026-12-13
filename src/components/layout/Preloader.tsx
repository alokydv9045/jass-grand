"use client";

import Image from "next/image";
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
    }, 950);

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
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="flex flex-col items-center text-center"
          >
            <Image
              src={siteConfig.logo}
              alt={siteConfig.brandName}
              width={200}
              height={132}
              priority
              className="h-24 w-auto object-contain sm:h-28"
            />

            <div className="mt-8 h-px w-44 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="h-full w-full bg-gold"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 text-[10px] font-medium uppercase tracking-[0.45em] text-gold/85"
            >
              Bareilly · Timeless Luxury
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
