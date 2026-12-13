"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  withLine?: boolean;
  className?: string;
}

export default function SectionLabel({
  children,
  withLine = false,
  className,
}: SectionLabelProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <p className="label !tracking-[0.5em]">{children}</p>
      {withLine && (
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25, ease: LUXURY_EASE }}
          className="h-px bg-gold"
        />
      )}
    </div>
  );
}
