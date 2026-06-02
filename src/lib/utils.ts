import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function waLink(message: string) {
  return `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
}
