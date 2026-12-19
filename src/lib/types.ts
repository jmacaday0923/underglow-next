export const layers = ["epidermis", "dermis", "fat", "muscle"] as const;

export type Layer = (typeof layers)[number];

export type Treatment = {
  slug: string;
  name: string;
  layer: Layer;
  /** What it treats, as shown in the price list. */
  concern: string;
  minutes: number;
  price: number;
  priceFrom: boolean;
  /** Set when the treatment answers a concern in the finder. */
  finder?: FinderEntry;
};

export type FinderEntry = {
  concern: string;
  summary: string;
  depth: string;
  downtime: string;
  course: { label: string; value: string };
  order: number;
};
