import { expertise } from "@/content/about";
import { site } from "@/content/site";

const linkStyles =
  "font-bold underline decoration-buoy decoration-2 underline-offset-4 hover:decoration-4";

const productLinks = [
  { label: "Web", href: site.product.website },
  { label: "App Store", href: site.product.appStore },
  { label: "Google Play", href: site.product.googlePlay },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="surface-dark py-20 lg:py-32"
    >
      <div className="shell grid gap-14 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="section-title max-w-[14ch]">
            You&apos;ll be working with me, not an agency
          </h2>
          <div className="mt-8 max-w-[56ch] space-y-5 text-xl leading-relaxed text-mist">
            <p>
              I&apos;m Pavel Smolin. I&apos;ve been building web and mobile
              applications professionally for more than 10 years.
            </p>
            <p>
              I also build with AI, so I won&apos;t lecture you for using it.
              You got an idea into working software, and that counts. I bring
              the part that comes after: finding out why it breaks and getting
              it ready for people who aren&apos;t you.
            </p>
          </div>
          <p className="mt-8">
            <a href={site.owner.website} className={linkStyles}>
              More about me at pavelsmolin.com
            </a>
          </p>
        </div>

        <div className="space-y-12">
          <div className="rounded-3xl bg-buoy p-6 text-hull [--focus-ring:var(--color-hull)] sm:p-8">
            <h3 className="text-2xl font-extrabold leading-tight tracking-tight">
              I&apos;ve shipped my own, too
            </h3>
            <p className="mt-3 font-medium">
              I built and launched {site.product.name} on my own, on iOS,
              Android, and the web. It&apos;s live, so you can judge the work
              for yourself.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {productLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`${site.product.name}: ${label}`}
                    className="inline-block py-1 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold">What I work with</h3>
            <dl className="mt-4">
              {expertise.map(({ area, detail }) => (
                <div
                  key={area}
                  className="grid gap-x-6 border-t border-white/20 py-3 sm:grid-cols-[11rem_1fr]"
                >
                  <dt className="font-bold">{area}</dt>
                  <dd className="text-mist">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
