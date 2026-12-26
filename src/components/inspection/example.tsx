import { Inspection } from "./inspection";

export function Example() {
  return (
    <section
      id="example"
      aria-labelledby="example-title"
      className="section-space"
    >
      <div className="shell">
        <h2 id="example-title" className="heading">
          <span className="block">It looks finished.</span>{" "}
          <span className="block">Here’s what I’d fix before launch.</span>
        </h2>
        <p className="mt-5 max-w-[58ch] text-lead text-muted">
          Tidepool is a made-up booking app for a swim school. It works fine in
          a demo. Three problems would show up with real customers.
        </p>
        <Inspection />
      </div>
    </section>
  );
}
