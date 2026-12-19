import type { ComponentProps } from "react";

type Variant = "primary" | "quiet" | "onColor";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control px-[28px] py-[11px] text-[16px] leading-[22px] font-semibold whitespace-nowrap transition-colors duration-150 ease-out";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-epidermis",
  quiet: "bg-white text-ink ring-1 ring-ink ring-inset hover:bg-tint",
  onColor: "bg-white text-ink hover:bg-tint",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

type LinkButtonProps = ComponentProps<"a"> & { variant?: Variant };

export function LinkButton({
  variant = "primary",
  className = "",
  ...props
}: LinkButtonProps) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
