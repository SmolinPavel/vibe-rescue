import type { Metadata } from "next";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Example } from "@/components/inspection/example";
import { Problems } from "@/components/problems";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPrice, lowestPrice } from "@/content/services";
import { site } from "@/content/site";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: `${site.searchTitle} | ${site.name}` },
  description: `${site.searchDescription} From ${formatPrice(lowestPrice)}.`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_US",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="surface-deep sr-only z-50 rounded-lg px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Example />
        <Problems />
        <About />
        <Services />
        <Process />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
