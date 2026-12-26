import { accessTips, steps } from "@/content/process";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-space border-y border-line bg-white"
    >
      <div className="shell grid gap-x-16 gap-y-16 lg:grid-cols-[1fr_1.2fr] xl:gap-x-28">
        <div>
          <h2 id="process-title" className="heading">
            How it works
          </h2>
          <ol className="mt-8 space-y-7 lg:mt-10">
            {steps.map(({ title, body }) => (
              <li key={title}>
                <h3 className="title">{title}</h3>
                <p className="mt-1.5 max-w-[46ch] text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="self-start rounded-xl border border-line bg-paper p-6 sm:p-9 lg:p-10">
          <h2 className="title">Before you let any engineer in, me included</h2>
          <p className="mt-2 max-w-[52ch] text-muted">
            Handing over a live app is a big step. Four habits keep you in
            control of it.
          </p>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {accessTips.map(({ title, body }) => (
              <li key={title}>
                <h3 className="font-semibold leading-snug">{title}</h3>
                <p className="mt-1.5 text-small text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
