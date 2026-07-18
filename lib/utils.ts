import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes without conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as Indian Rupees. Returns "" for null (price on request). */
export function formatPrice(price: number | null): string {
  if (price == null) return "";
  return `₹${price}`;
}
