import type { Variants } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: LUXURY_EASE, delay },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, ease: LUXURY_EASE, delay },
  }),
};

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const heroLineReveal: Variants = {
  hidden: { y: "110%" },
  show: (index: number) => ({
    y: 0,
    transition: {
      duration: 1.1,
      ease: LUXURY_EASE,
      delay: 0.35 + index * 0.15,
    },
  }),
};
