import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Contact } from "@/components/contact";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { guidePath, guides } from "@/content/guides";
import {
  formatPrice,
  priceLabel,
  serviceHash,
  services,
} from "@/content/services";
import { site } from "@/content/site";
import { guideJsonLd } from "@/lib/structured-data";

type GuidePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function findGuide(params: GuidePageProps["params"]) {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const guide = await findGuide(params);
  const path = guidePath(guide.slug);

  return {
    title: guide.searchTitle,
    description: guide.searchDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      locale: "en_US",
      siteName: site.name,
      title: guide.searchTitle,
      description: guide.searchDescription,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: "/opengraph-image",
    },
  };
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await findGuide(params);
  const service = services.find(({ id }) => id === guide.serviceId);
  if (!service) throw new Error(`Unknown service: ${guide.serviceId}`);

  return (
    <>
      <JsonLd data={guideJsonLd(guide)} />
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="shell pb-[clamp(4.5rem,8vw,8rem)] pt-10 md:pt-14 lg:pt-20">
          <header>
            <h1 className="heading max-w-[20ch] lg:text-[3.75rem]">
              {guide.heading}
            </h1>
            <p className="mt-6 max-w-[48ch] text-lead text-muted lg:mt-8">
              {guide.intro}
            </p>
            <p className="mt-6 text-small text-muted">
              By{" "}
              <a href={site.owner.website} className="text-link text-ink">
                {site.owner.name}
              </a>
              , software engineer. Updated{" "}
              <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>.
            </p>
          </header>

          {guide.sections.map(({ title, paragraphs, items }) => (
            <section
              key={title}
              className="mt-14 grid gap-x-16 gap-y-6 border-t border-ink pt-6 lg:mt-20 lg:grid-cols-[1fr_1.6fr]"
            >
              <h2 className="title max-w-[22ch]">{title}</h2>
              <div>
                {paragraphs && (
                  <div className="max-w-[48ch] space-y-4">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}
                {items && (
                  <ul className={paragraphs && "mt-4"}>
                    {items.map((item) => (
                      <li
                        key={item.title}
                        className="border-b border-line py-5 first:pt-0 last:border-0 last:pb-0 in-[.mt-4]:first:pt-5"
                      >
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-1.5 max-w-[48ch] text-muted">
                          {item.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="mt-14 rounded-xl border border-line bg-white p-6 sm:p-9 lg:mt-20 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:p-10">
            <div>
              <h2 className="title">
                {service.name}: {priceLabel(service.startingAt).toLowerCase()}{" "}
                {formatPrice(service.price)}
              </h2>
              <p className="mt-2 max-w-[56ch] text-muted">
                {guide.serviceReason}
              </p>
              <Link href="/#services" className="text-link mt-2">
                Compare all services
              </Link>
            </div>
            <div className="mt-6 shrink-0 lg:mt-0">
              <ButtonLink href={`#${serviceHash(service.id)}`}>
                {site.callToAction}
              </ButtonLink>
            </div>
          </section>

          {guide.sources.length > 0 && (
            <section className="mt-12">
              <h2 className="font-semibold">Sources</h2>
              <ul className="mt-1 text-small">
                {guide.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="text-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
