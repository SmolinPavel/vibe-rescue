import { problems } from "@/content/problems";
import { MarkerIcon } from "./icons";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section-space">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 id="problems-title" className="heading">
            You don’t need to know what’s wrong
          </h2>
          <p className="mt-5 max-w-[34ch] text-lead text-muted">
            Tell me what it looks like. Finding the cause is my job.
          </p>
          <a href="#contact" className="text-link mt-3">
            Describe your problem
          </a>
        </div>

        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:gap-y-12">
          {problems.map(({ symptom, diagnosis }) => (
            <div key={symptom}>
              <dt className="title flex gap-3">
                <MarkerIcon className="mt-[0.42em] size-3 shrink-0 text-problem" />
                {symptom}
              </dt>
              <dd className="mt-2 max-w-[44ch] pl-6 text-muted">{diagnosis}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
