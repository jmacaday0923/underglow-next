type SectionHeadingProps = {
  id: string;
  title: string;
  intro: string;
  /** Puts the intro under the title, for narrow sections. */
  stacked?: boolean;
};

export function SectionHeading({
  id,
  title,
  intro,
  stacked,
}: SectionHeadingProps) {
  return (
    <div
      className={
        stacked
          ? "mb-10 lg:mb-16"
          : "mb-10 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
      }
    >
      <h2 id={id} className="max-w-[680px] text-section">
        {title}
      </h2>
      <p
        className={`max-w-[400px] text-soft ${stacked ? "mt-5 max-w-[700px]" : ""}`}
      >
        {intro}
      </p>
    </div>
  );
}
