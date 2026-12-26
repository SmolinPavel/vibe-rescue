import { navigation, site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { Lifebuoy } from "./lifebuoy";

export function SiteHeader() {
  return (
    <header className="bg-buoy">
      <div className="shell flex items-center justify-between gap-6 py-5">
        <a
          href="#main"
          className="flex items-center gap-2.5 whitespace-nowrap text-xl font-extrabold tracking-tight"
        >
          <Lifebuoy className="size-8 shrink-0" />
          {site.name}
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7 text-base font-semibold">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="py-2 decoration-2 underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="#contact" className="whitespace-nowrap text-base">
          Get help
        </ButtonLink>
      </div>
    </header>
  );
}
