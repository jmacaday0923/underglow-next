/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { skinLayers, skins, type SkinName } from "@/lib/skin";

type SkinIllustrationProps = {
  name: SkinName;
  /** Adds the rise animation, for the hero. */
  rise?: boolean;
  lazy?: boolean;
};

// One image per layer, stacked, so the hero can raise them one by one and
// the finder can fade every layer but the chosen one.
export function SkinIllustration({ name, rise, lazy }: SkinIllustrationProps) {
  const { width, height } = skins[name];

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {skinLayers.map((layer, depth) => (
        <img
          key={layer}
          src={`/skin/${name}-${layer}.svg`}
          alt=""
          width={width}
          height={height}
          loading={lazy ? "lazy" : undefined}
          decoding="async"
          data-layer={layer}
          className={`skin-layer absolute inset-0 size-full object-cover ${rise ? "hero-layer" : ""}`}
          style={rise ? ({ "--depth": depth } as CSSProperties) : undefined}
        />
      ))}
    </div>
  );
}
