import { honesty } from "@/content/site";

// Faint muscle fibers behind the text, drawn once and stretched.
function Fibers() {
  const lines = Array.from({ length: 24 }, (_, i) => {
    const y = 20 + i * 34;
    return `M0 ${y}C240 ${y - 8} 480 ${y + 8} 720 ${y}S1200 ${y - 8} 1440 ${y}`;
  });

  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 820"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
    >
      <g fill="none" stroke="#e2679b" strokeOpacity="0.45" strokeWidth="1.5">
        {lines.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function Honesty() {
  return (
    <section
      aria-labelledby="honesty-title"
      className="section-space relative overflow-hidden bg-muscle text-white"
    >
      <Fibers />
      <div className="container-page relative grid gap-10 lg:grid-cols-2 lg:gap-16">
        <h2 id="honesty-title" className="max-w-[520px] text-section">
          {honesty.title}
        </h2>
        <ul className="space-y-6 font-serif text-row">
          {honesty.points.map((point) => (
            <li key={point} className="max-w-[620px]">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
