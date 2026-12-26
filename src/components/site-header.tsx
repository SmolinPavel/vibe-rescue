import { navigation, site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { BrandMark } from "./icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-butter">
      <div className="shell flex items-center justify-between gap-3 py-3">
        <a
          href="#main"
          className="flex min-h-11 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight sm:text-xl"
        >
          <BrandMark className="size-7 shrink-0 max-[24rem]:hidden" />
          {site.name}
        </a>
        <div className="flex items-center gap-8">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-6 font-medium">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center decoration-2 hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink
            href="#contact"
            className="min-h-11! whitespace-nowrap px-3! py-2! text-sm sm:px-4! sm:text-[0.9375rem]"
          >
            {site.callToAction}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
