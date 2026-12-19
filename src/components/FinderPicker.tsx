"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { formatPrice } from "@/lib/treatments";
import type { Layer, Treatment } from "@/lib/types";
import { buttonClass } from "./Button";

// Where the probe stops in each layer, in the 680-tall illustration.
const depth: Record<Layer, number> = {
  epidermis: 116,
  dermis: 270,
  fat: 500,
  muscle: 640,
};

const dotColor: Record<Layer, string> = {
  epidermis: "bg-epidermis",
  dermis: "bg-dermis",
  fat: "bg-[#f5b0ca]",
  muscle: "bg-muscle",
};

type FinderPickerProps = {
  treatments: Treatment[];
  question: string;
  note: string;
  illustration: ReactNode;
};

export function FinderPicker({
  treatments,
  question,
  note,
  illustration,
}: FinderPickerProps) {
  const [slug, setSlug] = useState(treatments[0]?.slug);
  const active = treatments.find((treatment) => treatment.slug === slug);
  if (!active?.finder) return null;

  const { finder } = active;
  const top = `${(depth[active.layer] / 680) * 100}%`;
  const details = [
    { term: "In the clinic", value: `${active.minutes} minutes` },
    { term: "Afterward", value: finder.downtime },
    { term: finder.course.label, value: finder.course.value },
    { term: "Per visit", value: formatPrice(active) },
  ];

  return (
    <div className="grid overflow-hidden rounded-card border border-hairline bg-white lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)_minmax(0,0.72fr)]">
      <fieldset className="order-2 flex flex-col p-6 lg:order-1 lg:p-9">
        <legend className="sr-only">{question}</legend>
        <p aria-hidden className="max-w-[300px] font-serif text-card">
          {question}
        </p>
        <div className="mt-6 lg:mt-auto">
          {treatments.map((treatment) => {
            const checked = treatment.slug === slug;
            return (
              <label
                key={treatment.slug}
                className="group flex cursor-pointer items-center gap-3.5 border-t border-hairline py-5 has-focus-visible:outline-3 has-focus-visible:outline-epidermis"
              >
                <input
                  type="radio"
                  name="concern"
                  value={treatment.slug}
                  checked={checked}
                  onChange={() => setSlug(treatment.slug)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`size-4 shrink-0 rounded-full transition-colors duration-150 ${checked ? dotColor[treatment.layer] : "bg-hairline group-hover:bg-dermis/50"}`}
                />
                <span
                  className={`font-serif text-row transition-colors duration-150 ${checked ? "text-ink" : "text-soft group-hover:text-ink"}`}
                >
                  {treatment.finder!.concern}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div
        data-active={active.layer}
        className="finder-skin relative order-1 aspect-520/680 overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[680px]"
      >
        {illustration}
        <div className="absolute inset-y-0 left-[30%]">
          <span
            aria-hidden
            className="finder-move absolute top-0 left-0 w-0.5 -translate-x-1/2 bg-ink"
            style={{ height: top }}
          />
          <span
            className="finder-move absolute left-0 flex items-center"
            style={{ top } as CSSProperties}
          >
            <span
              aria-hidden
              className="absolute left-0 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-ink bg-white"
            />
            <span className="absolute left-6 -translate-y-1/2 rounded-control bg-ink px-3.5 py-1.5 text-[15px] leading-5 font-medium whitespace-nowrap text-white">
              {finder.depth}
            </span>
          </span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="order-3 flex flex-col border-t border-hairline p-6 lg:border-t-0 lg:p-9"
      >
        <h3 className="text-card">{active.name}</h3>
        <p className="mt-4 text-soft">{finder.summary}</p>
        <dl className="mt-6 border-b border-hairline">
          {details.map(({ term, value }) => (
            <div
              key={term}
              className="flex justify-between gap-4 border-t border-hairline py-3"
            >
              <dt className="text-[15px] text-soft">{term}</dt>
              <dd className="text-right text-[15px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 lg:mt-auto lg:pt-8">
          <a href="#book" className={buttonClass("primary", "w-full")}>
            Book a consultation
          </a>
          <p className="mt-4 text-[14px] leading-5 text-soft">{note}</p>
        </div>
      </div>
    </div>
  );
}
