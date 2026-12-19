import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ContentError,
  decodeTitle,
  mapTreatment,
  sortTreatments,
  type WpTreatment,
} from "./wordpress.ts";

const peel: WpTreatment = {
  slug: "light-chemical-peel",
  menu_order: 2,
  title: { rendered: "Light chemical peel" },
  acf: {
    layer: "epidermis",
    concern: "Dull or uneven tone",
    minutes: "30",
    price: 140,
    price_from: true,
    finder_concern: "Dull or uneven tone",
    finder_summary: "Loosens the dead cells sitting on top.",
    finder_depth: "Epidermis, the top 0.1 mm",
    finder_downtime: "1 to 3 days of flaking",
    finder_course_label: "Usual course",
    finder_course_value: "3 to 6 visits",
    finder_order: 1,
  },
};

function withAcf(acf: Record<string, unknown>, slug = peel.slug): WpTreatment {
  return { ...peel, slug, acf: { ...peel.acf, ...acf } };
}

test("maps a WordPress treatment with finder fields", () => {
  const treatment = mapTreatment(peel);
  assert.equal(treatment.minutes, 30);
  assert.equal(treatment.priceFrom, true);
  assert.equal(treatment.finder?.course.value, "3 to 6 visits");
});

test("leaves the finder out when finder_concern is empty", () => {
  assert.equal(mapTreatment(withAcf({ finder_concern: "" })).finder, undefined);
});

test("names the treatment and field when content is missing", () => {
  assert.throws(
    () => mapTreatment(withAcf({ price: "" })),
    (error: Error) =>
      error instanceof ContentError &&
      error.message.includes("light-chemical-peel") &&
      error.message.includes("price"),
  );
});

test("rejects an unknown layer", () => {
  assert.throws(() => mapTreatment(withAcf({ layer: "bone" })), ContentError);
});

test("decodes WordPress title entities", () => {
  assert.equal(
    decodeTitle("Doctor&#8217;s peel &amp; mask"),
    "Doctor's peel & mask",
  );
});

test("sorts from the surface down, then by menu order", () => {
  const sorted = sortTreatments([
    { treatment: mapTreatment(withAcf({ layer: "muscle" }, "m")), order: 0 },
    { treatment: mapTreatment(withAcf({}, "b")), order: 5 },
    { treatment: mapTreatment(withAcf({}, "a")), order: 1 },
  ]);
  assert.deepEqual(
    sorted.map((treatment) => treatment.slug),
    ["a", "b", "m"],
  );
});
