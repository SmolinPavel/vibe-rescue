import { problems } from "@/content/problems";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section-space">
      <div className="shell">
        <h2 id="problems-title" className="heading">
          <span className="block">You don’t need to know what’s wrong.</span>{" "}
          <span className="block text-muted">Just what it looks like.</span>
        </h2>

        <dl className="mt-10 border-t border-ink lg:mt-14">
          {problems.map(({ symptom, diagnosis }) => (
            <div
              key={symptom}
              className="grid gap-x-12 gap-y-2 border-b border-line py-6 md:grid-cols-2 lg:py-7"
            >
              <dt className="title">{symptom}</dt>
              <dd className="max-w-[58ch] text-muted">{diagnosis}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
