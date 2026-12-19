import { finder } from "@/content/site";
import { finderTreatments } from "@/lib/treatments";
import type { Treatment } from "@/lib/types";
import { FinderPicker } from "./FinderPicker";
import { SectionHeading } from "./SectionHeading";
import { SkinIllustration } from "./SkinIllustration";

export function Finder({ treatments }: { treatments: Treatment[] }) {
  const options = finderTreatments(treatments);

  return (
    <section
      id="finder"
      aria-labelledby="finder-title"
      className="section-space"
    >
      <div className="container-page">
        <SectionHeading
          id="finder-title"
          title={finder.title}
          intro={finder.intro}
        />
        <FinderPicker
          treatments={options}
          question={finder.question}
          note={finder.note}
          illustration={
            <SkinIllustration
              id="finder-skin"
              width={520}
              height={680}
              seed={21}
              bands={{
                surface: 66,
                epidermis: 82,
                dermis: 150,
                fat: 400,
                muscle: 590,
              }}
              className="absolute inset-0 size-full"
            />
          }
        />
      </div>
    </section>
  );
}
