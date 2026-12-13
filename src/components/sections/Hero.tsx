"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import GoldButton from "@/components/ui/GoldButton";
import { heroSlides } from "@/lib/data";
import { heroLineReveal, LUXURY_EASE } from "@/lib/motion";
import { padZero } from "@/lib/utils";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = heroSlides[index];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero showcase"
      className="relative h-[100svh] min-h-[580px] overflow-hidden bg-ink sm:min-h-[680px] md:min-h-[720px]"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        {heroSlides.map((slide, slideIdx) => {
          const active = slideIdx === index;
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!active}
              initial={false}
              animate={{
                opacity: active ? 1 : 0,
                scale: active ? 1 : 1.07,
              }}
              transition={{
                opacity: { duration: 2.0, ease: LUXURY_EASE },
                scale: { duration: 7.0, ease: "easeOut" },
              }}
              style={{ zIndex: active ? 2 : 1 }}
              className="pointer-events-none absolute inset-0 will-change-[opacity,transform]"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={slideIdx <= 1}
                loading="eager"
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          );
        })}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-center px-5 sm:px-10 md:px-16 lg:px-24 xl:px-[150px]"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: LUXURY_EASE }}
          className="label mb-5 !text-[12px] !tracking-[0.35em] sm:mb-8 sm:!text-[11px] sm:!tracking-[0.5em]"
        >
          Welcome to Jass Grand
        </motion.p>

        <h1 className="display text-[clamp(2.85rem,11.5vw,7.5rem)] leading-[1.02]">
          <span className="block overflow-hidden">
            <motion.span
              custom={0}
              variants={heroLineReveal}
              initial="hidden"
              animate="show"
              className="block"
            >
              Experience
            </motion.span>
          </span>
          <span className="block overflow-hidden text-gold">
            <motion.span
              custom={1}
              variants={heroLineReveal}
              initial="hidden"
              animate="show"
              className="block"
            >
              Timeless Luxury
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: LUXURY_EASE }}
          className="mt-9 flex flex-col items-stretch gap-3 sm:mt-12 sm:flex-row sm:items-center sm:gap-4"
        >
          <GoldButton href="#about" className="w-full sm:w-auto">
            Discover More
          </GoldButton>
          <GoldButton href="/rooms" variant="solid" icon className="w-full sm:w-auto">
            Explore Suites
          </GoldButton>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-[1500px] items-center justify-between px-5 text-[11px] uppercase tracking-[0.25em] sm:bottom-10 sm:px-10 sm:tracking-[0.3em] md:px-16 lg:px-24 xl:px-[150px]">
        <span className="hidden text-gold md:block">
          {currentSlide.caption} · Exceptional Hospitality
        </span>

        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="p-2 text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <ArrowDown size={18} />
        </motion.a>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, slideIdx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={slideIdx === index}
                aria-label={`Show slide ${slideIdx + 1}: ${slide.caption}`}
                onClick={() => setIndex(slideIdx)}
                className={`h-px transition-all duration-500 ${
                  slideIdx === index ? "w-6 bg-gold" : "w-3 bg-white/30 hover:bg-gold/60"
                }`}
              />
            ))}
          </div>
          <span className="text-gold">
            {padZero(index + 1)} — {padZero(heroSlides.length)}
          </span>
        </div>
      </div>
    </section>
  );
}
