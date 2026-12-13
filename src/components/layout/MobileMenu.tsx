"use client";

import Link from "next/link";
import { useEffect, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, siteConfig } from "@/lib/data";
import { LUXURY_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  activeSection: string | null;
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  pathname,
  activeSection,
  onNavigate,
  onClose,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const links = [...nav, { label: "Contact", href: "/contact" }];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4, ease: LUXURY_EASE }}
          className="overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-lg md:hidden"
        >
          <div className="px-6 pb-8 pt-2">
            {links.map((item) => {
              const sectionId = item.href.startsWith("/#")
                ? item.href.slice(2)
                : null;
              const active =
                pathname === "/" && sectionId
                  ? activeSection === sectionId
                  : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    onNavigate(e, item.href);
                    onClose();
                  }}
                  className={cn(
                    "flex items-center justify-between border-b border-white/10 py-4 text-xs uppercase tracking-[0.3em] transition-all",
                    active
                      ? "border-l-2 border-l-gold bg-gold/10 pl-4 text-gold-soft"
                      : "text-cream/85 hover:pl-2 hover:text-gold",
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-gold"
                    />
                  )}
                </Link>
              );
            })}
            <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-muted">
              {siteConfig.city}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
