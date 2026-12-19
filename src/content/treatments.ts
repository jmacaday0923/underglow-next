import type { Treatment } from "@/lib/types";

// Used when WP_API_URL is not set. Order runs from the surface down.
export const localTreatments: Treatment[] = [
  {
    slug: "hydrating-facial",
    name: "Hydrating facial",
    layer: "epidermis",
    concern: "Dryness and tightness",
    minutes: 45,
    price: 160,
    priceFrom: false,
  },
  {
    slug: "light-chemical-peel",
    name: "Light chemical peel",
    layer: "epidermis",
    concern: "Dull or uneven tone",
    minutes: 30,
    price: 140,
    priceFrom: true,
    finder: {
      concern: "Dull or uneven tone",
      summary:
        "Loosens the dead cells sitting on top, so fresher skin shows through.",
      depth: "Epidermis, the top 0.1 mm",
      downtime: "1 to 3 days of flaking",
      course: { label: "Usual course", value: "3 to 6 visits" },
      order: 1,
    },
  },
  {
    slug: "microneedling",
    name: "Microneedling",
    layer: "dermis",
    concern: "Acne scars and rough texture",
    minutes: 60,
    price: 320,
    priceFrom: true,
    finder: {
      concern: "Acne scars, rough texture",
      summary:
        "Tiny punctures prompt the dermis to build new collagen, which softens scars over months.",
      depth: "Dermis, about 1.5 mm down",
      downtime: "1 to 3 days of redness",
      course: { label: "Usual course", value: "3 to 6 visits" },
      order: 2,
    },
  },
  {
    slug: "vascular-laser",
    name: "Vascular laser",
    layer: "dermis",
    concern: "Redness and visible vessels",
    minutes: 30,
    price: 290,
    priceFrom: true,
  },
  {
    slug: "hyaluronic-acid-filler",
    name: "Hyaluronic acid filler",
    layer: "fat",
    concern: "Lost volume in cheeks and lips",
    minutes: 45,
    price: 680,
    priceFrom: true,
    finder: {
      concern: "Lost volume",
      summary:
        "A soft gel restores shape where the fat layer has thinned with age.",
      depth: "Fat, beneath the dermis",
      downtime: "Up to a week of swelling",
      course: { label: "Usually lasts", value: "6 to 18 months" },
      order: 3,
    },
  },
  {
    slug: "wrinkle-relaxer",
    name: "Wrinkle relaxer",
    layer: "muscle",
    concern: "Lines when you move",
    minutes: 20,
    price: 260,
    priceFrom: true,
    finder: {
      concern: "Lines when you move",
      summary:
        "Relaxes the muscle that folds the skin. Lines soften over one to two weeks.",
      depth: "Muscle, the deepest layer",
      downtime: "Little to no downtime",
      course: { label: "Usually lasts", value: "3 to 4 months" },
      order: 4,
    },
  },
];
