"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/motion";

interface PageHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative flex h-[44vh] min-h-[300px] items-end border-b border-white/10 bg-ink-2 px-5 pb-12 pt-24 sm:h-[50vh] sm:min-h-[360px] sm:px-10 sm:pb-16 sm:pt-28 md:px-16 lg:px-24 xl:px-[150px]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-ink" />
      <div className="relative mx-auto w-full max-w-[1500px]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="label !tracking-[0.5em]"
        >
          {label}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="display mt-5 text-[clamp(3rem,8vw,6.5rem)]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: LUXURY_EASE }}
            className="mt-5 max-w-xl text-sm leading-7 text-muted"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
