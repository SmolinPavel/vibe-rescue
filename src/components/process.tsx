import { steps } from "@/content/process";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="pb-20 lg:pb-32"
    >
      <div className="shell">
        <h2 id="process-title" className="section-title max-w-[18ch]">
          What happens after you write to me
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map(({ title, body }, index) => (
            <li key={title}>
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-full bg-buoy text-xl font-extrabold"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight">
                {title}
              </h3>
              <p className="mt-2 max-w-[44ch] text-slate">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
