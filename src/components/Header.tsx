import { nav, site } from "@/content/site";
import { LinkButton } from "./Button";

export function DemoBanner() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-[14px] leading-5 text-white">
      Concept site by {site.builtBy}. Underglow is a fictional clinic.{" "}
      <a
        href={site.caseStudyUrl}
        className="font-semibold underline underline-offset-2 hover:text-tint"
      >
        Read the case study
      </a>
    </p>
  );
}

export function Header() {
  return (
    <header className="container-page flex items-center justify-between gap-6 py-6">
      <a
        href="#top"
        className="font-serif text-[32px] leading-none tracking-[-0.02em] md:text-[36px]"
      >
        {site.name}
      </a>
      <nav aria-label="Main" className="flex items-center gap-9">
        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-medium transition-colors duration-150 hover:text-epidermis"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <LinkButton href="#book">
          <span className="lg:hidden">Book</span>
          <span className="hidden lg:inline">Book a consultation</span>
        </LinkButton>
      </nav>
    </header>
  );
}
