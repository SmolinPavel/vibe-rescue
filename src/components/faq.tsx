import { faqs } from "@/content/faq";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-32">
      <div className="shell grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <h2 id="faq-title" className="section-title">
          Before you write to me
        </h2>
        <div className="border-b-2 border-hull">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group border-t-2 border-hull">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {question}
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="size-5 shrink-0 stroke-current stroke-[3] transition-transform group-open:rotate-45"
                >
                  <path d="M10 2v16M2 10h16" />
                </svg>
              </summary>
              <p className="max-w-[62ch] pb-7 text-slate">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
