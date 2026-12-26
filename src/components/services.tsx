import {
  formatPrice,
  serviceHash,
  services,
  type Service,
} from "@/content/services";
import { CheckIcon } from "./icons";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-sky py-20 lg:py-32"
    >
      <div className="shell">
        <div className="max-w-[60ch]">
          <h2
            id="services-title"
            className="display text-[clamp(2.125rem,4.8vw,4rem)]"
          >
            Choose how far you want me to go
          </h2>
          <p className="mt-5 text-lg text-muted">
            The first two tell you where you stand. The last two get the work
            done.
          </p>
        </div>

        <ul className="mt-12 grid gap-3 lg:mt-16">
          {services.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <li className="grid gap-x-10 gap-y-5 rounded-xl bg-white p-6 sm:p-8 md:grid-cols-[1fr_14rem] lg:grid-cols-[1.5fr_1fr_13rem]">
      <div>
        <h3 className="display text-[clamp(1.625rem,2.6vw,2.25rem)]">
          {service.name}
        </h3>
        <p className="mt-2 text-lg font-semibold">{service.question}</p>
        <p className="mt-1.5 max-w-[54ch] text-muted">{service.summary}</p>
      </div>

      <ul className="space-y-1.5 lg:pt-2">
        {service.covers.map((item) => (
          <li key={item} className="flex gap-2.5">
            <CheckIcon className="mt-1 size-5 shrink-0 text-ink" />
            {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-end justify-between gap-4 md:col-start-2 md:row-span-2 md:row-start-1 md:flex-col md:items-stretch lg:col-start-3 lg:row-span-1">
        <p className="leading-tight">
          {service.startingAt && (
            <span className="block text-[0.9375rem] text-muted">
              Starting at
            </span>
          )}
          <span className="text-[2rem] font-semibold tabular-nums tracking-tight">
            {formatPrice(service.price)}
          </span>
        </p>
        <a
          href={`#${serviceHash(service.id)}`}
          aria-label={`Ask about ${service.name}`}
          className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-ink px-5 font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          Ask about this
        </a>
      </div>
    </li>
  );
}
