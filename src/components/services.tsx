import {
  formatPrice,
  priceLabel,
  serviceGroups,
  serviceHash,
  type Service,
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
          Start with answers, or go straight to the hands-on work. Not sure
          which fits? Describe the problem and we’ll work it out.
        </p>

        {serviceGroups.map((group) => (
          <div key={group.title} className="mt-14 lg:mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-ink pb-4">
              <h3 className="title">{group.title}</h3>
              <p className="text-small text-muted">{group.pricing}</p>
            </div>
            {group.services.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                startingAt={group.startingAt}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

type ServiceRowProps = { service: Service; startingAt: boolean };

function ServiceRow({ service, startingAt }: ServiceRowProps) {
  const askLabel = startingAt ? "Ask for a price" : "Ask about this";

  return (
    <article className="grid gap-x-10 gap-y-6 border-b border-line py-8 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_11.5rem] lg:py-10">
      <div>
        <h4 className="title">{service.name}</h4>
        <p className="mt-2 max-w-[34ch] text-muted">{service.bestFor}</p>
      </div>

      <div className="hidden md:row-start-2 md:block lg:row-start-auto">
        <h5 className="text-small font-semibold">What’s included</h5>
        <IncludedList items={service.includes} />
      </div>

      <div className="md:row-start-2 lg:row-start-auto">
        <h5 className="text-small font-semibold">What you get</h5>
        <p className="mt-2 max-w-[36ch] text-small text-muted">
          {service.outcome}
        </p>
        {/* Phones get the list on request, so prices stay easy to compare. */}
        <details className="group/included mt-2 md:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-small font-semibold [&::-webkit-details-marker]:hidden">
            What’s included
            <PlusIcon className="size-5 text-muted transition-transform duration-300 ease-settle group-open/included:rotate-45" />
          </summary>
          <IncludedList items={service.includes} />
        </details>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 md:col-start-2 md:row-start-1 md:flex-col md:items-end lg:col-start-4 lg:items-stretch lg:justify-start">
        <p className="leading-tight md:text-right lg:text-left">
          <span className="block text-small text-muted">
            {priceLabel(startingAt)}
          </span>
          <span className="text-[1.75rem] font-semibold tabular-nums tracking-[-0.03em]">
            {formatPrice(service.price)}
          </span>
          {service.priceNote && (
            <span className="mt-1 block max-w-[10rem] lg:max-w-none text-small text-muted">
              {service.priceNote}
            </span>
          )}
        </p>
        <a
          href={`#${serviceHash(service.id)}`}
          aria-label={`${askLabel}: ${service.name}`}
          className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-lg border border-control px-4 text-small font-medium transition-colors hover:border-ink hover:bg-butter"
        >
          {askLabel}
          <ArrowIcon className="size-4 transition-transform duration-300 ease-settle group-hover:translate-x-0.5" />
        </a>
      </div>
    </article>
  );
}

function IncludedList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-small text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
