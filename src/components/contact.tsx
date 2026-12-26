import Image from "next/image";
import face from "@/assets/pavel-smolin-face.jpg";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-butter py-20 lg:py-28"
    >
      <div className="shell grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <h2
            id="contact-title"
            className="display text-[clamp(2.5rem,6vw,5rem)]"
          >
            {site.callToAction}
          </h2>
          <p className="mt-6 max-w-[40ch] text-xl leading-normal">
            What does your app do? What did you build it with? What goes wrong,
            and when? That’s all I need to start.
          </p>
          <div className="mt-8 flex items-center gap-4 lg:mt-12">
            <Image
              src={face}
              alt="Pavel Smolin"
              sizes="6rem"
              className="size-20 shrink-0 rounded-xl lg:size-24"
            />
            <p>
              Your message goes to me, Pavel. You can also write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-link inline-flex min-h-11 items-center"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
        <ContactForm email={site.email} />
      </div>
    </section>
  );
}
