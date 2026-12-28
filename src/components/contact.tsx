import Image from "next/image";
import face from "@/assets/pavel-smolin-face.jpg";
import { steps } from "@/content/process";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="surface-deep section-space"
    >
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.2fr] xl:gap-x-28">
        <div>
          <h2 id="contact-title" className="heading">
            Tell me what’s stuck
          </h2>
          <p className="mt-5 max-w-[40ch] text-lead text-foam">
            What does your app do? What did you build it with? What goes wrong,
            and when? That’s all I need to start.
          </p>
          <h3 className="mt-8 font-semibold lg:mt-10">What happens next</h3>
          <ol className="mt-3 max-w-[44ch] list-decimal space-y-2 pl-5 text-foam">
            {steps.map((step) => (
              <li key={step} className="pl-1.5">
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center gap-4 lg:mt-10">
            <Image
              src={face}
              alt=""
              sizes="4.5rem"
              className="size-18 shrink-0 rounded-full"
            />
            <div>
              <p className="text-foam">Your message goes straight to me.</p>
              {/* Cloudflare hides addresses from crawlers unless these comments
                  surround them, and React can't render comments itself. */}
              <p
                dangerouslySetInnerHTML={{
                  __html: `<!--email_off--><a href="mailto:${site.email}" class="text-link">${site.email}</a><!--/email_off-->`,
                }}
              />
            </div>
          </div>
        </div>
        <ContactForm email={site.email} />
      </div>
    </section>
  );
}
