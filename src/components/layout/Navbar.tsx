"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, siteConfig } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

const SECTION_IDS = ["about", "amenities", "gallery", "location"] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function handleNavClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(targetId);
        window.history.replaceState(null, "", `/#${targetId}`);
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: LUXURY_EASE }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled
          ? "border-gold/20 bg-ink/90 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-lg"
          : "border-transparent bg-gradient-to-b from-black/75 via-black/35 to-transparent",
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-4 sm:h-[88px] sm:px-6 md:px-10 lg:px-14">
        <Link
          href="/"
          aria-label={`${siteConfig.brandName} Home`}
          className="inline-flex items-center transition-opacity duration-300 hover:opacity-85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <Image
            src={siteConfig.logo}
            alt={siteConfig.brandName}
            width={132}
            height={87}
            priority
            className="h-11 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 border border-white/10 bg-ink/55 px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {nav.map((item) => {
            const sectionId = item.href.startsWith("/#")
              ? item.href.slice(2)
              : null;
            const active =
              pathname === "/"
                ? activeSection === sectionId
                : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold",
                  active
                    ? "text-gold-soft"
                    : "text-cream/85 hover:bg-white/5 hover:text-gold-soft",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-highlight"
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="absolute inset-0 border border-gold/45 bg-gold/15"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rotate-45 bg-gold"
                    />
                  )}
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-px origin-center bg-gold transition-transform duration-500",
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          className={cn(
            "group hidden items-center gap-2 border border-gold/70 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold md:inline-flex",
            pathname === "/contact"
              ? "bg-gold text-ink shadow-[0_0_24px_rgba(201,169,97,0.3)]"
              : "bg-ink/40 text-cream backdrop-blur-sm hover:bg-gold hover:text-ink hover:shadow-[0_0_24px_rgba(201,169,97,0.28)]",
          )}
        >
          <span>Contact Us</span>
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <button
          type="button"
          className="border border-white/15 bg-ink/60 p-2.5 text-gold backdrop-blur-sm transition-colors hover:border-gold/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <MobileMenu
        open={open}
        pathname={pathname}
        activeSection={activeSection}
        onNavigate={handleNavClick}
        onClose={() => setOpen(false)}
      />
    </motion.header>
  );
}
