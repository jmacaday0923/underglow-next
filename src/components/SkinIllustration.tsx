import type { CSSProperties } from "react";
import type { Layer } from "@/lib/types";

export type Bands = {
  surface: number;
  epidermis: number;
  dermis: number;
  fat: number;
  muscle: number;
};

type SkinIllustrationProps = {
  id: string;
  width: number;
  height: number;
  bands: Bands;
  seed?: number;
  /** Adds the rise animation classes, for the hero. */
  rise?: boolean;
  className?: string;
};

type Point = [number, number];

const colors = {
  surface: "#cdb9e8",
  surfaceStreak: "#e6dcf5",
  epidermis: "#b24c9c",
  nucleus: "#3d1a5e",
  dermis: "#f48fb4",
  collagenLight: "#fcd2e2",
  collagenDark: "#d9497f",
  follicle: "#8c1f57",
  fatGap: "#f5b0ca",
  fatCell: "#fff1f4",
  muscle: "#c9356f",
  fiber: "#e2679b",
};

function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

function boundary(
  width: number,
  step: number,
  y: (x: number) => number,
): Point[] {
  const points: Point[] = [];
  for (let x = -step; x <= width + step; x += step) points.push([x, y(x)]);
  return points;
}

// Catmull-Rom through the points, as cubic Beziers.
function smooth(points: Point[]) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1: Point = [
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
    ];
    const c2: Point = [
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
    ];
    d += `${i === 0 ? `M${round(p1[0])} ${round(p1[1])}` : ""}C${round(c1[0])} ${round(c1[1])} ${round(c2[0])} ${round(c2[1])} ${round(p2[0])} ${round(p2[1])}`;
  }
  return d;
}

function region(top: Point[], bottom: Point[]) {
  const back = [...bottom].reverse();
  const lower = smooth(back).replace(/^M/, "L");
  return `${smooth(top)}${lower}Z`;
}

function squiggle(rand: () => number, x: number, y: number, length: number) {
  const points: Point[] = [];
  const amp = 2 + rand() * 4;
  const phase = rand() * Math.PI * 2;
  for (let i = 0; i <= 4; i++) {
    const px = x + (length / 4) * i;
    points.push([px, y + Math.sin(phase + i * 1.6) * amp]);
  }
  return smooth(points);
}

export function SkinIllustration({
  id,
  width,
  height,
  bands,
  seed = 7,
  rise = false,
  className,
}: SkinIllustrationProps) {
  const rand = random(seed);
  const wobble = (amp: number, length: number) => {
    const a = rand() * Math.PI * 2;
    const b = rand() * Math.PI * 2;
    return (x: number) =>
      Math.sin(x / length + a) * amp +
      Math.sin(x / (length * 0.37) + b) * amp * 0.4;
  };

  const surfaceWave = wobble(3, 60);
  const epidermisWave = wobble(2, 90);
  const ridgePhase = rand() * 100;
  const dermisWave = wobble(4, 140);
  const fatWave = wobble(14, 120);
  const muscleWave = wobble(16, 150);

  const lines = {
    surface: boundary(width, 30, (x) => bands.surface + surfaceWave(x)),
    epidermis: boundary(width, 30, (x) => bands.epidermis + epidermisWave(x)),
    dermis: boundary(width, 6, (x) => {
      const ridge = Math.max(
        0,
        Math.sin(((x + ridgePhase) / 118) * Math.PI * 2),
      );
      return bands.dermis + dermisWave(x) - Math.pow(ridge, 2.2) * 26;
    }),
    fat: boundary(width, 40, (x) => bands.fat + fatWave(x)),
    muscle: boundary(width, 40, (x) => bands.muscle + muscleWave(x)),
    bottom: boundary(width, 200, () => height + 2),
  };

  const shapes = {
    surface: region(lines.surface, lines.epidermis),
    epidermis: region(lines.epidermis, lines.dermis),
    dermis: region(lines.dermis, lines.fat),
    fat: region(lines.fat, lines.muscle),
    muscle: region(lines.muscle, lines.bottom),
  };

  const yAt = (line: Point[], x: number) => {
    const step = line[1][0] - line[0][0];
    const index = Math.min(
      line.length - 1,
      Math.max(0, Math.round((x - line[0][0]) / step)),
    );
    return line[index][1];
  };

  // Epidermis: scattered nuclei, then a packed row along the lower edge.
  const nuclei: [number, number, number][] = [];
  const epidermisDepth = bands.dermis - bands.epidermis;
  for (let i = 0; i < (width * epidermisDepth) / 260; i++) {
    const x = rand() * width;
    const top = yAt(lines.epidermis, x) + 6;
    const bottom = yAt(lines.dermis, x) - 10;
    if (bottom <= top) continue;
    nuclei.push([x, top + rand() * (bottom - top), 1.6 + rand() * 1.8]);
  }
  for (let x = 0; x < width; x += 7.5) {
    nuclei.push([x + rand() * 2, yAt(lines.dermis, x) - 5 - rand() * 2, 2.2]);
  }

  // Dermis: collagen strands, hair follicles and a vessel line.
  const collagen: { d: string; light: boolean }[] = [];
  const dermisDepth = bands.fat - bands.dermis;
  for (let i = 0; i < (width * dermisDepth) / 1700; i++) {
    const x = rand() * width - 40;
    const y = bands.dermis + 8 + rand() * (dermisDepth + 10);
    collagen.push({
      d: squiggle(rand, x, y, 50 + rand() * 90),
      light: rand() > 0.3,
    });
  }

  const follicles: string[] = [];
  const follicleDepth = Math.min(dermisDepth * 0.62, 150);
  for (let x = 40 + rand() * 60; x < width - 20; x += 95 + rand() * 70) {
    const top = yAt(lines.dermis, x) - 4;
    const bottom = top + follicleDepth * (0.75 + rand() * 0.25);
    const w = 7 + rand() * 4;
    const lean = (rand() - 0.5) * 10;
    follicles.push(
      `M${round(x - w)} ${round(bottom)}C${round(x - w + lean)} ${round(top + 40)} ${round(x - w)} ${round(top)} ${round(x)} ${round(top)}C${round(x + w)} ${round(top)} ${round(x + w + lean)} ${round(top + 40)} ${round(x + w)} ${round(bottom)}`,
    );
  }
  const vesselY = bands.dermis + follicleDepth * 0.95;
  const vessel = smooth(
    boundary(width, 60, (x) => vesselY + Math.sin(x / 90 + ridgePhase) * 5),
  );

  // Fat: pale cells packed edge to edge.
  const cells: [number, number, number][] = [];
  const cellSize = 42;
  for (
    let row = 0, y = bands.fat - 10;
    y < bands.muscle + 40;
    row++, y += cellSize * 0.88
  ) {
    for (
      let x = row % 2 ? -cellSize / 2 : 0;
      x < width + cellSize;
      x += cellSize
    ) {
      cells.push([
        x + (rand() - 0.5) * 6,
        y + (rand() - 0.5) * 6,
        cellSize * (0.44 + rand() * 0.05),
      ]);
    }
  }

  // Muscle: long fibers running sideways.
  const fibers: string[] = [];
  for (let y = bands.muscle + 14; y < height + 10; y += 11) {
    const phase = rand() * 10;
    fibers.push(
      smooth(boundary(width, 80, (x) => y + Math.sin(x / 160 + phase) * 4)),
    );
  }

  const layer = (name: Layer | "surface", depth: number) => ({
    "data-layer": name,
    className: rise ? "skin-layer hero-layer" : "skin-layer",
    style: rise ? ({ "--depth": depth } as CSSProperties) : undefined,
  });

  const clip = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className={className}
    >
      <defs>
        {(Object.keys(shapes) as (keyof typeof shapes)[]).map((name) => (
          <clipPath key={name} id={`${id}-${name}`}>
            <path d={shapes[name]} />
          </clipPath>
        ))}
      </defs>

      <g {...layer("muscle", 0)}>
        <path d={shapes.muscle} fill={colors.muscle} />
        <g
          clipPath={clip("muscle")}
          fill="none"
          stroke={colors.fiber}
          strokeWidth={1.6}
        >
          {fibers.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </g>

      <g {...layer("fat", 1)}>
        <path d={shapes.fat} fill={colors.fatGap} />
        <g clipPath={clip("fat")} fill={colors.fatCell}>
          {cells.map(([x, y, r], i) => (
            <circle key={i} cx={round(x)} cy={round(y)} r={round(r)} />
          ))}
        </g>
      </g>

      <g {...layer("dermis", 2)}>
        <path d={shapes.dermis} fill={colors.dermis} />
        <g clipPath={clip("dermis")} fill="none" strokeLinecap="round">
          {collagen.map(({ d, light }, i) => (
            <path
              key={i}
              d={d}
              stroke={light ? colors.collagenLight : colors.collagenDark}
              strokeWidth={light ? 2.6 : 1.4}
            />
          ))}
          <g stroke={colors.follicle} strokeWidth={2.2}>
            {follicles.map((d, i) => (
              <path key={i} d={d} />
            ))}
            <path d={vessel} />
          </g>
        </g>
      </g>

      <g {...layer("epidermis", 3)}>
        <path d={shapes.epidermis} fill={colors.epidermis} />
        <g clipPath={clip("epidermis")} fill={colors.nucleus}>
          {nuclei.map(([x, y, r], i) => (
            <circle key={i} cx={round(x)} cy={round(y)} r={round(r)} />
          ))}
        </g>
      </g>

      <g {...layer("surface", 4)}>
        <path d={shapes.surface} fill={colors.surface} />
        <path
          d={smooth(
            boundary(
              width,
              50,
              (x) => yAt(lines.surface, x) + 7 + surfaceWave(x * 2),
            ),
          )}
          fill="none"
          stroke={colors.surfaceStreak}
          strokeWidth={2}
          strokeDasharray="40 22"
        />
      </g>
    </svg>
  );
}
