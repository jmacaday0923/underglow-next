import type { CSSProperties } from "react";
import { hero } from "@/content/site";
import { LinkButton } from "./Button";
import { SkinIllustration } from "./SkinIllustration";

const height = 660;
const probeEnd = 612;
const marks = { epidermis: 126, dermis: 292, fat: 480, muscle: 612 };

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="container-page pt-10 lg:pt-16">
        <h1
          id="hero-title"
          className="max-w-[1140px] text-hero tracking-[-0.03em] [text-wrap:pretty]"
        >
          {hero.title.map((line, index) => (
            <span key={line} className="lg:block">
              {index > 0 && " "}
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-center lg:gap-16">
          <p className="max-w-[500px] text-large text-soft">{hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="#finder">Find my treatment</LinkButton>
            <LinkButton href="#prices" variant="quiet">
              See prices
            </LinkButton>
          </div>
        </div>
      </div>

      <div
        className="relative mt-6 h-[max(460px,calc(100vw*660/1440))] lg:mt-2"
        style={{ "--probe-start": "1.5s" } as CSSProperties}
      >
        <SkinIllustration
          id="hero-skin"
          width={1440}
          height={height}
          bands={{
            surface: 72,
            epidermis: 92,
            dermis: 168,
            fat: 408,
            muscle: 560,
          }}
          rise
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-y-0 left-[40px] md:left-[70%]">
          <span
            aria-hidden
            className="hero-probe absolute top-0 left-0 w-0.5 -translate-x-1/2 bg-ink"
            style={{ height: `${(probeEnd / height) * 100}%` }}
          />
          <ul aria-label="Layers of skin, from the surface down">
            {hero.tags.map((tag) => {
              const at = marks[tag.layer] / probeEnd;
              return (
                <li
                  key={tag.layer}
                  className="absolute left-0 flex items-center"
                  style={
                    {
                      top: `${(marks[tag.layer] / height) * 100}%`,
                      "--at": at,
                    } as CSSProperties
                  }
                >
                  <span
                    aria-hidden
                    className="hero-mark absolute left-0 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-ink bg-white"
                  />
                  <span className="hero-tag absolute left-6 -translate-y-1/2 rounded-control bg-ink px-3.5 py-1.5 text-[15px] leading-5 font-medium whitespace-nowrap text-white">
                    {tag.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
