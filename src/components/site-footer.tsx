import { navigation, site } from "@/content/site";

const externalLinks = [
  { label: "pavelsmolin.com", href: site.owner.website },
  { label: site.product.name, href: site.product.website },
  { label: "GitHub", href: site.owner.github },
  { label: "LinkedIn", href: site.owner.linkedin },
];

export function SiteFooter() {
  return (
    <footer className="surface-sea py-12 lg:py-16">
      <div className="shell flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight">
            {site.name}
          </p>
          <p className="mt-2 text-foam">{site.tagline.join(" ")}</p>
          <p className="mt-6 text-[0.9375rem] text-foam">
            © {new Date().getFullYear()} {site.owner.name}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:gap-16">
          <FooterNav label="On this page" links={navigation} />
          <FooterNav label="Elsewhere" links={externalLinks} />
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
      <p className="font-semibold">{label}</p>
      <ul className="mt-1 text-foam">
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
