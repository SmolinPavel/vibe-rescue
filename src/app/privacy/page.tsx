import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: privacy.intro,
  alternates: { canonical: site.privacyPath },
};

export default function PrivacyPage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="shell pb-[clamp(4.5rem,8vw,8rem)] pt-10 md:pt-14 lg:pt-20">
          <h1 className="heading">What happens to your information</h1>
          <p className="mt-6 max-w-[48ch] text-lead text-muted">
            {privacy.intro}
          </p>
          <dl className="mt-10 max-w-[48ch] space-y-8 lg:mt-14">
            {privacy.sections.map(({ title, body }) => (
              <div key={title}>
                <dt className="title">{title}</dt>
                <dd className="mt-2 text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </article>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
