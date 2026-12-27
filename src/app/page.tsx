import type { Metadata } from "next";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Example } from "@/components/inspection/example";
import { JsonLd } from "@/components/json-ld";
import { Problems } from "@/components/problems";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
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
      <JsonLd data={homeJsonLd} />
      <SkipLink />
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
