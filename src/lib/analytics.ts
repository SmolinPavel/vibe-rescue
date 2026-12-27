type AnalyticsWindow = Window & { dataLayer?: unknown[] };

/**
 * Counts an enquiry that was actually sent. Only the service name goes to
 * Google Analytics, never what the visitor typed.
 */
export function trackLead(service: string) {
  const dataLayer = ((window as AnalyticsWindow).dataLayer ??= []);
  // Google's tag only reads commands pushed as an `arguments` object, not an array.
  const gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  } as (...command: unknown[]) => void;
  gtag("event", "generate_lead", { method: "form", service });
}
