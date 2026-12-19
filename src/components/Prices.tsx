import { prices } from "@/content/site";
import { formatPrice } from "@/lib/treatments";
import { layers, type Layer, type Treatment } from "@/lib/types";
import { SectionHeading } from "./SectionHeading";

const layerStyle: Record<Layer, string> = {
  epidermis: "bg-epidermis text-white",
  dermis: "bg-dermis text-ink",
  fat: "bg-fat text-ink",
  muscle: "bg-muscle text-white",
};

const layerName: Record<Layer, string> = {
  epidermis: "Epidermis",
  dermis: "Dermis",
  fat: "Fat",
  muscle: "Muscle",
};

export function Prices({ treatments }: { treatments: Treatment[] }) {
  const groups = layers
    .map((layer) => ({
      layer,
      items: treatments.filter((treatment) => treatment.layer === layer),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id="prices"
      aria-labelledby="prices-title"
      className="section-space pt-0 lg:pt-0"
    >
      <div className="container-page">
        <SectionHeading
          id="prices-title"
          title={prices.title}
          intro={prices.intro}
        />
        <ul className="overflow-hidden rounded-card border border-hairline bg-white">
          {groups.map(({ layer, items }) => (
            <li
              key={layer}
              className="lg:grid lg:grid-cols-[180px_1fr]"
              aria-labelledby={`price-layer-${layer}`}
            >
              <h3
                id={`price-layer-${layer}`}
                className={`px-6 py-3 font-sans text-[15px] font-semibold tracking-normal lg:px-7 lg:py-11 ${layerStyle[layer]}`}
              >
                {layerName[layer]}
              </h3>
              <ul className="px-6 lg:px-9">
                {items.map((treatment, index) => (
                  <li
                    key={treatment.slug}
                    className={`grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 lg:grid-cols-[1.25fr_1.4fr_0.7fr_0.5fr] lg:items-center lg:py-7 ${index > 0 ? "border-t border-hairline" : ""} ${index === 0 && layer !== groups[0].layer ? "lg:border-t lg:border-hairline" : ""}`}
                  >
                    <p className="font-serif text-row">{treatment.name}</p>
                    <p className="order-3 text-[15px] text-soft lg:order-none lg:text-base">
                      {treatment.concern}
                    </p>
                    <p className="order-4 text-right text-[15px] text-soft lg:order-none lg:text-left lg:text-base">
                      {treatment.minutes} minutes
                    </p>
                    <p className="order-2 text-right font-semibold lg:order-none">
                      {formatPrice(treatment)}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
