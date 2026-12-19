import { localTreatments } from "@/content/treatments";
import type { Treatment } from "./types";
import { fetchTreatments } from "./wordpress";

let cached: Promise<Treatment[]> | undefined;

// Runs at build time. With WP_API_URL set, a WordPress error stops the build,
// so a broken connection never ships an empty price list.
export function getTreatments() {
  const source = process.env.WP_API_URL?.trim();
  cached ??= source
    ? fetchTreatments(source)
    : Promise.resolve(localTreatments);
  return cached;
}

export function finderTreatments(treatments: Treatment[]) {
  return treatments
    .filter((treatment) => treatment.finder)
    .sort((a, b) => a.finder!.order - b.finder!.order);
}

export function formatPrice({ price, priceFrom }: Treatment) {
  return `${priceFrom ? "From " : ""}$${price}`;
}
