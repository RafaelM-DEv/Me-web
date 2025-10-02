import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * A function that merges tailwind classes with clsx
 * @param inputs - The tailwind classes to merge
 * @returns The merged tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
