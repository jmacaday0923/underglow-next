// Serves /wp-json/wp/v2/treatments in the shape the WordPress site will use,
// so the WordPress build path can be tried without WordPress.
//   node scripts/mock-wordpress.mjs            (port 4400)
//   WP_API_URL=http://localhost:4400 npm run build
import { createServer } from "node:http";

const port = Number(process.env.PORT ?? 4400);
const perPage = 4;

const treatments = [
  [
    "hydrating-facial",
    "Hydrating facial",
    "epidermis",
    "Dryness and tightness",
    45,
    160,
    false,
  ],
  [
    "light-chemical-peel",
    "Light chemical peel",
    "epidermis",
    "Dull or uneven tone",
    30,
    140,
    true,
    {
      finder_concern: "Dull or uneven tone",
      finder_summary:
        "Loosens the dead cells sitting on top, so fresher skin shows through.",
      finder_depth: "Epidermis, the top 0.1 mm",
      finder_downtime: "1 to 3 days of flaking",
      finder_course_label: "Usual course",
      finder_course_value: "3 to 6 visits",
      finder_order: 1,
    },
  ],
  [
    "microneedling",
    "Microneedling",
    "dermis",
    "Acne scars and rough texture",
    60,
    320,
    true,
    {
      finder_concern: "Acne scars, rough texture",
      finder_summary:
        "Tiny punctures prompt the dermis to build new collagen, which softens scars over months.",
      finder_depth: "Dermis, about 1.5 mm down",
      finder_downtime: "1 to 3 days of redness",
      finder_course_label: "Usual course",
      finder_course_value: "3 to 6 visits",
      finder_order: 2,
    },
  ],
  [
    "vascular-laser",
    "Vascular laser",
    "dermis",
    "Redness and visible vessels",
    30,
    290,
    true,
  ],
  [
    "hyaluronic-acid-filler",
    "Hyaluronic acid filler",
    "fat",
    "Lost volume in cheeks and lips",
    45,
    680,
    true,
    {
      finder_concern: "Lost volume",
      finder_summary:
        "A soft gel restores shape where the fat layer has thinned with age.",
      finder_depth: "Fat, beneath the dermis",
      finder_downtime: "Up to a week of swelling",
      finder_course_label: "Usually lasts",
      finder_course_value: "6 to 18 months",
      finder_order: 3,
    },
  ],
  [
    "wrinkle-relaxer",
    "Wrinkle relaxer",
    "muscle",
    "Lines when you move",
    20,
    260,
    true,
    {
      finder_concern: "Lines when you move",
      finder_summary:
        "Relaxes the muscle that folds the skin. Lines soften over one to two weeks.",
      finder_depth: "Muscle, the deepest layer",
      finder_downtime: "Little to no downtime",
      finder_course_label: "Usually lasts",
      finder_course_value: "3 to 4 months",
      finder_order: 4,
    },
  ],
].map(
  (
    [slug, title, layer, concern, minutes, price, priceFrom, finder = {}],
    index,
  ) => ({
    slug,
    menu_order: index,
    title: { rendered: title },
    acf: {
      layer,
      concern,
      minutes: String(minutes),
      price: String(price),
      price_from: priceFrom,
      finder_concern: "",
      ...finder,
    },
  }),
);

createServer((request, response) => {
  const url = new URL(request.url, `http://localhost:${port}`);
  if (url.pathname !== "/wp-json/wp/v2/treatments") {
    response.writeHead(404).end();
    return;
  }
  const page = Number(url.searchParams.get("page") ?? 1);
  const pages = Math.ceil(treatments.length / perPage);
  response.writeHead(200, {
    "Content-Type": "application/json",
    "X-WP-Total": String(treatments.length),
    "X-WP-TotalPages": String(pages),
  });
  response.end(
    JSON.stringify(treatments.slice((page - 1) * perPage, page * perPage)),
  );
}).listen(port, () => {
  console.log(`Mock WordPress on http://localhost:${port}`);
});
