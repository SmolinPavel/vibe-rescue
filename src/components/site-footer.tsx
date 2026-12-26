import { navigation, site } from "@/content/site";
import { Lifebuoy } from "./lifebuoy";

const externalLinks = [
  { label: "pavelsmolin.com", href: site.owner.website },
  { label: site.product.name, href: site.product.website },
  { label: "GitHub", href: site.owner.github },
  { label: "LinkedIn", href: site.owner.linkedin },
];

export function SiteFooter() {
  return (
    <footer className="surface-dark py-14">
      <div className="shell">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
              <Lifebuoy className="size-8 text-buoy" />
              {site.name}
            </p>
            <p className="mt-3 text-base text-mist">{site.tagline.join(" ")}</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:gap-20">
            <FooterNav
              label="On this page"
              links={[...navigation, { label: "Contact", href: "#contact" }]}
            />
            <FooterNav label="Elsewhere" links={externalLinks} />
          </div>
        </div>
        <p className="mt-12 border-t border-white/20 pt-6 text-base text-mist">
          © {new Date().getFullYear()} {site.owner.name}
        </p>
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
      <p className="text-base font-bold">{label}</p>
      <ul className="mt-2 text-base text-mist">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-block py-1 underline-offset-4 hover:text-white hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
