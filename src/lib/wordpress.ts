import { layers, type Layer, type Treatment } from "./types.ts";

// One item from /wp-json/wp/v2/treatments, with ACF fields shown in REST.
export type WpTreatment = {
  slug: string;
  menu_order?: number;
  title: { rendered: string };
  acf: Record<string, unknown>;
};

export class ContentError extends Error {}

const entities: Record<string, string> = {
  "&amp;": "&",
  "&#038;": "&",
  "&#8217;": "'",
  "&#8216;": "'",
  "&#8220;": '"',
  "&#8221;": '"',
  "&#8211;": "-",
  "&nbsp;": " ",
};

export function decodeTitle(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&[#\w]+;/g, (entity) => entities[entity] ?? entity)
    .trim();
}

function field(item: WpTreatment, key: string) {
  return item.acf?.[key];
}

function text(item: WpTreatment, key: string) {
  const value = field(item, key);
  if (typeof value !== "string" || value.trim() === "") {
    throw new ContentError(`"${item.slug}" is missing the ${key} field`);
  }
  return value.trim();
}

function number(item: WpTreatment, key: string) {
  const raw = field(item, key);
  const value = raw === "" || raw == null ? NaN : Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new ContentError(`"${item.slug}" needs a positive number in ${key}`);
  }
  return value;
}

function layer(item: WpTreatment): Layer {
  const value = field(item, "layer");
  if (!layers.includes(value as Layer)) {
    throw new ContentError(
      `"${item.slug}" has layer "${String(value)}", expected one of ${layers.join(", ")}`,
    );
  }
  return value as Layer;
}

export function mapTreatment(item: WpTreatment): Treatment {
  const treatment: Treatment = {
    slug: item.slug,
    name: decodeTitle(item.title.rendered),
    layer: layer(item),
    concern: text(item, "concern"),
    minutes: number(item, "minutes"),
    price: number(item, "price"),
    priceFrom: Boolean(field(item, "price_from")),
  };

  const finderConcern = field(item, "finder_concern");
  if (typeof finderConcern === "string" && finderConcern.trim() !== "") {
    treatment.finder = {
      concern: finderConcern.trim(),
      summary: text(item, "finder_summary"),
      depth: text(item, "finder_depth"),
      downtime: text(item, "finder_downtime"),
      course: {
        label: text(item, "finder_course_label"),
        value: text(item, "finder_course_value"),
      },
      order: number(item, "finder_order"),
    };
  }

  return treatment;
}

/** Surface first, then by the order set in WordPress. */
export function sortTreatments(
  items: { treatment: Treatment; order: number }[],
) {
  return [...items]
    .sort(
      (a, b) =>
        layers.indexOf(a.treatment.layer) - layers.indexOf(b.treatment.layer) ||
        a.order - b.order,
    )
    .map(({ treatment }) => treatment);
}

export async function fetchTreatments(baseUrl: string): Promise<Treatment[]> {
  const items: WpTreatment[] = [];
  const endpoint = new URL("/wp-json/wp/v2/treatments", baseUrl);
  endpoint.searchParams.set("per_page", "100");
  endpoint.searchParams.set("_fields", "slug,title,acf,menu_order");

  for (let page = 1, pages = 1; page <= pages; page++) {
    endpoint.searchParams.set("page", String(page));
    const response = await fetch(endpoint, { cache: "no-store" });
    if (!response.ok) {
      throw new ContentError(
        `WordPress answered ${response.status} for ${endpoint.href}`,
      );
    }
    pages = Number(response.headers.get("X-WP-TotalPages") ?? 1);
    items.push(...((await response.json()) as WpTreatment[]));
  }

  if (items.length === 0) {
    throw new ContentError("WordPress returned no treatments");
  }

  return sortTreatments(
    items.map((item) => ({
      treatment: mapTreatment(item),
      order: item.menu_order ?? 0,
    })),
  );
}
