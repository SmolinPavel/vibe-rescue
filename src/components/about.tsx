import councilAsk from "@/assets/council-ask.webp";
import councilVerdict from "@/assets/council-verdict.webp";
import { capabilities } from "@/content/background";
import { site } from "@/content/site";
import { IPhone } from "./iphone";

const productLinks = [
  { label: "Web app", href: site.product.website },
  { label: "App Store", href: site.product.appStore },
  { label: "Google Play", href: site.product.googlePlay },
];

const inlineLink =
  "font-medium text-white underline decoration-butter decoration-2 underline-offset-[0.35em] transition-colors hover:decoration-current";

const phoneSizes = "(min-width: 64rem) 17rem, (min-width: 40rem) 15rem, 42vw";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="surface-deep section-space"
    >
      <div className="shell">
        <div className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-[1fr_auto] xl:gap-x-24">
          <div className="max-w-[36rem]">
            <h2 id="about-title" className="heading">
              I’ve taken my own app all the way to launch
            </h2>
            <div className="mt-6 space-y-4 text-lead text-foam">
              <p>
                <strong className="font-medium text-white">
                  {site.product.name}
                </strong>{" "}
                asks several AI models the same question, then turns their
                answers into one recommendation. I designed the product, wrote
                the code, and launched it on iOS, Android, and the web.
              </p>
              <p>
                I’m also a former engineer at Pagoda, where I worked in the NEAR
                Protocol ecosystem, and I’ve led engineering teams. So I know
                what sits between a working prototype and a live product.
              </p>
              <p>You won’t get a lecture for building yours with AI.</p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
              {productLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-small text-foam">
              More about me at{" "}
              <a href={site.owner.website} className={inlineLink}>
                pavelsmolin.com
              </a>{" "}
              and on{" "}
              <a href={site.owner.linkedin} className={inlineLink}>
                LinkedIn
              </a>
            </p>
          </div>

          <div className="mx-auto flex gap-[clamp(1rem,3vw,2rem)]">
            <IPhone
              screen={councilAsk}
              alt="Council on an iPhone: the start screen, where you ask a question"
              sizes={phoneSizes}
              className="w-[42vw] max-w-60 lg:w-56 xl:w-64 xl:max-w-none"
            />
            <IPhone
              screen={councilVerdict}
              alt="Council on an iPhone: the final recommendation"
              sizes={phoneSizes}
              className="mt-10 w-[42vw] max-w-60 lg:mt-16 lg:w-56 xl:w-64 xl:max-w-none"
            />
          </div>
        </div>

        <h3 className="mt-16 text-lead font-semibold lg:mt-24">
          What I work with
        </h3>
        <dl className="mt-5 grid gap-x-8 border-t border-white/20 sm:grid-cols-2 lg:grid-cols-5 lg:pt-5">
          {capabilities.map(({ area, detail }) => (
            <div
              key={area}
              className="border-b border-white/15 py-4 lg:border-0 lg:py-0"
            >
              <dt className="font-medium">{area}</dt>
              <dd className="mt-0.5 text-small text-foam">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
