import { faqs } from "@/content/faq";
import { PlusIcon } from "./icons";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="pb-20 lg:pb-32">
      <div className="shell">
        <div className="mx-auto max-w-[52rem]">
          <h2
            id="faq-title"
            className="display text-[clamp(1.875rem,3.4vw,2.75rem)]"
          >
            Good questions to ask first
          </h2>
          <div className="mt-8 border-b border-ink/25">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group border-t border-ink/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  {question}
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-300 ease-settle group-open:rotate-45" />
                </summary>
                <p className="max-w-[58ch] pb-6 text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
