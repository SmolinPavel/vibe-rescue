import Image from "next/image";
import councilAsk from "@/assets/council-ask.webp";
import councilConsensus from "@/assets/council-consensus.webp";
import councilVerdict from "@/assets/council-verdict.webp";
import { capabilities } from "@/content/capabilities";
import { site } from "@/content/site";

const productLinks = [
  { label: "Try it on the web", href: site.product.website },
  { label: "App Store", href: site.product.appStore },
  { label: "Google Play", href: site.product.googlePlay },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="surface-sea overflow-hidden"
    >
      <div className="shell grid gap-x-12 lg:grid-cols-[1fr_1.1fr] xl:gap-x-20">
        <div className="pt-20 lg:py-28">
          <h2
            id="about-title"
            className="display text-[clamp(2.125rem,4.4vw,3.75rem)]"
          >
            I’ve taken my own app all the way to launch
          </h2>
          <div className="mt-7 max-w-[52ch] space-y-4 text-lg text-foam">
            <p>
              <strong className="font-semibold text-white">
                {site.product.name}
              </strong>{" "}
              asks several AI models the same question, then turns their answers
              into one recommendation. I built it and launched it on my own, on
              iOS, Android, and the web.
            </p>
            <p>
              So I know what sits between a working prototype and a live
              product. You won’t get a lecture for building yours with AI.
            </p>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-1">
            {productLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-link inline-flex min-h-11 items-center decoration-butter"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-12 flex h-[24rem] w-full max-w-[34rem] justify-center sm:h-[34rem] lg:mt-0 lg:h-auto lg:min-h-[38rem] lg:max-w-none">
          <Image
            src={councilAsk}
            alt="Council’s start screen, where you ask a question"
            sizes="(min-width: 64rem) 17rem, 45vw"
            className="absolute left-0 top-16 w-[44%] lg:top-36"
          />
          <Image
            src={councilConsensus}
            alt="Council showing where the AI models agree and where they split"
            sizes="(min-width: 64rem) 17rem, 45vw"
            className="absolute right-0 top-16 w-[44%] lg:top-36"
          />
          <Image
            src={councilVerdict}
            alt="Council’s final recommendation"
            sizes="(min-width: 64rem) 20rem, 52vw"
            className="absolute top-0 w-[50%] drop-shadow-[0_18px_30px_rgb(0_0_0/0.45)] lg:top-20"
          />
        </div>
      </div>

      <div className="relative bg-ink-soft py-12 lg:py-14">
        <div className="shell">
          <h3 className="text-lg font-semibold">
            What I’ve worked with in 10+ years of building web and mobile apps
          </h3>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map(({ area, detail }) => (
              <div key={area}>
                <dt className="font-semibold text-butter">{area}</dt>
                <dd className="text-[0.9375rem] text-foam">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
