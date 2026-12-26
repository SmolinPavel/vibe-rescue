import Image from "next/image";
import portrait from "@/assets/pavel-smolin.jpg";
import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { Inspection } from "./inspection/inspection";

export function Hero() {
  return (
    <section className="bg-linear-to-b from-butter from-[calc(100%-16rem)] to-white to-[calc(100%-16rem)] pb-16 pt-8 lg:pb-24 lg:pt-12">
      <div className="shell">
        <div className="grid grid-cols-[1fr_auto] items-end gap-x-5 gap-y-7 md:grid-cols-[1fr_14rem] md:grid-rows-[auto_auto_1fr] lg:grid-rows-none lg:grid-cols-[1fr_19rem] lg:gap-x-16 xl:grid-cols-[1fr_22rem]">
          <h1 className="display col-span-2 text-[min(9vw,4.5rem)] lg:col-span-1 lg:text-[clamp(3.5rem,5.5vw,5rem)] lg:self-start">
            {site.tagline.map((line) => (
              <span key={line} className="block text-balance">
                {/* Keeps "vibe-coded" from breaking at its hyphen. */}
                {line.split(" ").map((word, index) => (
                  <span key={index}>
                    {index > 0 && " "}
                    <span className="whitespace-nowrap">{word}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="max-w-[36ch] text-lg leading-normal md:self-start md:text-xl md:leading-normal lg:col-start-1 lg:row-start-2 lg:text-[1.375rem] lg:leading-normal">
            I’m Pavel Smolin, a software engineer with 10+ years of experience.
            I fix, finish, and launch apps that founders built with AI.
          </p>

          <Image
            src={portrait}
            alt="Pavel Smolin on a hillside with the Golden Gate Bridge behind him"
            preload
            sizes="(min-width: 80rem) 22rem, (min-width: 64rem) 19rem, (min-width: 48rem) 14rem, 7.5rem"
            className="aspect-[4/5] w-[7.5rem] rounded-xl object-cover object-left md:col-start-2 md:row-span-2 md:row-start-2 md:aspect-[8/9] md:w-full md:object-center lg:row-span-3 lg:row-start-1"
          />

          <div className="col-span-2 flex flex-wrap items-center gap-x-7 gap-y-3 md:col-span-1 md:self-start lg:self-end lg:row-start-3">
            <ButtonLink href="#contact">{site.callToAction}</ButtonLink>
            <a
              href="#services"
              className="text-link inline-flex min-h-11 items-center"
            >
              See services and prices
            </a>
          </div>
        </div>

        <Inspection />
      </div>
    </section>
  );
}
