import councilAskSmall from "@/assets/council-ask-small.webp";
import councilAsk from "@/assets/council-ask.webp";
import councilVerdictSmall from "@/assets/council-verdict-small.webp";
import councilVerdict from "@/assets/council-verdict.webp";
import { guidePath } from "@/content/guides";
import { site } from "@/content/site";
import { background, rejections } from "@/content/track-record";
import { CheckIcon, MarkerIcon } from "./icons";
import { IPhone } from "./iphone";

const productLinks = [
  { label: "Web app", href: site.product.website },
  { label: "App Store", href: site.product.appStore },
  { label: "Google Play", href: site.product.googlePlay },
];

const phoneSizes = "(min-width: 64rem) 15rem, 42vw";

/** What Pavel has really launched, including what went wrong on the way. */
export function TrackRecord() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="surface-deep section-space"
    >
      <div className="shell">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[38rem]">
            <h2 id="work-title" className="heading">
              Both app stores rejected my app. It’s live on both.
            </h2>
            <p className="mt-6 text-lead text-foam">
              <strong className="font-medium text-white">
                {site.product.name}
              </strong>{" "}
              asks several AI models the same question, then turns their answers
              into one recommendation. I designed it, wrote the code, and
              launched it on iOS, Android, and the web. You can check:
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
              {productLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto flex gap-[clamp(1rem,3vw,2rem)]">
            <IPhone
              screen={councilAsk}
              smallScreen={councilAskSmall}
              alt="Council on an iPhone: the start screen, where you ask a question"
              sizes={phoneSizes}
              className="w-[38vw] max-w-52 xl:w-60 xl:max-w-none"
            />
            <IPhone
              screen={councilVerdict}
              smallScreen={councilVerdictSmall}
              alt="Council on an iPhone: the final recommendation"
              sizes={phoneSizes}
              className="mt-10 w-[38vw] max-w-52 xl:w-60 xl:max-w-none"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-x-5 gap-y-4 lg:mt-20 lg:grid-cols-2">
          <h3 className="subheading max-w-[22ch]">
            I’ve done it for a client too, starting from a Lovable prototype.
          </h3>
          <div className="max-w-[48ch]">
            <p className="text-lead text-foam">
              My team and I turned it into a phone app and launched it on the
              App Store and Google Play. I was responsible for the whole job.
            </p>
            <p className="mt-4 text-foam">
              That one was a rebuild, because the prototype was becoming a
              phone app. If yours is staying on the web, I’d normally repair
              the code you have.
            </p>
            <a href={guidePath("fix-lovable-app")} className="text-link mt-2">
              Getting a Lovable app launched
            </a>
          </div>
        </div>

        <h3 className="subheading mt-14 lg:mt-20">
          What each store said, and what I did
        </h3>
        <ul className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)]">
          {rejections.map((rejection) => (
            <li
              key={rejection.store}
              className="grid gap-y-5 rounded-xl bg-white p-6 text-ink sm:p-8 lg:row-span-4 lg:grid-rows-subgrid"
            >
              <div>
                <h4 className="title flex items-center gap-3">
                  <MarkerIcon className="size-3.5 shrink-0 text-problem" />
                  {rejection.store} said no
                </h4>
                <p className="mt-1 text-small text-muted">
                  {rejection.submission}
                </p>
              </div>
              <Detail term="What they said">{rejection.reason}</Detail>
              <Detail term="What I did">{rejection.response}</Detail>
              <p className="flex items-center gap-2.5 self-end border-t border-line pt-5 font-semibold text-fixed">
                <CheckIcon className="size-5 shrink-0" />
                {rejection.result}
              </p>
            </li>
          ))}
        </ul>
        <a href={guidePath("app-store-rejection")} className="text-link mt-4">
          What to do if a store rejects yours
        </a>

        <dl className="mt-14 grid gap-x-10 gap-y-7 border-t border-white/20 pt-8 md:grid-cols-3 lg:mt-20">
          {background.map(({ title, detail }) => (
            <div key={title}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 max-w-[40ch] text-foam">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

type DetailProps = { term: string; children: React.ReactNode };

function Detail({ term, children }: DetailProps) {
  return (
    <div>
      <p className="font-semibold">{term}</p>
      <p className="mt-0.5 max-w-[52ch] text-muted">{children}</p>
    </div>
  );
}
