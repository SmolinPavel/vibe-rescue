import { navigation, site } from "@/content/site";
import { BrandMark } from "./icons";

const externalLinks = [
  { label: "pavelsmolin.com", href: site.owner.website },
  { label: site.product.name, href: site.product.website },
  { label: "GitHub", href: site.owner.github },
  { label: "LinkedIn", href: site.owner.linkedin },
];

export function SiteFooter() {
  return (
    <footer className="surface-deep">
      <div className="shell">
        <div className="flex flex-col justify-between gap-10 border-t border-white/15 py-12 md:flex-row lg:py-16">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <BrandMark className="size-7" />
              {site.name}
            </p>
            <p className="mt-3 text-foam">{site.tagline}</p>
            <p className="mt-6 text-small text-foam">
              © {new Date().getFullYear()} {site.owner.name}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            <FooterNav label="On this page" links={navigation} />
            <FooterNav label="Elsewhere" links={externalLinks} />
          </div>
        </div>
      </div>
    </footer>
  );
}

type FooterNavProps = {
  label: string;
  links: readonly { label: string; href: string }[];
};

function FooterNav({ label, links }: FooterNavProps) {
  return (
    <nav aria-label={label}>
      <p className="font-medium">{label}</p>
      <ul className="mt-1 text-small text-foam">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-flex min-h-11 items-center hover:text-white hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
