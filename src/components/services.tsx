import {
  formatPrice,
  serviceGroups,
  type Service,
  type ServiceGroup,
} from "@/content/services";
import { ButtonLink } from "./button-link";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="py-20 lg:py-32"
    >
      <div className="shell">
        <h2 id="services-title" className="section-title max-w-[16ch]">
          Four ways to get unstuck, with prices
        </h2>
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {serviceGroups.map((group) => (
            <ServicePanel key={group.title} group={group} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <p className="max-w-[44ch] text-xl font-semibold leading-snug">
            Not sure which one fits? Describe the problem and I&apos;ll point
            you to the right one.
          </p>
          <ButtonLink href="#contact" variant="orange">
            Tell me what&apos;s stuck
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function ServicePanel({ group }: { group: ServiceGroup }) {
  const isDark = group.tone === "dark";
  const mutedText = isDark ? "text-mist" : "text-slate";

  return (
    <div
      className={`rounded-3xl p-6 sm:p-10 ${isDark ? "surface-dark" : "bg-fog"}`}
    >
      <h3 className="text-2xl font-extrabold tracking-tight">{group.title}</h3>
      <p className={mutedText}>{group.description}</p>
      {group.services.map((service) => (
        <ServiceItem
          key={service.name}
          service={service}
          mutedText={mutedText}
          divider={isDark ? "border-white/20" : "border-hull/20"}
        />
      ))}
    </div>
  );
}

type ServiceItemProps = {
  service: Service;
  mutedText: string;
  divider: string;
};

function ServiceItem({ service, mutedText, divider }: ServiceItemProps) {
  return (
    <article className={`mt-8 border-t pt-8 ${divider}`}>
      <h4 className="text-xl font-bold">{service.name}</h4>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
        {service.startingAt && (
          <span className={`text-lg font-semibold ${mutedText}`}>
            starting at
          </span>
        )}
        <span className="font-display text-6xl tabular-nums sm:text-7xl">
          {formatPrice(service.price)}
        </span>
      </p>
      <p className="mt-5 max-w-[50ch]">{service.summary}</p>
      <p className={`mt-3 max-w-[50ch] ${mutedText}`}>
        <span className="font-bold">Good for:</span> {service.goodFor}
      </p>
    </article>
  );
}
