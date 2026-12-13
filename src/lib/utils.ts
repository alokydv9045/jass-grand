import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS class names safely, resolving conflicts via tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats an integer index as a zero-padded two-digit string (e.g. 1 -> "01").
 */
export function padZero(value: number): string {
  return String(value).padStart(2, "0");
}
