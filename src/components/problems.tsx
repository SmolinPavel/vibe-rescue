import { commonProblems, moreProblems } from "@/content/problems";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="py-20 lg:py-32">
      <div className="shell">
        <h2
          id="problems-title"
          className="display text-[clamp(1.875rem,3.4vw,2.75rem)]"
        >
          <span className="block">You don’t need to know what’s wrong.</span>{" "}
          <span className="block">Just what it looks like.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {commonProblems.map(({ symptom, diagnosis }) => (
            <article key={symptom}>
              <h3 className="display text-[clamp(1.75rem,3vw,2.5rem)] text-problem">
                {symptom}
              </h3>
              <p className="mt-4 max-w-[52ch] text-lg text-muted">
                {diagnosis}
              </p>
            </article>
          ))}
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-8 border-t-2 border-ink pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {moreProblems.map(({ symptom, diagnosis }) => (
            <li key={symptom}>
              <h3 className="text-lg font-bold leading-snug">{symptom}</h3>
              <p className="mt-2 max-w-[44ch] text-muted">{diagnosis}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
