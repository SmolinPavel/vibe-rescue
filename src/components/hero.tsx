import Image from "next/image";
import portrait from "@/assets/pavel-smolin.jpg";
import { proofPoints } from "@/content/background";
import { formatPrice, lowestPrice } from "@/content/services";
import { site } from "@/content/site";
import { ButtonLink } from "./button-link";

export function Hero() {
  return (
    <section className="shell pt-10 md:pt-14 lg:pt-16">
      <div className="grid items-center gap-x-10 gap-y-12 md:grid-cols-[1.25fr_1fr] lg:grid-cols-[1.45fr_1fr] lg:gap-x-16 xl:gap-x-20">
        <div>
          <h1 className="text-display font-semibold tracking-[-0.045em] md:text-[clamp(2.5rem,5.3vw,4.75rem)] md:leading-[1.04]">
            {site.taglineLines.map(({ text, highlight }) => (
              <span key={text} className="block whitespace-nowrap">
                {text}
                {highlight && (
                  <>
                    {" "}
                    <span className="bg-linear-to-r from-butter to-butter bg-[length:100%_0.13em] bg-[position:0_92%] bg-no-repeat">
                      {highlight}
                    </span>
                  </>
                )}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[33rem] text-lead text-muted lg:mt-7">
            I’m Pavel Smolin, a software engineer with 10+ years of experience.
            I help founders turn AI-built prototypes into reliable,
            production-ready apps.
          </p>
          <div className="mt-8 flex flex-col gap-x-7 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-10">
            <ButtonLink href="#contact">{site.callToAction}</ButtonLink>
            <a href="#services" className="text-link self-center">
              Explore services from {formatPrice(lowestPrice)}
            </a>
          </div>
        </div>

        <Image
          src={portrait}
          alt="Pavel Smolin on a hillside with the Golden Gate Bridge behind him"
          preload
          fetchPriority="high"
          sizes="(min-width: 80rem) 29rem, (min-width: 48rem) 38vw, 92vw"
          className="aspect-[6/5] w-full rounded-xl object-cover object-[0_18%] md:aspect-[4/5] md:object-[22%_50%]"
        />
      </div>

      <ul className="mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 md:mt-16 lg:grid-cols-4 lg:gap-x-8">
        {proofPoints.map(({ title, detail, href }) => (
          <li
            key={title}
            className="border-b border-line py-5 lg:border-0 lg:pb-0 lg:pt-6"
          >
            <p className="font-semibold">
              {href ? (
                <a
                  href={href}
                  className="-my-2.5 inline-block py-2.5 underline decoration-butter decoration-2 underline-offset-[0.35em] transition-colors hover:decoration-current"
                >
                  {title}
                </a>
              ) : (
                title
              )}
            </p>
            <p className="mt-1 max-w-[30ch] text-small text-muted">{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
