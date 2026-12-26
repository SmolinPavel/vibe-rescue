import { accessTips, steps } from "@/content/process";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="py-20 lg:py-32"
    >
      <div className="shell grid gap-16 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <div>
          <h2
            id="process-title"
            className="display text-[clamp(1.875rem,3.4vw,2.75rem)]"
          >
            How it works
          </h2>
          <ol className="mt-8 space-y-7">
            {steps.map(({ title, body }) => (
              <li key={title}>
                <h3 className="text-xl font-bold leading-snug">{title}</h3>
                <p className="mt-1 max-w-[46ch] text-lg text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl bg-butter p-6 sm:p-10">
          <h2 className="display text-[clamp(1.875rem,3.4vw,2.75rem)]">
            Before you let any engineer in, me included
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Handing over a live app is a big step. Four habits keep you in
            control of it.
          </p>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {accessTips.map(({ title, body }) => (
              <li key={title}>
                <h3 className="font-bold leading-snug">{title}</h3>
                <p className="mt-1.5">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
