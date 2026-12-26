import { problems } from "@/content/problems";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="bg-fog py-20 lg:py-32">
      <div className="shell">
        <h2 id="problems-title" className="section-title max-w-[18ch]">
          It worked in the demo. Then real people showed up.
        </h2>
        <p className="mt-6 max-w-[58ch] text-xl leading-relaxed text-slate">
          AI tools get you to a working prototype fast. The last stretch is
          different work. These are the kinds of problems I can take off your
          hands.
        </p>
        <dl className="mt-14 lg:mt-20">
          {problems.map(({ symptom, diagnosis }) => (
            <div
              key={symptom}
              className="grid gap-x-16 gap-y-3 border-t-2 border-hull py-7 md:grid-cols-2 lg:py-9"
            >
              <dt className="max-w-[24ch] text-balance text-2xl font-extrabold leading-tight tracking-tight lg:text-3xl lg:leading-tight">
                {symptom}
              </dt>
              <dd className="max-w-[58ch] text-slate">{diagnosis}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
