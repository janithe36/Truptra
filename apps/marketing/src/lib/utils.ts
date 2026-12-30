import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Prefixes public/ asset paths with basePath when built for subpath previews (e.g. GitHub Pages). */
export function withBasePath(path: string): string {
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!path.startsWith("/")) return path;
  return `${prefix}${path}`;
}
