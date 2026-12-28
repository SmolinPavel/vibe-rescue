import {
  formatPrice,
  priceLabel,
  serviceGroups,
  serviceHash,
  type Service,
  UNDECIDED_ID,
} from "@/content/services";
import { ArrowIcon, PlusIcon } from "./icons";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-space"
    >
      <div className="shell">
        <h2 id="services-title" className="heading">
          Choose how far you want me to go
        </h2>
        <p className="mt-5 max-w-[48ch] text-lead text-muted">
          Start with answers, or go straight to the hands-on work. The
          consultation is the smallest way to start.
        </p>
        <a href={`#${serviceHash(UNDECIDED_ID)}`} className="text-link mt-3">
          Not sure which fits? Describe the problem
        </a>

        <div className="mt-10 grid gap-y-10 lg:mt-14 lg:grid-cols-4 lg:grid-rows-[repeat(6,auto)] lg:gap-y-0">
          {serviceGroups.map((group) => (
            <div
              key={group.title}
              className="md:grid md:grid-cols-2 md:grid-rows-[repeat(6,auto)] lg:contents"
            >
              <div className="pb-5 md:col-span-2 lg:row-start-1">
                <h3 className="title">{group.title}</h3>
              </div>
              {group.services.map((service) => (
                <ServiceColumn
                  key={service.id}
                  service={service}
                  startingAt={group.startingAt}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type ServiceColumnProps = { service: Service; startingAt: boolean };

/** Columns share their rows, so the same line of each service sits side by side. */
function ServiceColumn({ service, startingAt }: ServiceColumnProps) {
  const askLabel = startingAt ? "Ask for a price" : "Ask about this";

  return (
    <article className={`grid gap-y-5 border border-line bg-white p-6 max-md:not-last:rounded-t-xl max-md:not-last:border-b-0 max-md:last:rounded-b-xl md:row-span-5 md:grid-rows-subgrid md:not-last:border-r-0 md:max-lg:not-last:rounded-l-xl md:max-lg:last:rounded-r-xl lg:row-start-2 ${
        startingAt ? "lg:last:rounded-r-xl" : "lg:not-last:rounded-l-xl lg:border-r-0"
      }`}>
      <div>
        <h4 className="text-lg font-semibold leading-snug tracking-tight">
          {service.name}
        </h4>
        <p className="mt-1.5 text-muted">{service.bestFor}</p>
      </div>

      <p className="leading-tight">
        <span className="block text-small text-muted">
          {priceLabel(startingAt)}
        </span>
        <span className="text-[2.25rem] font-semibold tabular-nums tracking-[-0.035em]">
          {formatPrice(service.price)}
        </span>
        {service.priceNote && (
          <span className="mt-1 block text-small text-muted">
            {service.priceNote}
          </span>
        )}
      </p>

      <div>
        <h5 className="font-semibold">What you get</h5>
        <p className="mt-1 text-muted">{service.outcome}</p>
      </div>

      <div className="max-md:hidden">
        <h5 className="font-semibold">What’s included</h5>
        <IncludedList items={service.includes} />
      </div>
      {/* Phones get the list on request, so prices stay easy to compare. */}
      <details className="group/included md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
          What’s included
          <PlusIcon className="size-5 text-muted transition-transform duration-300 ease-settle group-open/included:rotate-45" />
        </summary>
        <IncludedList items={service.includes} />
      </details>

      <a
        href={`#${serviceHash(service.id)}`}
        aria-label={`${askLabel}: ${service.name}`}
        className="group inline-flex min-h-12 items-center justify-between gap-2 self-end rounded-lg border border-control px-4 font-medium transition-colors hover:border-ink hover:bg-butter"
      >
        {askLabel}
        <ArrowIcon className="size-4 transition-transform duration-300 ease-settle group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}

function IncludedList({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 space-y-1.5 text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
