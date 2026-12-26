import { formatPrice, lowestPrice } from "@/content/services";
import { site } from "@/content/site";
import { AppInspector } from "./app-inspector";
import { ButtonLink } from "./button-link";

export function Hero() {
  return (
    <section className="bg-buoy pb-16 pt-8 lg:pb-24 lg:pt-10">
      <div className="shell">
        <h1 className="font-display text-[clamp(2.625rem,8vw,6.75rem)]">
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

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div>
            <p className="max-w-[34ch] text-xl font-medium leading-normal lg:text-2xl lg:leading-normal">
              I&apos;m Pavel, a software engineer with 10+ years of experience.
              I fix, finish, and launch apps that founders built with AI.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href="#contact">Tell me what&apos;s stuck</ButtonLink>
              <a
                href="#services"
                className="py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                See services from {formatPrice(lowestPrice)}
              </a>
            </div>
            <p className="mt-10 max-w-[42ch] text-base font-medium lg:mt-14">
              For apps built with Cursor, Lovable, Replit, Claude Code, Codex,
              and similar tools.
            </p>
          </div>
          <AppInspector />
        </div>
      </div>
    </section>
  );
}
