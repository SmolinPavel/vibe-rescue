import Link from "next/link";
import { navigation, site } from "@/content/site";
import { BrandMark } from "./icons";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-18">
        <Link
          href="/#main"
          className="flex min-h-11 items-center gap-2.5 whitespace-nowrap text-lg font-semibold tracking-tight"
        >
          <BrandMark className="size-7 shrink-0" />
          {site.name}
        </Link>
        <div className="flex items-center gap-1 md:gap-8">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-5 text-small lg:gap-7">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg bg-ink px-4 text-small font-medium text-white transition-colors hover:bg-ink-soft"
          >
            <span className="lg:hidden">Get help</span>
            <span className="hidden lg:inline">{site.callToAction}</span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
