import { guidePath } from "@/content/guides";
import { problems } from "@/content/problems";
import { MarkerIcon } from "./icons";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section-space">
      <div className="shell">
        <h2 id="problems-title" className="heading">
          <span className="block">You don’t need to know what’s wrong.</span>{" "}
          <span className="block text-muted">Just what it looks like.</span>
        </h2>

        <dl className="mt-10 border-t border-ink lg:mt-14">
          {problems.map(({ symptom, diagnosis, guide }) => (
            <div
              key={symptom}
              className="grid gap-x-12 gap-y-2 border-b border-line py-6 md:grid-cols-2 lg:py-7"
            >
              <dt className="title flex gap-3.5">
                <MarkerIcon className="mt-[0.42em] size-3 shrink-0 text-problem" />
                {symptom}
              </dt>
              <dd className="max-w-[54ch] text-muted max-md:pl-6.5">
                {diagnosis}
                {guide && (
                  <a
                    href={guidePath(guide.slug)}
                    className="text-link flex w-fit text-ink"
                  >
                    {guide.label}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 flex flex-wrap items-center gap-x-2">
          Does one of these sound familiar?
          <a href="#contact" className="text-link">
            Tell me which one
          </a>
        </p>
      </div>
    </section>
  );
}
