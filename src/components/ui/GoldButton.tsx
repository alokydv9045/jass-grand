import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GoldButtonProps {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children: ReactNode;
  variant?: "outline" | "solid";
  icon?: boolean;
  className?: string;
}

export default function GoldButton({
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  children,
  variant = "outline",
  icon = false,
  className,
}: GoldButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.26em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50 sm:px-9 sm:py-4 sm:tracking-[0.3em]",
    variant === "outline"
      ? "border border-gold/70 text-cream hover:bg-gold hover:text-ink"
      : "bg-gold text-ink hover:bg-gold-soft",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
