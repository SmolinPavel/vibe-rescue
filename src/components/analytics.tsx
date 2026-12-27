import Script from "next/script";
import { site } from "@/content/site";

const { hostname } = new URL(site.url);

// Previews and local copies share this build, so the live domain is checked in
// the browser. That keeps test visits out of the reports.
const loader = `
if (location.hostname === ${JSON.stringify(hostname)}) {
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", ${JSON.stringify(site.analyticsId)});
  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ${JSON.stringify(site.analyticsId)};
  document.head.appendChild(tag);
}
`;

export function Analytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {loader}
    </Script>
  );
}
