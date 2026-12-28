import { guidePath } from "@/content/guides";
import { Inspection } from "./inspection";

export function Example() {
  return (
    // The sections around it bring the space above and below.
    <section id="example" aria-labelledby="example-title">
      <div className="shell">
        <h2 id="example-title" className="subheading">
          Try it: find what breaks after the demo
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          Tidepool is a made-up booking app for a swim school. It works fine in
          a demo. Three problems would show up with real customers.
        </p>
        <Inspection />
        <a
          href={guidePath("code-review-before-launch")}
          className="text-link mt-4"
        >
          Check your own app before launch
        </a>
      </div>
    </section>
  );
}
