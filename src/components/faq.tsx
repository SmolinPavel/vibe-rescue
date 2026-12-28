import { faqs } from "@/content/faq";
import { PlusIcon } from "./icons";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-space pt-0">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="faq-title" className="heading">
          Good questions to ask first
        </h2>
        <div className="border-t border-ink">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium leading-snug [&::-webkit-details-marker]:hidden">
                {question}
                <PlusIcon className="size-5 shrink-0 text-muted transition-transform duration-300 ease-settle group-open:rotate-45 group-hover:text-ink" />
              </summary>
              <p className="max-w-[50ch] pb-6 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
