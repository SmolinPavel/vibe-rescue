import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import { Lifebuoy } from "./lifebuoy";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-buoy py-20 lg:py-32"
    >
      <Lifebuoy
        className="absolute -bottom-56 -left-40 hidden size-[34rem] text-white lg:block"
        bandClassName="stroke-hull"
      />
      <div className="shell relative grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:pb-80">
          <h2 id="contact-title" className="section-title">
            Tell me where it&apos;s stuck
          </h2>
          <p className="mt-6 max-w-[42ch] text-xl font-medium leading-relaxed">
            You don&apos;t need the right technical words. What does your app
            do, what did you build it with, and what&apos;s going wrong?
          </p>
          <p className="mt-6 font-medium">
            Prefer email?{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              {site.email}
            </a>
          </p>
        </div>
        <ContactForm email={site.email} />
      </div>
    </section>
  );
}
