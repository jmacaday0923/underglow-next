import type { CSSProperties } from "react";
import { firstVisit } from "@/content/site";

const barStyle = [
  "bg-surface text-ink",
  "bg-dermis text-ink",
  "bg-epidermis text-white",
];

export function FirstVisit() {
  const columns = firstVisit.steps.map((step) => `${step.minutes}fr`).join(" ");

  return (
    <section
      id="first-visit"
      aria-labelledby="first-visit-title"
      className="section-space bg-tint"
    >
      <div className="container-page">
        <h2 id="first-visit-title" className="max-w-[520px] text-section">
          {firstVisit.title}
        </h2>
        <p className="mt-5 max-w-[700px] text-soft">{firstVisit.intro}</p>
        <ol
          className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-(--steps) lg:gap-0"
          style={{ "--steps": columns } as CSSProperties}
        >
          {firstVisit.steps.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[100px_1fr] gap-5 lg:block"
            >
              <p
                className={`flex min-h-(--bar) items-start px-4 py-4 font-serif text-[22px] leading-tight whitespace-nowrap lg:h-24 lg:min-h-0 lg:items-center lg:px-6 lg:text-row ${barStyle[index]}`}
                style={{ "--bar": `${step.minutes * 7}px` } as CSSProperties}
              >
                {step.minutes} min
              </p>
              <div className="lg:mt-7 lg:pr-10">
                <h3 className="text-row">{step.title}</h3>
                <p className="mt-2 text-[15px] text-soft">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
