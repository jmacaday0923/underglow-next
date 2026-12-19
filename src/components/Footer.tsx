import { footer, nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-10 text-white lg:pt-24">
      <div className="container-page">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p
            aria-hidden
            className="font-serif text-[72px] leading-none tracking-[-0.03em] lg:text-[128px]"
          >
            {site.name}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-4 font-medium lg:flex-row lg:gap-8">
              {[...nav, { label: "Book", href: "#book" }].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-dermis">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 text-[15px] text-surface lg:flex-row lg:justify-between">
          <p>{footer.disclaimer}</p>
          <p>
            Designed and built by{" "}
            <a
              href={site.caseStudyUrl}
              className="font-semibold text-white underline underline-offset-2 hover:text-dermis"
            >
              {site.builtBy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
