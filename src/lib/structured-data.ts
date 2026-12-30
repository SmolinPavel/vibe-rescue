import portrait from "@/assets/pavel-smolin.webp";
import { faqs } from "@/content/faq";
import { guidePath, type Guide } from "@/content/guides";
import { services } from "@/content/services";
import { site } from "@/content/site";

const id = (name: string) => `${site.url}/#${name}`;

/** A starting price is a minimum, so it must not be published as the price. */
const offerPrice = (price: number, startingAt: boolean) =>
  startingAt
    ? {
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: price,
          priceCurrency: "USD",
        },
      }
    : { price, priceCurrency: "USD" };

/** Tells search engines how the site, the business, Pavel and the services relate. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": id("organization") },
    },
    {
      "@type": "Organization",
      "@id": id("organization"),
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/icon.svg`,
      slogan: site.tagline,
      description: site.description,
      email: site.email,
      founder: { "@id": site.owner.schemaId },
    },
    {
      "@type": "Person",
      "@id": site.owner.schemaId,
      name: site.owner.name,
      jobTitle: "Software engineer",
      url: site.owner.website,
      image: `${site.url}${portrait.src}`,
      sameAs: [
        site.owner.website,
        site.owner.linkedin,
        site.owner.github,
        site.owner.youtube,
      ],
      worksFor: { "@id": id("organization") },
    },
    ...services.map((service) => ({
      "@type": "Service",
      "@id": id(service.id),
      name: service.name,
      description: `${service.bestFor} ${service.outcome}`,
      provider: { "@id": id("organization") },
      offers: {
        "@type": "Offer",
        url: `${site.url}/#services`,
        ...offerPrice(service.price, service.startingAt),
      },
    })),
    {
      "@type": "FAQPage",
      "@id": id("faq"),
      isPartOf: { "@id": id("website") },
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export const guideJsonLd = (guide: Guide) => {
  const url = `${site.url}${guidePath(guide.slug)}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: guide.heading,
    description: guide.searchDescription,
    image: `${site.url}/opengraph-image`,
    inLanguage: "en",
    datePublished: guide.published,
    dateModified: guide.updated,
    author: {
      "@type": "Person",
      "@id": site.owner.schemaId,
      name: site.owner.name,
      url: site.owner.website,
    },
    publisher: {
      "@type": "Organization",
      "@id": id("organization"),
      name: site.name,
      url: `${site.url}/`,
    },
  };
};
